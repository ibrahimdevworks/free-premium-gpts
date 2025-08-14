# New Supabase Database Setup Guide

## 🔧 Environment Configuration

Create a `.env` file in the root directory with the following content:

```env
# Supabase Configuration
VITE_SUPABASE_URL=https://ymfvqbqauhjhygyiskkn.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InltZnZxYnFhdWhqaHlneWlza2tuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQwMDA1MzcsImV4cCI6MjA2OTU3NjUzN30.K9saq7Lpx9qZHsIBkZ72Ai0_uuVl4yGygS9nlQkqNJ4

# GROQ API Configuration
VITE_GROQ_API_KEY=your_groq_api_key_here

# Environment
VITE_NODE_ENV=development
```

## 🗄️ Database Migration

### Option 1: Using Supabase CLI

1. Install Supabase CLI if not already installed:
```bash
npm install -g supabase
```

2. Login to Supabase:
```bash
supabase login
```

3. Link your project:
```bash
supabase link --project-ref ymfvqbqauhjhygyiskkn
```

4. Run the migration:
```bash
supabase db push
```

### Option 2: Using Supabase Dashboard

1. Go to your Supabase dashboard: https://supabase.com/dashboard/project/ymfvqbqauhjhygyiskkn
2. Navigate to SQL Editor
3. Copy and paste the content from `supabase/migrations/20250101000000_new_supabase_schema.sql`
4. Execute the SQL script

## 📊 Database Schema Overview

### Tables Created:
- **user_profiles**: User account information
- **content_sections**: The 5 long questions content
- **user_interactions**: Chat and interaction tracking
- **chat_sessions**: Chat session management

### Features:
- ✅ Row Level Security (RLS) enabled
- ✅ Automatic user profile creation
- ✅ Timestamp triggers
- ✅ Proper indexing for performance
- ✅ Mock data for content sections

## 🔐 Security Features

### RLS Policies:
- Users can only access their own profiles
- Users can only access their own interactions and sessions
- Content sections are publicly readable
- Admins have full access to content sections

### Helper Functions:
- `is_profile_owner()`: Check if user owns a profile
- `owns_session()`: Check if user owns a session
- `owns_interaction()`: Check if user owns an interaction

## 🚀 Testing the Integration

1. Start the development server:
```bash
npm run dev
```

2. Test user registration and login
3. Verify that user profiles are created automatically
4. Test chat functionality and interaction tracking

## 📝 Notes

- The migration includes updated content that reflects the current 15-model structure
- All guard models have been removed from the content
- Advanced models are properly referenced in the content sections
- The 10-word timer threshold is reflected in the content

## 🔄 Rollback (if needed)

If you need to rollback the migration:

```bash
supabase db reset
```

Or manually drop tables in the Supabase dashboard SQL editor. 