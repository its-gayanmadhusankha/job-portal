import {
    collection,
    doc,
    getDoc,
    getDocs,
    addDoc,
    updateDoc,
    deleteDoc,
    query,
    where,
    orderBy,
    limit,
    startAfter,
    serverTimestamp,
    Timestamp
} from 'firebase/firestore';
import { db } from '../firebase/config';
import { Job, JobFilters, PaginatedResponse, JobStatus } from '@/types';

const JOBS_COLLECTION = 'jobs';

// Create a new job
export const createJob = async (jobData: Omit<Job, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
        const docRef = await addDoc(collection(db, JOBS_COLLECTION), {
            ...jobData,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
            viewCount: 0,
            applicationCount: 0
        });
        return { success: true, id: docRef.id };
    } catch (error: any) {
        console.error('Error creating job:', error);
        return { success: false, error: error.message };
    }
};

// Get job by ID
export const getJobById = async (jobId: string): Promise<Job | null> => {
    try {
        const jobDoc = await getDoc(doc(db, JOBS_COLLECTION, jobId));
        if (jobDoc.exists()) {
            const data = jobDoc.data();
            return {
                id: jobDoc.id,
                ...data,
                createdAt: data.createdAt?.toDate(),
                updatedAt: data.updatedAt?.toDate(),
                closedAt: data.closedAt?.toDate(),
                approvedAt: data.approvedAt?.toDate(),
                rejectedAt: data.rejectedAt?.toDate()
            } as Job;
        }
        return null;
    } catch (error) {
        console.error('Error getting job:', error);
        return null;
    }
};

// Get jobs with filters
export const getJobs = async (
    filters?: JobFilters,
    page: number = 1,
    pageLimit: number = 10
): Promise<PaginatedResponse<Job>> => {
    try {
        let q = query(collection(db, JOBS_COLLECTION));

        // Apply filters
        if (filters?.category) {
            q = query(q, where('category', '==', filters.category));
        }
        if (filters?.location) {
            q = query(q, where('location', '==', filters.location));
        }
        if (filters?.jobType) {
            q = query(q, where('jobType', '==', filters.jobType));
        }
        if (filters?.isRemote !== undefined) {
            q = query(q, where('isRemote', '==', filters.isRemote));
        }
        if (filters?.experienceLevel) {
            q = query(q, where('experienceLevel', '==', filters.experienceLevel));
        }

        // Only show approved jobs for public
        q = query(q, where('status', '==', JobStatus.APPROVED));

        // Order by creation date
        q = query(q, orderBy('createdAt', 'desc'));

        // Apply pagination
        q = query(q, limit(pageLimit));

        const snapshot = await getDocs(q);
        const jobs: Job[] = snapshot.docs.map(doc => {
            const data = doc.data();
            return {
                id: doc.id,
                ...data,
                createdAt: data.createdAt?.toDate(),
                updatedAt: data.updatedAt?.toDate(),
                closedAt: data.closedAt?.toDate(),
                approvedAt: data.approvedAt?.toDate(),
                rejectedAt: data.rejectedAt?.toDate()
            } as Job;
        });

        return {
            data: jobs,
            total: jobs.length,
            page,
            limit: pageLimit,
            hasMore: jobs.length === pageLimit
        };
    } catch (error) {
        console.error('Error getting jobs:', error);
        return {
            data: [],
            total: 0,
            page,
            limit: pageLimit,
            hasMore: false
        };
    }
};

// Update job
export const updateJob = async (jobId: string, updates: Partial<Job>) => {
    try {
        await updateDoc(doc(db, JOBS_COLLECTION, jobId), {
            ...updates,
            updatedAt: serverTimestamp()
        });
        return { success: true };
    } catch (error: any) {
        console.error('Error updating job:', error);
        return { success: false, error: error.message };
    }
};

// Delete job
export const deleteJob = async (jobId: string) => {
    try {
        await deleteDoc(doc(db, JOBS_COLLECTION, jobId));
        return { success: true };
    } catch (error: any) {
        console.error('Error deleting job:', error);
        return { success: false, error: error.message };
    }
};

// Increment view count
export const incrementJobViews = async (jobId: string) => {
    try {
        const jobRef = doc(db, JOBS_COLLECTION, jobId);
        const jobDoc = await getDoc(jobRef);
        if (jobDoc.exists()) {
            const currentViews = jobDoc.data().viewCount || 0;
            await updateDoc(jobRef, {
                viewCount: currentViews + 1
            });
        }
    } catch (error) {
        console.error('Error incrementing views:', error);
    }
};
