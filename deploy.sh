#!/bin/bash

echo "🚀 Simple Notes Deployment Helper"
echo "=================================="
echo ""

# Check if git remote exists
if git remote get-url origin &> /dev/null; then
    echo "✅ Git remote already configured"
    REMOTE_URL=$(git remote get-url origin)
    echo "   Remote: $REMOTE_URL"
else
    echo "❌ No git remote found"
    echo ""
    echo "Please set up GitHub first:"
    echo "1. Create a new repo at: https://github.com/new"
    echo "2. Run: git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git"
    echo "3. Run: git push -u origin main"
    exit 1
fi

echo ""
echo "📦 Checking if code is committed..."
if [[ -z $(git status -s) ]]; then
    echo "✅ All changes committed"
else
    echo "⚠️  You have uncommitted changes:"
    git status -s
    echo ""
    read -p "Commit changes now? (y/n) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        git add -A
        read -p "Enter commit message: " commit_msg
        git commit -m "$commit_msg"
        echo "✅ Changes committed"
    fi
fi

echo ""
echo "🔄 Pushing to GitHub..."
git push origin main

echo ""
echo "✅ Code pushed to GitHub!"
echo ""
echo "📋 Next Steps:"
echo "=============="
echo ""
echo "1. Go to: https://vercel.com/new"
echo "2. Sign in with GitHub"
echo "3. Import your repository"
echo "4. Add these environment variables:"
echo ""
echo "   NEXT_PUBLIC_FIREBASE_API_KEY"
echo "   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN"
echo "   NEXT_PUBLIC_FIREBASE_PROJECT_ID"
echo "   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET"
echo "   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID"
echo "   NEXT_PUBLIC_FIREBASE_APP_ID"
echo ""
echo "5. Click 'Deploy'"
echo ""
echo "🎉 Your app will be live in 2-3 minutes!"
echo ""
echo "Or install Vercel CLI for one-command deploy:"
echo "  npm i -g vercel"
echo "  vercel"
