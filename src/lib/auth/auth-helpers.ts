import {
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    sendSignInLinkToEmail,
    isSignInWithEmailLink,
    signInWithEmailLink,
    User as FirebaseUser
} from 'firebase/auth';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../firebase/config';
import { UserRole, JobSeeker, Employer, Admin } from '@/types';

const actionCodeSettings = {
    url: typeof window !== 'undefined' ? window.location.origin + '/auth/verify' : '',
    handleCodeInApp: true,
};

// Send email verification link (OTP alternative)
export const sendEmailVerification = async (email: string) => {
    try {
        await sendSignInLinkToEmail(auth, email, actionCodeSettings);
        // Save email to localStorage for verification
        if (typeof window !== 'undefined') {
            window.localStorage.setItem('emailForSignIn', email);
        }
        return { success: true };
    } catch (error: any) {
        console.error('Error sending verification email:', error);
        return { success: false, error: error.message };
    }
};

// Verify email link and sign in
export const verifyEmailLink = async (email: string, emailLink: string) => {
    try {
        if (isSignInWithEmailLink(auth, emailLink)) {
            const result = await signInWithEmailLink(auth, email, emailLink);
            // Clear email from storage
            if (typeof window !== 'undefined') {
                window.localStorage.removeItem('emailForSignIn');
            }
            return { success: true, user: result.user };
        }
        return { success: false, error: 'Invalid verification link' };
    } catch (error: any) {
        console.error('Error verifying email:', error);
        return { success: false, error: error.message };
    }
};

// Sign in with email and password (fallback)
export const signInWithEmail = async (email: string, password: string) => {
    try {
        const result = await signInWithEmailAndPassword(auth, email, password);
        return { success: true, user: result.user };
    } catch (error: any) {
        console.error('Error signing in:', error);
        return { success: false, error: error.message };
    }
};

// Create user account
export const createUserAccount = async (email: string, password: string, role: UserRole) => {
    try {
        const result = await createUserWithEmailAndPassword(auth, email, password);

        // Create user document in Firestore
        await setDoc(doc(db, 'users', result.user.uid), {
            email,
            role,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
            isBlocked: false
        });

        return { success: true, user: result.user };
    } catch (error: any) {
        console.error('Error creating account:', error);
        return { success: false, error: error.message };
    }
};

// Create job seeker profile
export const createJobSeekerProfile = async (
    userId: string,
    data: Omit<JobSeeker, 'id' | 'email' | 'role' | 'createdAt' | 'updatedAt'>
) => {
    try {
        await setDoc(doc(db, 'users', userId), {
            ...data,
            role: UserRole.JOB_SEEKER,
            updatedAt: serverTimestamp()
        }, { merge: true });

        return { success: true };
    } catch (error: any) {
        console.error('Error creating job seeker profile:', error);
        return { success: false, error: error.message };
    }
};

// Create employer profile and company
export const createEmployerProfile = async (
    userId: string,
    email: string,
    companyData: {
        name: string;
        description: string;
        location: string;
        website?: string;
        industry?: string;
        size?: string;
        logo?: string;
    }
) => {
    try {
        // Create company document
        const companyRef = doc(db, 'companies', `company_${userId}`);
        await setDoc(companyRef, {
            ...companyData,
            employerId: userId,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()
        });

        // Update user document
        await setDoc(doc(db, 'users', userId), {
            role: UserRole.EMPLOYER,
            companyId: companyRef.id,
            status: 'pending', // Requires admin approval
            updatedAt: serverTimestamp()
        }, { merge: true });

        return { success: true };
    } catch (error: any) {
        console.error('Error creating employer profile:', error);
        return { success: false, error: error.message };
    }
};

// Check if user exists
export const checkUserExists = async (userId: string) => {
    try {
        const userDoc = await getDoc(doc(db, 'users', userId));
        return userDoc.exists();
    } catch (error) {
        console.error('Error checking user:', error);
        return false;
    }
};

// Get user role
export const getUserRole = async (userId: string): Promise<UserRole | null> => {
    try {
        const userDoc = await getDoc(doc(db, 'users', userId));
        if (userDoc.exists()) {
            return userDoc.data().role as UserRole;
        }
        return null;
    } catch (error) {
        console.error('Error getting user role:', error);
        return null;
    }
};
