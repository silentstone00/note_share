# Quick Setup Checklist

Use this checklist to set up Firebase for your Simple Notes app.

## Prerequisites
- [ ] You have a Google account
- [ ] You have Node.js installed (already done ✅)

## Firebase Setup

### Step 1: Create Firebase Project
- [ ] Go to https://console.firebase.google.com/
- [ ] Click "Add project"
- [ ] Enter project name: `simple-notes` (or your preferred name)
- [ ] Click "Continue"
- [ ] (Optional) Disable Google Analytics
- [ ] Click "Create project"
- [ ] Wait for project creation
- [ ] Click "Continue"

### Step 2: Enable Firestore
- [ ] Click "Firestore Database" in left sidebar
- [ ] Click "Create database"
- [ ] Select "Start in test mode"
- [ ] Choose database location (closest to you)
- [ ] Click "Enable"
- [ ] Wait for initialization

### Step 3: Get Configuration Values
- [ ] Click gear icon (⚙️) → "Project settings"
- [ ] Scroll to "Your apps" section
- [ ] Click web icon (`</>`)
- [ ] Enter app nickname: "Simple Notes Web"
- [ ] Click "Register app"
- [ ] Copy the configuration values shown

### Step 4: Create .env.local File
- [ ] Copy `.env.local.example` to `.env.local`
- [ ] Open `.env.local` in your editor
- [ ] Replace all placeholder values with your Firebase config:
  - [ ] `NEXT_PUBLIC_FIREBASE_API_KEY`
  - [ ] `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
  - [ ] `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
  - [ ] `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
  - [ ] `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
  - [ ] `NEXT_PUBLIC_FIREBASE_APP_ID`

### Step 5: Configure Security Rules
- [ ] Go to "Firestore Database" → "Rules" tab
- [ ] Replace rules with the rules from FIREBASE_SETUP.md
- [ ] Click "Publish"

### Step 6: Test the App
- [ ] Run `npm run dev`
- [ ] Open http://localhost:3000
- [ ] Try creating a link (e.g., "test-notes")
- [ ] Create a note
- [ ] Verify notes save and load correctly

## ✅ You're Done!

If all steps are checked, your app is ready to use!

## Need Help?

- See `FIREBASE_SETUP.md` for detailed instructions
- Check the README.md for deployment instructions
- Common issues are listed in FIREBASE_SETUP.md troubleshooting section

