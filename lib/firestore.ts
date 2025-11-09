import { 
  collection, 
  doc, 
  getDoc, 
  setDoc, 
  getDocs, 
  query, 
  where, 
  orderBy, 
  deleteDoc, 
  updateDoc,
  serverTimestamp,
  Timestamp,
  onSnapshot,
  QuerySnapshot
} from 'firebase/firestore';
import { db } from './firebase';

export interface User {
  createdAt: Timestamp;
  lastAccessed: Timestamp;
}

export interface Note {
  id: string;
  userLink: string;
  title: string;
  content: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  order: number;
}

/**
 * Check if a link exists in the users collection
 */
export async function checkLinkExists(link: string): Promise<boolean> {
  try {
    const userRef = doc(db, 'users', link);
    const userSnap = await getDoc(userRef);
    return userSnap.exists();
  } catch (error) {
    console.error('Error checking link:', error);
    return false;
  }
}

/**
 * Create a new user with the given link
 */
export async function createUser(link: string): Promise<boolean> {
  try {
    const userRef = doc(db, 'users', link);
    await setDoc(userRef, {
      createdAt: serverTimestamp(),
      lastAccessed: serverTimestamp(),
    });
    return true;
  } catch (error) {
    console.error('Error creating user:', error);
    return false;
  }
}

/**
 * Update user's last accessed timestamp
 */
export async function updateUserAccess(link: string): Promise<void> {
  try {
    const userRef = doc(db, 'users', link);
    await updateDoc(userRef, {
      lastAccessed: serverTimestamp(),
    });
  } catch (error) {
    console.error('Error updating user access:', error);
  }
}

/**
 * Get all notes for a user
 */
export async function getNotes(userLink: string): Promise<Note[]> {
  try {
    const notesRef = collection(db, 'notes');
    const q = query(
      notesRef,
      where('userLink', '==', userLink),
      orderBy('updatedAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    })) as Note[];
  } catch (error: any) {
    console.error('Error getting notes:', error);
    // If index doesn't exist, try without orderBy as fallback
    if (error?.code === 'failed-precondition') {
      try {
        const fallbackQ = query(
          collection(db, 'notes'),
          where('userLink', '==', userLink)
        );
        const fallbackSnapshot = await getDocs(fallbackQ);
        const notes = fallbackSnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        })) as Note[];
        // Sort client-side as fallback
        return notes.sort((a, b) => {
          if (!a.updatedAt || !b.updatedAt) return 0;
          const aTime = a.updatedAt instanceof Timestamp ? a.updatedAt.toMillis() : 0;
          const bTime = b.updatedAt instanceof Timestamp ? b.updatedAt.toMillis() : 0;
          return bTime - aTime;
        });
      } catch (fallbackError) {
        console.error('Error getting notes (fallback):', fallbackError);
        return [];
      }
    }
    return [];
  }
}

/**
 * Subscribe to notes changes in real-time
 */
export function subscribeToNotes(
  userLink: string,
  callback: (notes: Note[]) => void
): () => void {
  const notesRef = collection(db, 'notes');
  let unsubscribe: (() => void) | null = null;
  
  // Helper function to sort notes client-side
  const sortNotes = (notes: Note[]): Note[] => {
    return [...notes].sort((a, b) => {
      if (!a.updatedAt || !b.updatedAt) return 0;
      const aTime = a.updatedAt instanceof Timestamp ? a.updatedAt.toMillis() : 0;
      const bTime = b.updatedAt instanceof Timestamp ? b.updatedAt.toMillis() : 0;
      return bTime - aTime;
    });
  };
  
  // Try with orderBy first (requires index)
  const q = query(
    notesRef,
    where('userLink', '==', userLink),
    orderBy('updatedAt', 'desc')
  );
  
  // Setup subscription with error handling
  unsubscribe = onSnapshot(
    q,
    (snapshot: QuerySnapshot) => {
      const notes = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      })) as Note[];
      callback(notes);
    },
    (error: any) => {
      console.warn('Firestore index not found, using fallback query:', error.message);
      
      // If index doesn't exist (failed-precondition), use fallback
      if (error?.code === 'failed-precondition' || error?.code === 9) {
        // Clean up previous subscription
        if (unsubscribe) {
          unsubscribe();
        }
        
        // Fallback: query without orderBy, sort client-side
        const fallbackQ = query(
          notesRef,
          where('userLink', '==', userLink)
        );
        
        unsubscribe = onSnapshot(
          fallbackQ,
          (snapshot: QuerySnapshot) => {
            const notes = snapshot.docs.map(doc => ({
              id: doc.id,
              ...doc.data(),
            })) as Note[];
            // Sort client-side
            const sortedNotes = sortNotes(notes);
            callback(sortedNotes);
          },
          (fallbackError: any) => {
            console.error('Error in fallback query:', fallbackError);
            callback([]);
          }
        );
      } else {
        // For other errors, try fallback anyway
        console.error('Error subscribing to notes:', error);
        if (unsubscribe) {
          unsubscribe();
        }
        
        const fallbackQ = query(
          notesRef,
          where('userLink', '==', userLink)
        );
        
        unsubscribe = onSnapshot(
          fallbackQ,
          (snapshot: QuerySnapshot) => {
            const notes = snapshot.docs.map(doc => ({
              id: doc.id,
              ...doc.data(),
            })) as Note[];
            const sortedNotes = sortNotes(notes);
            callback(sortedNotes);
          },
          (fallbackError: any) => {
            console.error('Error in fallback query:', fallbackError);
            callback([]);
          }
        );
      }
    }
  );
  
  return () => {
    if (unsubscribe) {
      unsubscribe();
    }
  };
}

/**
 * Create a new note
 */
export async function createNote(userLink: string, title: string = 'Untitled Note'): Promise<string | null> {
  try {
    const notesRef = collection(db, 'notes');
    const notes = await getNotes(userLink);
    const maxOrder = notes.length > 0 
      ? Math.max(...notes.map(n => n.order || 0)) 
      : 0;
    
    const newNoteRef = doc(notesRef);
    await setDoc(newNoteRef, {
      userLink,
      title,
      content: '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      order: maxOrder + 1,
    });
    
    return newNoteRef.id;
  } catch (error) {
    console.error('Error creating note:', error);
    return null;
  }
}

/**
 * Update a note
 */
export async function updateNote(
  noteId: string,
  updates: { title?: string; content?: string }
): Promise<boolean> {
  try {
    const noteRef = doc(db, 'notes', noteId);
    await updateDoc(noteRef, {
      ...updates,
      updatedAt: serverTimestamp(),
    });
    return true;
  } catch (error) {
    console.error('Error updating note:', error);
    return false;
  }
}

/**
 * Delete a note
 */
export async function deleteNote(noteId: string): Promise<boolean> {
  try {
    const noteRef = doc(db, 'notes', noteId);
    await deleteDoc(noteRef);
    return true;
  } catch (error) {
    console.error('Error deleting note:', error);
    return false;
  }
}

