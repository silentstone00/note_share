# Next Steps After Firebase Configuration

Great! Your Firebase configuration is now set up. Here's what to do next:

## ✅ Completed
- [x] Firebase project created: `smplnotes-c477b`
- [x] Environment variables configured in `.env.local`

## 🔧 Required: Configure Firestore

### Step 1: Enable Firestore Database
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: **smplnotes-c477b**
3. Click **"Firestore Database"** in the left sidebar
4. If you see "Create database", click it
5. Select **"Start in test mode"**
6. Choose a location (select the closest region to you)
7. Click **"Enable"**
8. Wait for Firestore to initialize

### Step 2: Set Up Security Rules
1. In Firestore Database, click the **"Rules"** tab
2. Replace the existing rules with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow public read/write for users collection
    match /users/{userId} {
      allow read, write: if true;
    }
    
    // Allow public read/write for notes collection
    match /notes/{noteId} {
      allow read, write: if true;
    }
  }
}
```

3. Click **"Publish"**

⚠️ **Important**: These rules allow public access. Anyone with a link can access notes. This is fine for personal use, but for production consider adding authentication.

### Step 3: Create Firestore Index (Optional)
The app will work without this, but for better performance:

1. When you first use the app, Firebase may show an error with a link to create an index
2. Click the link in the error message to automatically create it
3. Or manually create it:
   - Go to **"Firestore Database"** > **"Indexes"** tab
   - Click **"Create Index"**
   - Collection: `notes`
   - Fields:
     - `userLink` (Ascending)
     - `updatedAt` (Descending)
   - Click **"Create"**

## 🚀 Test Your App

1. **Start the development server:**
   ```bash
   npm run dev
   ```

2. **Open your browser:**
   - Go to http://localhost:3000

3. **Test the app:**
   - Try creating a new link (e.g., "my-notes")
   - Create a note
   - Edit the note
   - Verify notes save automatically
   - Try accessing the same link from another device/browser

## ✅ Verification Checklist

- [ ] Firestore Database is enabled
- [ ] Security rules are published
- [ ] App runs without errors (`npm run dev`)
- [ ] Can create a link
- [ ] Can create notes
- [ ] Notes save automatically
- [ ] Notes appear in Firestore console

## 🐛 Troubleshooting

### "Missing or insufficient permissions"
- Make sure you published the security rules (Step 2)
- Check that rules allow `read, write: if true`

### "Index not found"
- This is okay! The app will use client-side sorting as a fallback
- Or create the index as described in Step 3

### "Firebase: Error (auth/invalid-api-key)"
- Verify your `.env.local` file exists
- Restart your dev server after creating `.env.local`
- Check that all environment variables are set correctly

### Notes not appearing
- Check browser console for errors
- Verify Firestore is enabled in Firebase Console
- Check that security rules are published
- Look at Firestore Database to see if documents are being created

## 🎉 You're Ready!

Once all steps are complete, your app is ready to use! You can:
- Create notes with custom links
- Access notes from any device
- Share links with others (they can access your notes)
- Deploy to Vercel for production use

## 📱 Next: Deploy to Vercel

When you're ready to deploy:
1. Push your code to GitHub
2. Import project to Vercel
3. Add environment variables in Vercel settings (same as `.env.local`)
4. Deploy!

See README.md for detailed deployment instructions.

