// User roles
export enum UserRole {
  JOB_SEEKER = 'job_seeker',
  EMPLOYER = 'employer',
  ADMIN = 'admin'
}

// Job categories
export enum JobCategory {
  IT = 'IT',
  ACCOUNTING = 'Accounting',
  MARKETING = 'Marketing',
  HEALTHCARE = 'Healthcare',
  EDUCATION = 'Education',
  DESIGN = 'Design',
  DATA = 'Data',
  BUSINESS = 'Business'
}

// Job types
export enum JobType {
  FULL_TIME = 'full-time',
  PART_TIME = 'part-time',
  INTERNSHIP = 'internship',
  CONTRACT = 'contract',
  REMOTE = 'remote'
}

// Experience levels
export enum ExperienceLevel {
  ENTRY = 'entry',
  JUNIOR = 'junior',
  MID = 'mid',
  SENIOR = 'senior',
  LEAD = 'lead'
}

// Job status
export enum JobStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  CLOSED = 'closed'
}

// Application status
export enum ApplicationStatus {
  PENDING = 'pending',
  SHORTLISTED = 'shortlisted',
  REJECTED = 'rejected',
  WITHDRAWN = 'withdrawn'
}

// Employer status
export enum EmployerStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  BLOCKED = 'blocked'
}

// Base User interface
export interface User {
  id: string;
  email: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
  isBlocked?: boolean;
}

// Job Seeker profile
export interface JobSeeker extends User {
  role: UserRole.JOB_SEEKER;
  name: string;
  phone?: string;
  skills: string[];
  education: Education[];
  experience: Experience[];
  cvUrl?: string;
  cvFileName?: string;
  location?: string;
}

export interface Education {
  institution: string;
  degree: string;
  field: string;
  startYear: number;
  endYear?: number;
  current?: boolean;
}

export interface Experience {
  company: string;
  position: string;
  description?: string;
  startDate: Date;
  endDate?: Date;
  current?: boolean;
}

// Employer profile
export interface Employer extends User {
  role: UserRole.EMPLOYER;
  companyId: string;
  status: EmployerStatus;
  approvedAt?: Date;
  rejectedAt?: Date;
}

// Company
export interface Company {
  id: string;
  name: string;
  description: string;
  logo?: string;
  website?: string;
  location: string;
  industry?: string;
  size?: string;
  employerId: string;
  createdAt: Date;
  updatedAt: Date;
}

// Job
export interface Job {
  id: string;
  title: string;
  description: string;
  category: JobCategory;
  location: string;
  isRemote: boolean;
  jobType: JobType;
  salaryRange?: {
    min: number;
    max: number;
    currency: string;
  };
  experienceLevel: ExperienceLevel;
  requirements?: string[];
  responsibilities?: string[];
  benefits?: string[];
  companyId: string;
  employerId: string;
  status: JobStatus;
  createdAt: Date;
  updatedAt: Date;
  closedAt?: Date;
  approvedAt?: Date;
  rejectedAt?: Date;
  viewCount?: number;
  applicationCount?: number;
}

// Application
export interface Application {
  id: string;
  jobId: string;
  jobSeekerId: string;
  employerId: string;
  companyId: string;
  status: ApplicationStatus;
  coverLetter?: string;
  cvUrl: string;
  cvFileName: string;
  appliedAt: Date;
  updatedAt: Date;
  shortlistedAt?: Date;
  rejectedAt?: Date;
}

// Saved Job
export interface SavedJob {
  id: string;
  jobId: string;
  jobSeekerId: string;
  savedAt: Date;
}

// Admin
export interface Admin extends User {
  role: UserRole.ADMIN;
  name: string;
}

// Form types
export interface LoginFormData {
  email: string;
  otp?: string;
}

export interface RegisterFormData {
  email: string;
  role: UserRole;
}

export interface JobSeekerOnboardingData {
  name: string;
  phone?: string;
  location?: string;
  skills: string[];
  education: Education[];
  experience: Experience[];
  cv?: File;
}

export interface EmployerOnboardingData {
  companyName: string;
  companyDescription: string;
  companyLocation: string;
  companyWebsite?: string;
  industry?: string;
  companySize?: string;
  logo?: File;
}

export interface PostJobFormData {
  title: string;
  description: string;
  category: JobCategory;
  location: string;
  isRemote: boolean;
  jobType: JobType;
  salaryMin?: number;
  salaryMax?: number;
  experienceLevel: ExperienceLevel;
  requirements?: string[];
  responsibilities?: string[];
  benefits?: string[];
}

export interface ApplyJobFormData {
  coverLetter?: string;
  cv?: File;
}

// Filter types
export interface JobFilters {
  search?: string;
  category?: JobCategory;
  location?: string;
  jobType?: JobType;
  experienceLevel?: ExperienceLevel;
  isRemote?: boolean;
  salaryMin?: number;
  salaryMax?: number;
}

// Pagination
export interface PaginationParams {
  page: number;
  limit: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}
