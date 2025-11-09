#!/bin/bash
# Cleanup script for Next.js dev server

echo "🧹 Cleaning up Next.js processes..."

# Kill processes on ports 3000 and 3001
lsof -ti:3000,3001 2>/dev/null | xargs kill -9 2>/dev/null
echo "✅ Freed up ports 3000 and 3001"

# Kill all Next.js dev processes
pkill -9 -f "next dev" 2>/dev/null
pkill -9 -f "next-server" 2>/dev/null
echo "✅ Killed Next.js processes"

# Remove lock file and .next directory
rm -rf .next/dev/lock .next 2>/dev/null
echo "✅ Removed lock files"

# Kill any suspended jobs
jobs -p | xargs kill -9 2>/dev/null
echo "✅ Cleaned up suspended jobs"

echo "✨ Cleanup complete! You can now run 'npm run dev'"

