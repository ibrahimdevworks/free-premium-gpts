# Supabase Integration Setup Guide

## Prerequisites

1. **Node.js** installed on your system
2. **Supabase account** (free at [supabase.com](https://supabase.com))
3. **GROQ API key** (get from [console.groq.com](https://console.groq.com))

## Step 1: Create Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign up/login
2. Click "New Project"
3. Choose your organization
4. Enter project details:
   - **Name**: `free-premium-gpts`
   - **Database Password**: Create a strong password
   - **Region**: Choose closest to your users
5. Click "Create new project"
6. Wait for project to be ready (2-3 minutes)

## Step 2: Get Your Credentials

1. In your Supabase dashboard, go to **Settings** → **API**
2. Copy these values:
   - **Project URL** (looks like: `https://your-project-ref.supabase.co`)
   - **anon public** key (starts with `eyJ...`)

## Step 3: Create Environment File

Create a `.env` file in your project root with:

```bash
# Supabase Configuration
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here

# GROQ API Configuration
VITE_GROQ_API_KEY=your-groq-api-key-here
```

## Step 4: Run Database Migration

### Option A: Using Supabase CLI (Recommended)

```bash
# Install Supabase CLI
npm install -g supabase

# Login to Supabase
supabase login

# Link your project (replace YOUR_PROJECT_REF)
supabase link --project-ref YOUR_PROJECT_REF

# Run the migration
supabase db push
```

### Option B: Using Supabase Dashboard

1. Go to your Supabase project dashboard
2. Navigate to **SQL Editor**
3. Copy the entire content from `supabase/migrations/20250728020951_free_premium_gpts_schema.sql`
4. Paste it in the SQL editor
5. Click "Run" to execute the migration

## Step 5: Verify Setup

1. Start your development server:
   ```bash
   npm start
   ```

2. Open your browser and go to `http://localhost:5173`
3. Look for the "Supabase Connection Test" section
4. If you see "✅ Supabase connection successful!" - you're all set!

## Step 6: Remove Test Component

After confirming the connection works, remove the test component:

1. Remove the import from `src/pages/homepage/index.jsx`:
   ```jsx
   // Remove this line:
   import SupabaseTest from '../../components/SupabaseTest';
   ```

2. Remove the test section from the homepage:
   ```jsx
   // Remove this section:
   <section className="py-8 px-4">
     <SupabaseTest />
   </section>
   ```

3. Delete the test file:
   ```bash
   rm src/components/SupabaseTest.jsx
   ```

## Database Schema Overview

Your migration creates these tables:

- **`user_profiles`**: Extended user data with roles
- **`content_sections`**: The 5 benefit explanations
- **`user_interactions`**: Track user behavior
- **`chat_sessions`**: Persistent chat history

## Troubleshooting

### Common Issues:

1. **"Connection failed" error**:
   - Check your environment variables
   - Verify your Supabase URL and key
   - Ensure the migration ran successfully

2. **"Table doesn't exist" error**:
   - Run the migration again
   - Check the SQL editor for any errors

3. **Authentication issues**:
   - Verify RLS policies are set up correctly
   - Check user permissions in Supabase dashboard

### Getting Help:

- Check [Supabase Docs](https://supabase.com/docs)
- Visit [Supabase Discord](https://discord.supabase.com)
- Review the migration file for schema details

## Next Steps

After successful integration:

1. **Test Authentication**: Try registering/logging in
2. **Test Chat Interface**: Send messages and verify persistence
3. **Monitor Usage**: Check Supabase dashboard for data
4. **Deploy**: When ready, deploy to your hosting platform

## Security Notes

- Never commit your `.env` file to version control
- Use environment variables in production
- Regularly rotate your API keys
- Monitor your Supabase usage and billing 