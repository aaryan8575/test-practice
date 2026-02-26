"use client";

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
    const router = useRouter();
    const [tokenMethod, setTokenMethod] = useState<string>("Unknown");

    useEffect(() => {
        // Quick check to see where the token came from (just for user feedback)
        const hasBiscuit = document.cookie.includes("auth_token=");
        const hasSession = sessionStorage.getItem("auth_token");
        const hasLocal = localStorage.getItem("auth_token");

        if (hasBiscuit) setTokenMethod("Cookies");
        else if (hasSession) setTokenMethod("Session Storage");
        else if (hasLocal) setTokenMethod("Local Storage");

        // This client-side check is ONLY for SessionStorage or LocalStorage since Middleware cannot read them.
        // Middleware ALREADY protected the route for Cookies.
        if (!hasBiscuit && !hasSession && !hasLocal) {
            // Oh no, you're not logged in!
            router.replace('/login');
        }
    }, [router]);

    const handleLogout = () => {
        // Clear all possible storages
        document.cookie = "auth_token=; path=/; max-age=0";
        sessionStorage.removeItem("auth_token");
        localStorage.removeItem("auth_token");
        router.replace('/login');
    }

    return (
        <div className="min-h-screen bg-white">
            <nav className="bg-indigo-600 text-white shadow-lg">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16 items-center">
                        <h1 className="text-xl font-bold">Secure Dashboard</h1>
                        <button
                            onClick={handleLogout}
                            className="bg-indigo-500 hover:bg-indigo-400 px-4 py-2 rounded-md font-medium text-sm transition-colors"
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded-md shadow-sm mb-8">
                    <div className="flex">
                        <div className="shrink-0">
                            <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                            </svg>
                        </div>
                        <div className="ml-3">
                            <h3 className="text-sm font-medium text-green-800">Authentication Successful</h3>
                            <p className="mt-2 text-sm text-green-700">
                                You successfully bypassed the middleware and page guards.
                                <br />
                                Token was stored in: <strong>{tokenMethod}</strong>
                            </p>
                        </div>
                    </div>
                </div>

                <div className="bg-white overflow-hidden shadow rounded-lg border border-gray-200">
                    <div className="px-4 py-5 sm:p-6 text-center">
                        <h2 className="text-2xl font-semibold mb-4 text-gray-800">Welcome to your protected application route!</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto leading-relaxed">
                            If the token was stored in a cookie, the server verified it via Next.js Middleware before rendering this page.
                            If the token was stored in SessionStorage or LocalStorage, the server allowed the request but the client-side `useEffect` hook validated the token's presence.
                        </p>
                    </div>
                </div>
            </main>
        </div>
    );
}
