import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';
import { NextResponse } from "next/server";

const isProtectedRoute = createRouteMatcher([
  'admin/add-job',
  'admin/jobs',
  'admin/stats',
  'admin/profile',
  'admin/register'
]);

// const isProtectedRoute = createRouteMatcher([
//   '/'
  
// ]);

export default clerkMiddleware(async (auth, req) => {
  if (isProtectedRoute(req)) await auth.protect();
});

export const config = {
  matcher: ["/((?!.*\\..*|_next).*)"],
};