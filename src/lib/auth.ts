'use client';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut as firebaseSignOut, 
  User as FirebaseUser 
} from 'firebase/auth';
import { auth, db } from './firebase';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { User, UserRole } from './users';

export const signUpWithEmail = async (email: string, password: string): Promise<FirebaseUser> => {
  try {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    return result.user;
  } catch (error) {
    console.error("Error signing up with email: ", error);
    throw error;
  }
};

export const signInWithEmail = async (email: string, password: string): Promise<FirebaseUser> => {
  try {
    const result = await signInWithEmailAndPassword(auth, email, password);
    return result.user;
  } catch (error) {
    console.error("Error signing in with email: ", error);
    throw error;
  }
};


export const signOut = async () => {
  try {
    await firebaseSignOut(auth);
    // Redirect to home page after sign out
    window.location.href = '/';
  } catch (error)
{
    console.error("Error signing out: ", error);
  }
};

export const createUserProfile = async (user: FirebaseUser, role: UserRole): Promise<User> => {
  const userRef = doc(db, 'users', user.uid);
  const userProfile: User = {
    uid: user.uid,
    email: user.email,
    displayName: user.displayName || user.email, // Use email as display name if not available
    photoURL: user.photoURL,
    role: role,
  };
  await setDoc(userRef, userProfile);
  return userProfile;
};

export const getUserProfile = async (uid: string): Promise<User | null> => {
  const userRef = doc(db, 'users', uid);
  const userDoc = await getDoc(userRef);
  if (userDoc.exists()) {
    return userDoc.data() as User;
  }
  return null;
}
