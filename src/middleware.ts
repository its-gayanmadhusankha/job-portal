import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Public routes that don't require authentication
const publicRoutes = ['/', '/login', '/register', '/jobs', '/companies', '/auth/verify'];

// Role-based route protection
const roleRoutes = {
    job_seeker: ['/dashboard/job-seeker', '/dashboard/job-seeker/'],
    employer: ['/dashboard/employer', '/dashboard/employer/'],
    admin: ['/admin', '/admin/']
};

export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // Allow public routes
    if (publicRoutes.some(route => pathname === route || pathname.startsWith('/jobs/') || pathname.startsWith('/companies/'))) {
        return NextResponse.next();
    }

    // Check for auth token (simplified - in production, verify the token)
    const hasAuth = request.cookies.has('auth-token');

    // Redirect to login if not authenticated
    if (!hasAuth && !publicRoutes.includes(pathname)) {
        return NextResponse.redirect(new URL('/login', request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        '/((?!api|_next/static|_next/image|favicon.ico).*)',
    ],
};
