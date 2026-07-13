import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  updateProfile, 
  onAuthStateChanged 
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';

export interface User {
  uid: string;
  name: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  showAuthModal: boolean;
  authModalTab: 'login' | 'signup';
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  openLoginModal: () => void;
  openSignupModal: () => void;
  closeAuthModal: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('zomato_clone_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authModalTab, setAuthModalTab] = useState<'login' | 'signup'>('login');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const u: User = {
          uid: firebaseUser.uid,
          name: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'User',
          email: firebaseUser.email || '',
        };
        setUser(u);
        localStorage.setItem('zomato_clone_user', JSON.stringify(u));
        
        try {
          const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
          if (userDoc.exists()) {
            const data = userDoc.data();
            const updatedUser: User = {
              uid: firebaseUser.uid,
              name: data.name || u.name,
              email: firebaseUser.email || '',
            };
            setUser(updatedUser);
            localStorage.setItem('zomato_clone_user', JSON.stringify(updatedUser));
          }
        } catch (e) {
          console.error("Error fetching Firestore user profile:", e);
        }
      } else {
        setUser(null);
        localStorage.removeItem('zomato_clone_user');
      }
    });

    return () => unsubscribe();
  }, []);

  const login = async (email: string, password: string) => {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const firebaseUser = userCredential.user;
    
    // Set immediate local state
    const u: User = {
      uid: firebaseUser.uid,
      name: firebaseUser.displayName || email.split('@')[0],
      email: firebaseUser.email || '',
    };
    setUser(u);
    localStorage.setItem('zomato_clone_user', JSON.stringify(u));
    setShowAuthModal(false);
  };

  const signup = async (name: string, email: string, password: string) => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const firebaseUser = userCredential.user;
    
    // Update auth profile
    await updateProfile(firebaseUser, { displayName: name });
    
    // Save to firestore asynchronously without blocking the signup flow
    setDoc(doc(db, 'users', firebaseUser.uid), {
      uid: firebaseUser.uid,
      name: name,
      email: email,
      createdAt: new Date().toISOString()
    }).catch((e) => {
      console.error("Error creating user doc in Firestore:", e);
    });
    
    const u: User = {
      uid: firebaseUser.uid,
      name: name,
      email: email,
    };
    setUser(u);
    localStorage.setItem('zomato_clone_user', JSON.stringify(u));
    setShowAuthModal(false);
  };

  const logout = async () => {
    await signOut(auth);
    setUser(null);
    localStorage.removeItem('zomato_clone_user');
  };

  const openLoginModal = () => {
    setAuthModalTab('login');
    setShowAuthModal(true);
  };

  const openSignupModal = () => {
    setAuthModalTab('signup');
    setShowAuthModal(true);
  };

  const closeAuthModal = () => {
    setShowAuthModal(false);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        showAuthModal,
        authModalTab,
        login,
        signup,
        logout,
        openLoginModal,
        openSignupModal,
        closeAuthModal,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
