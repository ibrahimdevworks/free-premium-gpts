# PowerShell script to create .env file

$envContent = @"
# Supabase Configuration
VITE_SUPABASE_URL=https://ymfvqbqauhjhygyiskkn.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InltZnZxYnFhdWhqaHlneWlza2tuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQwMDA1MzcsImV4cCI6MjA2OTU3NjUzN30.K9saq7Lpx9qZHsIBkZ72Ai0_uuVl4yGygS9nlQkqNJ4

# GROQ API Configuration
VITE_GROQ_API_KEY=your_groq_api_key_here

# Environment
VITE_NODE_ENV=development
"@

try {
    $envContent | Out-File -FilePath ".env" -Encoding UTF8
    Write-Host "✅ .env file created successfully!" -ForegroundColor Green
    Write-Host "📝 Please update VITE_GROQ_API_KEY with your actual GROQ API key" -ForegroundColor Yellow
    Write-Host "🚀 You can now run the database migration" -ForegroundColor Green
} catch {
    Write-Host "❌ Error creating .env file: $($_.Exception.Message)" -ForegroundColor Red
} 