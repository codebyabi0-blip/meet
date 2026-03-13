import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';

// 1. Define which routes are protected
const isProtectedRoute = createRouteMatcher([
  '/',
  '/upcoming',
  "/previous",
  "/recordings",
  "/personal-room",
  '/meetings(.*)'
  // '/dashboard(.*)', '/forum(.*)'
]);

export default clerkMiddleware(async (auth, req) => {
  // 2. Check if the current request matches a protected route
  if (isProtectedRoute(req)) {
    // 3. Force authentication; unauthenticated users are redirected to sign-in
    await auth.protect();
  }
});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
};
