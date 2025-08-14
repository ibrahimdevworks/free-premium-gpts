const fs = require('fs');
const path = require('path');

const envContent = `# Supabase Configuration
VITE_SUPABASE_URL=https://ymfvqbqauhjhygyiskkn.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InltZnZxYnFhdWhqaHlneWlza2tuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQwMDA1MzcsImV4cCI6MjA2OTU3NjUzN30.K9saq7Lpx9qZHsIBkZ72Ai0_uuVl4yGygS9nlQkqNJ4

# GROQ API Configuration
VITE_GROQ_API_KEY=your_groq_api_key_here

# Environment
VITE_NODE_ENV=development
`;

const envPath = path.join(__dirname, '.env');

try {
  fs.writeFileSync(envPath, envContent);
  console.log('✅ .env file created successfully!');
  console.log('📝 Please update VITE_GROQ_API_KEY with your actual GROQ API key');
  console.log('🚀 You can now run the database migration');
} catch (error) {
  console.error('❌ Error creating .env file:', error.message);
} 