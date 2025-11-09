# Simple Notes Web App

A modern, responsive notes web application where users can access their notes from any device using a unique custom link. Built with Next.js, Firebase Firestore, and TipTap rich text editor.

## Features

- **Unique Link System**: Each user gets a custom link to access their notes
- **Rich Text Editing**: Format your notes with bold, italic, underline, headings, and lists
- **Multi-Device Access**: Access your notes from mobile, tablet, and desktop
- **Real-time Sync**: Changes sync automatically across all devices
- **Auto-save**: Notes are automatically saved as you type
- **Responsive Design**: Optimized for both mobile and desktop experiences
- **No Authentication Required**: Simply use your unique link to access your notes

## Tech Stack

- **Frontend**: Next.js 14+ with React and TypeScript
- **Database**: Firebase Firestore
- **Rich Text Editor**: TipTap
- **Styling**: Tailwind CSS
- **Deployment**: Vercel (recommended)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- A Firebase project (free tier works perfectly)

### Setup Instructions

1. **Clone the repository** (if applicable) or navigate to the project directory

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up Firebase**:
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Create a new project (or use an existing one)
   - Enable Firestore Database
   - Go to Project Settings > General
   - Scroll down to "Your apps" and click the web icon (`</>`)
   - Register your app and copy the Firebase configuration

4. **Configure environment variables**:
   Create a `.env.local` file in the root directory with your Firebase credentials:
   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
   ```

5. **Set up Firestore Security Rules**:
   Go to Firestore Database > Rules and set:
   ```javascript
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /users/{userId} {
         allow read, write: if true;
       }
       match /notes/{noteId} {
         allow read, write: if true;
       }
     }
   }
   ```
   Note: These rules allow public access. For production, consider adding rate limiting or authentication.

6. **Create Firestore Index** (if needed):
   - Firestore may prompt you to create an index for the notes query
   - Click the link in the error message to create it automatically
   - Or manually create an index in Firestore Console:
     - Collection: `notes`
     - Fields: `userLink` (Ascending), `updatedAt` (Descending)

7. **Run the development server**:
   ```bash
   npm run dev
   ```

8. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Usage

1. **Create a new link**:
   - Enter a custom link name (e.g., "my-notes")
   - Click "Go" or "Create New Link"
   - If the link is taken, you'll see suggestions for alternative links

2. **Access existing notes**:
   - Enter your link and click "Access Existing"
   - Or simply navigate to `/notes/your-link`

3. **Create and edit notes**:
   - Click "New Note" to create a new note
   - Use the rich text toolbar to format your text
   - Notes auto-save as you type
   - Click on a note in the sidebar to switch between notes

4. **Delete notes**:
   - Click the "Delete" button on any note in the sidebar
   - Confirm the deletion

## Project Structure

```
/
├── app/
│   ├── page.tsx                 # Landing page
│   ├── notes/[link]/page.tsx    # Notes page for each user
│   ├── api/check-link/          # API route for link validation
│   ├── layout.tsx               # Root layout
│   └── globals.css              # Global styles
├── components/
│   ├── LinkInput.tsx            # Link input and creation form
│   ├── NoteList.tsx             # Sidebar with list of notes
│   ├── NoteEditor.tsx           # Main note editor component
│   └── RichTextEditor.tsx       # TipTap rich text editor
├── lib/
│   ├── firebase.ts              # Firebase configuration
│   ├── firestore.ts             # Firestore helper functions
│   └── utils.ts                 # Utility functions
└── package.json
```

## Deployment

### Deploy to Vercel

1. **Push your code to GitHub** (if not already done)

2. **Import your project to Vercel**:
   - Go to [Vercel](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository

3. **Add environment variables**:
   - In Vercel project settings, add all the Firebase environment variables
   - Use the same variable names as in your `.env.local` file

4. **Deploy**:
   - Vercel will automatically deploy your app
   - Your app will be available at `https://your-project.vercel.app`

### Firebase Configuration

Make sure to:
- Update Firebase project settings to allow your Vercel domain
- Set up Firestore indexes as mentioned in the setup instructions
- Configure Firestore security rules (as shown in setup)

## Firebase Free Tier Limits

The Firebase free tier includes:
- 1 GB storage
- 50,000 reads per day
- 20,000 writes per day
- 20,000 deletes per day

This is more than enough for personal use and small projects.

## Security Considerations

- The current implementation uses link-based access (no authentication)
- Anyone with your link can access and edit your notes
- For production use, consider:
  - Adding password protection
  - Implementing Firebase Authentication
  - Adding rate limiting
  - Implementing proper access control

## Contributing

Feel free to submit issues and enhancement requests!

## License

This project is open source and available under the MIT License.
