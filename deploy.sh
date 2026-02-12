#!/bin/bash

# 🚀 Quick Deploy Script for Vercel
# This script helps you prepare your project for deployment

echo "🚀 Expense Tracker - Vercel Deployment Helper"
echo "=============================================="
echo ""

# Check if git is initialized
if [ ! -d .git ]; then
    echo "📦 Initializing Git repository..."
    git init
    echo "✅ Git initialized"
else
    echo "✅ Git already initialized"
fi

# Check if .env exists
if [ ! -f .env ]; then
    echo "❌ Error: .env file not found!"
    echo "Please create .env file with your Supabase credentials"
    exit 1
else
    echo "✅ .env file found"
fi

# Check if .env.example exists
if [ ! -f .env.example ]; then
    echo "⚠️  Warning: .env.example not found"
    echo "Creating .env.example..."
    cat > .env.example << EOF
VITE_SUPABASE_URL=your_supabase_url_here
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here
EOF
    echo "✅ .env.example created"
else
    echo "✅ .env.example found"
fi

# Add all files
echo ""
echo "📝 Adding files to git..."
git add .

# Commit
echo "💾 Creating commit..."
read -p "Enter commit message (default: 'Ready for deployment'): " commit_msg
commit_msg=${commit_msg:-"Ready for deployment"}
git commit -m "$commit_msg"

echo ""
echo "✅ Project is ready for deployment!"
echo ""
echo "📋 Next Steps:"
echo "1. Create a new repository on GitHub"
echo "2. Run these commands:"
echo ""
echo "   git remote add origin https://github.com/YOUR_USERNAME/expense-tracker.git"
echo "   git branch -M main"
echo "   git push -u origin main"
echo ""
echo "3. Go to vercel.com and import your GitHub repository"
echo "4. Add environment variables in Vercel:"
echo "   - VITE_SUPABASE_URL"
echo "   - VITE_SUPABASE_ANON_KEY"
echo ""
echo "5. Deploy! 🎉"
echo ""
echo "For detailed instructions, see DEPLOYMENT_GUIDE.md"
