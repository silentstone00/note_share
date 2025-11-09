# Firebase Setup Guide

Follow these steps to set up Firebase for your Simple Notes app.

## Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **"Add project"** or **"Create a project"**
3. Enter a project name (e.g., "simple-notes")
4. Click **"Continue"**
5. (Optional) Disable Google Analytics if you don't need it
6. Click **"Create project"**
7. Wait for the project to be created, then click **"Continue"**

## Step 2: Enable Firestore Database

1. In your Firebase project, click on **"Firestore Database"** in the left sidebar
2. Click **"Create database"**
3. Select **"Start in test mode"** (we'll update security rules later)
4. Choose a location for your database (select the closest region to your users)
5. Click **"Enable"**
6. Wait for Firestore to initialize

## Step 3: Get Your Firebase Configuration

1. Click on the **gear icon (⚙️)** next to "Project Overview" in the left sidebar
2. Select **"Project settings"**
3. Scroll down to the **"Your apps"** section
4. Click on the **web icon (`</>`)** to add a web app
5. Register your app:
   - Enter an app nickname (e.g., "Simple Notes Web")
   - (Optional) Check "Also set up Firebase Hosting"
   - Click **"Register app"**
6. You'll see your Firebase configuration object. It looks like this:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdefghijklmnop"
};
```

7. **Copy these values** - you'll need them for the next step

## Step 4: Create Environment Variables File

Create a `.env.local` file in the root of your project with these values:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

Replace the values with the ones from Step 3.

## Step 5: Configure Firestore Security Rules

1. In Firebase Console, go to **"Firestore Database"**
2. Click on the **"Rules"** tab
3. Replace the existing rules with:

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

4. Click **"Publish"**

⚠️ **Note**: These rules allow public access. Anyone with a link can access notes. For production, consider adding authentication or rate limiting.

## Step 6: Create Firestore Index (Optional)

The app will work without an index, but for better performance:

1. When you first query notes, Firebase may show an error with a link to create an index
2. Click the link in the error message to automatically create the index
3. Or manually create it:
   - Go to **"Firestore Database"** > **"Indexes"** tab
   - Click **"Create Index"**
   - Collection: `notes`
   - Fields to index:
     - `userLink` (Ascending)
     - `updatedAt` (Descending)
   - Click **"Create"**

## Step 7: Test Your Setup

1. Start your development server:
   ```bash
   npm run dev
   ```

2. Open [http://localhost:3000](http://localhost:3000)

3. Try creating a new link (e.g., "test-notes")

4. If everything works, you should be able to:
   - Create a link
   - Create notes
   - Edit notes
   - See notes sync in real-time

## Troubleshooting

### Error: "Firebase: Error (auth/invalid-api-key)"
- Check that your `.env.local` file has the correct values
- Make sure the file is in the root directory
- Restart your dev server after creating/updating `.env.local`

### Error: "Missing or insufficient permissions"
- Check your Firestore security rules (Step 5)
- Make sure you published the rules

### Error: "Index not found"
- Create the index as described in Step 6
- Or the app will use a fallback (client-side sorting)

### Notes not appearing
- Check the browser console for errors
- Verify Firestore is enabled in your Firebase project
- Check that your security rules allow read/write access

## Next Steps

Once Firebase is set up:
1. Test the app locally
2. Deploy to Vercel (see README.md for deployment instructions)
3. Add your environment variables to Vercel
4. Enjoy your notes app! 📝

## Security Considerations

For production use, consider:
- Adding password protection to links
- Implementing Firebase Authentication
- Adding rate limiting
- Restricting access based on IP or other factors
- Using more restrictive security rules

