-- Location: supabase/migrations/20250728020951_free_premium_gpts_schema.sql
-- Schema Analysis: Fresh project implementation for Free Premium Gpts
-- Integration Type: Complete new schema
-- Dependencies: auth.users (Supabase built-in)

-- 1. Custom Types
CREATE TYPE public.user_role AS ENUM ('admin', 'manager', 'member');
CREATE TYPE public.interaction_type AS ENUM ('chat_message', 'model_selection', 'page_view', 'feature_usage');

-- 2. Core Tables - User Profiles (Critical intermediary table)
CREATE TABLE public.user_profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT NOT NULL UNIQUE,
    full_name TEXT NOT NULL,
    role public.user_role DEFAULT 'member'::public.user_role,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- 3. Content Sections Table (For the 5 long questions)
CREATE TABLE public.content_sections (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    category TEXT DEFAULT 'benefits',
    order_index INTEGER DEFAULT 1,
    is_published BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- 4. User Interactions Table
CREATE TABLE public.user_interactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.user_profiles(id) ON DELETE SET NULL,
    session_id TEXT NOT NULL,
    action public.interaction_type NOT NULL,
    model_used TEXT,
    message_content TEXT,
    response_content TEXT,
    response_time_ms INTEGER,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- 5. Chat Sessions Table
CREATE TABLE public.chat_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.user_profiles(id) ON DELETE CASCADE,
    session_id TEXT NOT NULL UNIQUE,
    model_used TEXT NOT NULL,
    total_messages INTEGER DEFAULT 0,
    started_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    last_activity TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- 6. Essential Indexes
CREATE INDEX idx_user_profiles_email ON public.user_profiles(email);
CREATE INDEX idx_content_sections_category ON public.content_sections(category);
CREATE INDEX idx_content_sections_order ON public.content_sections(order_index);
CREATE INDEX idx_user_interactions_user_id ON public.user_interactions(user_id);
CREATE INDEX idx_user_interactions_session_id ON public.user_interactions(session_id);
CREATE INDEX idx_chat_sessions_user_id ON public.chat_sessions(user_id);
CREATE INDEX idx_chat_sessions_session_id ON public.chat_sessions(session_id);

-- 7. Enable RLS
ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.content_sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_interactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_sessions ENABLE ROW LEVEL SECURITY;

-- 8. Helper Functions for RLS
CREATE OR REPLACE FUNCTION public.is_profile_owner(profile_id UUID)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
AS $$
SELECT EXISTS (
    SELECT 1 FROM public.user_profiles up
    WHERE up.id = profile_id AND up.id = auth.uid()
)
$$;

CREATE OR REPLACE FUNCTION public.owns_session(session_uuid UUID)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
AS $$
SELECT EXISTS (
    SELECT 1 FROM public.chat_sessions cs
    WHERE cs.id = session_uuid AND cs.user_id = auth.uid()
)
$$;

CREATE OR REPLACE FUNCTION public.owns_interaction(interaction_uuid UUID)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
AS $$
SELECT EXISTS (
    SELECT 1 FROM public.user_interactions ui
    WHERE ui.id = interaction_uuid AND ui.user_id = auth.uid()
)
$$;

-- 9. RLS Policies
CREATE POLICY "users_own_profile" ON public.user_profiles
FOR ALL TO authenticated
USING (public.is_profile_owner(id))
WITH CHECK (public.is_profile_owner(id));

CREATE POLICY "content_sections_public_read" ON public.content_sections
FOR SELECT TO public
USING (is_published = true);

CREATE POLICY "admin_content_sections_full" ON public.content_sections
FOR ALL TO authenticated
USING (EXISTS (
    SELECT 1 FROM public.user_profiles up
    WHERE up.id = auth.uid() AND up.role = 'admin'::public.user_role
));

CREATE POLICY "users_own_interactions" ON public.user_interactions
FOR ALL TO authenticated
USING (public.owns_interaction(id))
WITH CHECK (user_id = auth.uid());

CREATE POLICY "users_own_sessions" ON public.chat_sessions
FOR ALL TO authenticated
USING (public.owns_session(id))
WITH CHECK (user_id = auth.uid());

-- 10. Automatic Profile Creation Function
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
SECURITY DEFINER
LANGUAGE plpgsql
AS $$
BEGIN
  INSERT INTO public.user_profiles (id, email, full_name, role)
  VALUES (
    NEW.id, 
    NEW.email, 
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
    COALESCE((NEW.raw_user_meta_data->>'role')::public.user_role, 'member'::public.user_role)
  );
  RETURN NEW;
END;
$$;

-- 11. Trigger for Automatic Profile Creation
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 12. Update Function for Timestamps
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$;

-- 13. Updated At Triggers
CREATE TRIGGER update_user_profiles_updated_at
    BEFORE UPDATE ON public.user_profiles
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER update_content_sections_updated_at
    BEFORE UPDATE ON public.content_sections
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- 14. Mock Data for Content Sections (The 5 Long Questions)
DO $$
BEGIN
    INSERT INTO public.content_sections (title, content, category, order_index) VALUES
    (
        'How can Free Premium Gpts help you boost productivity in daily tasks?',
        'Free Premium Gpts revolutionizes daily productivity by offering 14 distinct chat styles tailored for different needs. The Quick Chat model (Llama-3.1-8b-instant) provides instant responses for scheduling, quick research, and brainstorming sessions. Task Master (Llama-4-scout-17b-16e-instruct) excels at project planning and task organization. For students, the platform streamlines research with instant access to information synthesis. Professionals benefit from automated email drafting, meeting summaries, and strategic planning assistance. Entrepreneurs can leverage Creative Chat for business idea development and market analysis. The Deep Thinking models offer thorough analysis for complex decisions, while Multilingual Buddy breaks down language barriers in global communications. By 2025, productivity enhancement through AI has become essential, and Free Premium Gpts delivers this capability without subscription costs, making advanced AI productivity tools accessible to everyone regardless of budget constraints.',
        'benefits',
        1
    ),
    (
        'How does Free Premium Gpts spark creativity for personal and professional projects?',
        'Creative Chat (Gemma2-9b-it) and other specialized models unlock unprecedented creative potential for writers, artists, marketers, and hobbyists. The platform generates fresh ideas for content creation, helping overcome creative blocks that traditionally stall projects. Writers can explore new narrative directions, develop character backgrounds, and brainstorm plot twists. Artists receive inspiration for visual concepts, color schemes, and artistic techniques. Marketing professionals tap into Creative Chat for campaign concepts, brand messaging, and social media content that resonates with target audiences. The Advanced Solver (Mistral-saba-24b) tackles complex creative challenges by analyzing successful creative patterns and suggesting innovative approaches. For personal projects like home design, event planning, or hobby development, the models provide expert-level guidance typically available only through expensive consultations. In 2025''s competitive creative landscape, Free Premium Gpts democratizes access to creative AI assistance, enabling individuals and small businesses to compete with larger organizations through enhanced creativity and ideation capabilities.',
        'benefits',
        2
    ),
    (
        'How can Free Premium Gpts assist in solving complex problems efficiently?',
        'Deep Thinking models including Deep Thinker (Llama-3.3-70b-versatile), Complex Solver (Mixtral-8x7b-32768), and Reasoning Explorer (Llama-4-maverick-17b-128e-instruct) excel at tackling multifaceted challenges through systematic analysis. The 15-second thinking timer ensures thorough consideration of complex problems exceeding 50 words, delivering step-by-step reasoning that breaks down intimidating issues into manageable components. Academic researchers benefit from comprehensive literature analysis, methodology development, and data interpretation guidance. Business professionals receive strategic problem-solving support for market analysis, operational optimization, and risk assessment. Technical challenges in programming, engineering, and scientific research receive detailed analytical approaches with consideration of multiple solution pathways. Personal decision-making improves through structured analysis of life choices, financial planning, and relationship dynamics. The models consider various perspectives, potential consequences, and alternative approaches that human analysis might overlook. By 2025, complex problem-solving has become increasingly important across all fields, and Free Premium Gpts provides enterprise-level analytical capabilities to individuals and small organizations without the traditional cost barriers.',
        'benefits',
        3
    ),
    (
        'How does Free Premium Gpts support multilingual communication and global tasks?',
        'Multilingual Buddy (Qwen3-32b) and Global Tasker (Moonshotai/kimi-k2-instruct) enable seamless cross-cultural communication and international collaboration in our increasingly connected world. These models facilitate real-time translation, cultural context interpretation, and region-specific business communication strategies. International businesses leverage these capabilities for customer support, marketing localization, and cross-border negotiations. Students studying abroad benefit from academic writing assistance in foreign languages and cultural integration guidance. Travelers receive instant translation support, local custom explanations, and practical travel advice. Remote workers collaborating with global teams can communicate effectively across language barriers while maintaining professional tone and cultural sensitivity. The models understand nuanced expressions, idioms, and cultural references that traditional translation tools often miss. For international e-commerce, the platform assists with product descriptions, customer service responses, and market-specific messaging. By 2025, global connectivity demands sophisticated multilingual AI support, and Free Premium Gpts provides this essential capability without geographic restrictions or premium pricing, fostering truly inclusive global communication.',
        'benefits',
        4
    ),
    (
        'How can Free Premium Gpts keep you engaged for continuous learning and growth?',
        'Free Premium Gpts transforms learning into an engaging, personalized experience through diverse interaction styles and continuous knowledge expansion opportunities. Prompt Helper models (both Small and Large versions) enhance user questioning techniques, leading to more productive conversations and deeper insights. Nuanced Talk (Llama3-70b-8192) provides sophisticated discussions that challenge thinking and expand perspectives across various subjects. The platform adapts to individual learning styles, offering visual learners detailed explanations, kinesthetic learners hands-on approaches, and auditory learners conversational formats. Regular engagement with different models prevents monotony while exposing users to varied analytical approaches and knowledge domains. Safe Chat (Llama-guard-4-12b) ensures secure exploration of sensitive topics in educational contexts. Professional development accelerates through targeted skill-building conversations, industry trend analysis, and career guidance discussions. Personal interests receive expert-level exploration, from cooking techniques to historical analysis to scientific discoveries. The variety of available models means learning never becomes stagnant, as users can switch between quick information gathering and deep analytical discussions. By 2025, continuous learning has become essential for career relevance, and Free Premium Gpts provides the engaging, accessible platform needed for lifelong education and intellectual growth.',
        'benefits',
        5
    );
END $$;