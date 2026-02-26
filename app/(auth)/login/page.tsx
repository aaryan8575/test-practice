"use client";

import React, { useState } from 'react';
import { useForm, FieldValues } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { ControlledInput } from '@/components/form/ControlledInput';

export default function LoginPage() {
    const router = useRouter();
    const { control, handleSubmit, formState: { isSubmitting, isValid } } = useForm({
        mode: "onChange",
        defaultValues: { email: "", password: "" }
    });

    const [errorMsg, setErrorMsg] = useState("");

    const handleLogin = async (data: FieldValues, storageMethod: 'cookie' | 'session' | 'local') => {
        setErrorMsg("");
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 800));

            if (data.email !== "admin@example.com" || data.password !== "password123") {
                throw new Error("Invalid credentials. Try admin@example.com / password123");
            }

            const fakeToken = `token_${Math.random().toString(36).substring(7)}`;

            if (storageMethod === 'session') {
                // Approach 1: Session Storage (Dies when tab closes, vulnerable to XSS)
                sessionStorage.setItem("auth_token", fakeToken);
            } else if (storageMethod === 'local') {
                // Approach 2: Local Storage (Persists until cleared, vulnerable to XSS)
                localStorage.setItem("auth_token", fakeToken);
            } else {
                // Approach 3: Cookies (Can be HttpOnly for max security, persists across sessions optionally)
                // Here we set it via JS for demonstration, but IDEALLY this is set via a Set-Cookie header by your backend API response.
                document.cookie = `auth_token=${fakeToken}; path=/; max-age=3600; SameSite=Lax`;
            }

            router.push('/dashboard');

        } catch (err: any) {
            setErrorMsg(err.message);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">Sign in to your account</h2>
                <p className="mt-2 text-center text-sm text-gray-600">
                    Use admin@example.com / password123
                </p>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10 border border-gray-100">
                    {errorMsg && (
                        <div className="mb-4 bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md text-sm">
                            {errorMsg}
                        </div>
                    )}

                    <form className="space-y-6">
                        <ControlledInput
                            name="email"
                            control={control}
                            label="Email address"
                            type="email"
                            placeholder="admin@example.com"
                            rules={{
                                required: "Email is required",
                                pattern: {
                                    value: /^\S+@\S+$/i,
                                    message: "Invalid email format"
                                }
                            }}
                        />

                        <ControlledInput
                            name="password"
                            control={control}
                            label="Password"
                            type="password"
                            placeholder="••••••••"
                            rules={{
                                required: "Password is required",
                                minLength: {
                                    value: 6,
                                    message: "Password must be at least 6 characters"
                                }
                            }}
                        />

                        <div className="pt-4 border-t border-gray-200 mt-6 grid gap-3">
                            <span className="text-xs text-gray-500 font-medium tracking-wider uppercase text-center mb-2">How to store token?</span>

                            <button
                                type="button"
                                onClick={handleSubmit((data) => handleLogin(data, 'cookie'))}
                                disabled={!isValid || isSubmitting}
                                className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
                            >
                                {isSubmitting ? "Logging in..." : "Login (Save to Cookies - Recommended)"}
                            </button>

                            <button
                                type="button"
                                onClick={handleSubmit((data) => handleLogin(data, 'session'))}
                                disabled={!isValid || isSubmitting}
                                className="w-full flex justify-center py-2.5 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
                            >
                                {isSubmitting ? "Logging in..." : "Login (Save to sessionStorage)"}
                            </button>

                            <button
                                type="button"
                                onClick={handleSubmit((data) => handleLogin(data, 'local'))}
                                disabled={!isValid || isSubmitting}
                                className="w-full flex justify-center py-2.5 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
                            >
                                {isSubmitting ? "Logging in..." : "Login (Save to localStorage)"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
