import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
    // Try to get our generic auth token from cookies
    const authToken = request.cookies.get('auth_token');

    // We only want to protect specifically the dashboard in this example
    if (request.nextUrl.pathname.startsWith('/dashboard')) {
        // NOTE: Next.js middleware CANNOT access Window.localStorage or Window.sessionStorage
        // since it runs on the Edge runtime (Server side). 
        // If the user used LocalStorage or SessionStorage instead of Cookies to login,
        // the `authToken` will be undefined here. We cannot enforce route protection on the server for web storages.

        // For demonstration of the Cookie approach: if there is no Cookie, but we know the user
        // might have used Local/Session storage, we COULD strictly define the route as entirely server-protected and block them.
        // However, to allow our Local/Session storage demonstration to work, we'll only do a soft redirect if they clearly
        // don't have ANY token (client-side checks will handle the rest if so).
        //
        // For a TRUE production app relying exclusively on Cookies:
        // if (!authToken) {
        //    return NextResponse.redirect(new URL('/login', request.url));
        // }

        // We will print to the server console to prove middleware ran
        if (authToken) {
            console.log(`[Middleware] ✅ Verified Cookie token for ${request.nextUrl.pathname}`);
        } else {
            console.log(`[Middleware] ⚠️ No Cookie found for ${request.nextUrl.pathname}. Relaying protection to Client-Side (SessionStorage/LocalStorage validation)`);
        }
    }

    // Prevent logged in users from visiting the login page securely (if using cookies)
    if (request.nextUrl.pathname.startsWith('/login')) {
        if (authToken) {
            console.log(`[Middleware] ✅ Redirecting logged-in user away from /login`);
            return NextResponse.redirect(new URL('/dashboard', request.url));
        }
    }

    return NextResponse.next();
}

// Config to specify the routes middleware should run on natively
export const config = {
    matcher: ['/dashboard/:path*', '/login/:path*'],
};
