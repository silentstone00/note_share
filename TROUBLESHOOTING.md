# Troubleshooting Guide

## Common Issues and Solutions

### Issue: "Unable to acquire lock" or "Port is in use"

**Symptoms:**
- Error: `Unable to acquire lock at .next/dev/lock`
- Error: `Port 3000 is in use`
- Multiple Next.js processes running

**Solution:**

1. **Quick Fix - Use the cleanup script:**
   ```bash
   ./cleanup.sh
   npm run dev
   ```

2. **Manual Fix:**
   ```bash
   # Kill processes on ports 3000 and 3001
   lsof -ti:3000,3001 | xargs kill -9
   
   # Kill all Next.js processes
   pkill -9 -f "next dev"
   
   # Remove lock file
   rm -rf .next/dev/lock .next
   
   # Restart
   npm run dev
   ```

3. **If process was suspended (Ctrl+Z):**
   ```bash
   # List suspended jobs
   jobs
   
   # Kill suspended job
   kill %1  # or the job number shown
   
   # Or kill all jobs
   jobs -p | xargs kill -9
   ```

### Issue: Firestore Index Error

**Symptoms:**
- Console error about missing index
- Link to create index in Firebase

**Solution:**

1. **Quick Fix (Recommended):**
   - Click the link in the error message
   - Firebase will create the index automatically
   - Wait 1-2 minutes for index to build

2. **Manual Fix:**
   - Go to Firebase Console → Firestore Database → Indexes
   - Click "Create Index"
   - Collection: `notes`
   - Fields: `userLink` (Ascending), `updatedAt` (Descending)
   - Click "Create"

3. **Note:** The app works without the index (uses fallback), but creating it improves performance.

### Issue: TipTap SSR Error

**Symptoms:**
- Error: "SSR has been detected, please set `immediatelyRender` explicitly"

**Solution:**
- This should already be fixed in the code
- If you see this error, clear cache and restart:
  ```bash
  rm -rf .next
  npm run dev
  ```

### Issue: Environment Variables Not Loading

**Symptoms:**
- Firebase connection errors
- "Invalid API key" errors

**Solution:**

1. **Verify `.env.local` exists:**
   ```bash
   ls -la .env.local
   ```

2. **Check environment variables are set:**
   ```bash
   cat .env.local
   ```

3. **Restart dev server:**
   - Environment variables only load on server start
   - Stop server (Ctrl+C) and restart: `npm run dev`

4. **Verify Firebase config:**
   - Check Firebase Console for correct values
   - Ensure all variables start with `NEXT_PUBLIC_`

### Issue: Notes Not Saving

**Symptoms:**
- Notes don't persist
- Changes don't save

**Solution:**

1. **Check Firestore Security Rules:**
   - Go to Firebase Console → Firestore Database → Rules
   - Ensure rules allow read/write:
   ```javascript
   match /notes/{noteId} {
     allow read, write: if true;
   }
   ```

2. **Check Browser Console:**
   - Open browser DevTools (F12)
   - Look for errors in Console tab
   - Check Network tab for failed requests

3. **Verify Firestore is enabled:**
   - Go to Firebase Console
   - Ensure Firestore Database is enabled
   - Check database is in "Native mode" (not Datastore mode)

### Issue: Build Errors

**Symptoms:**
- TypeScript errors
- Compilation errors
- Build fails

**Solution:**

1. **Clear cache and rebuild:**
   ```bash
   rm -rf .next node_modules
   npm install
   npm run build
   ```

2. **Check for TypeScript errors:**
   ```bash
   npx tsc --noEmit
   ```

3. **Check for linting errors:**
   ```bash
   npm run lint
   ```

### Issue: App Not Loading on Mobile

**Symptoms:**
- App works on desktop but not mobile
- Network errors on mobile

**Solution:**

1. **Check network URL:**
   - Use the network URL shown in terminal (e.g., `http://192.168.1.3:3000`)
   - Ensure mobile device is on same WiFi network

2. **Check firewall:**
   - Ensure firewall allows connections on port 3000
   - Try disabling firewall temporarily to test

3. **For production:**
   - Deploy to Vercel for HTTPS and proper mobile access
   - See README.md for deployment instructions

## Still Having Issues?

1. **Check the logs:**
   - Browser console (F12)
   - Terminal output
   - Firebase Console logs

2. **Verify setup:**
   - Firebase project is created
   - Firestore is enabled
   - Security rules are set
   - Environment variables are correct

3. **Reset everything:**
   ```bash
   # Clean everything
   rm -rf .next node_modules
   npm install
   npm run dev
   ```

4. **Check documentation:**
   - `README.md` - Main setup guide
   - `FIREBASE_SETUP.md` - Firebase configuration
   - `NEXT_STEPS.md` - Post-setup steps

