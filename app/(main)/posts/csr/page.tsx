"use client"

import React, { useState, useEffect } from 'react'
import Link from 'next/link'

interface Post {
    id: number;
    title: string;
    body: string;
}

export default function CSRPosts() {
    const [posts, setPosts] = useState<Post[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    // Pagination state handled purely on the client side
    const [page, setPage] = useState(1)
    const limit = 10;

    // useEffect is the core of Client-Side Rendering data fetching
    useEffect(() => {
        let isMounted = true; // Cleanup to prevent race conditions

        const fetchPosts = async () => {
            setLoading(true)
            setError(null)
            try {
                const res = await fetch(`https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=${limit}`)
                if (!res.ok) throw new Error('Failed to fetch posts')

                const data = await res.json()
                if (isMounted) {
                    setPosts(data)
                }
            } catch (err: any) {
                if (isMounted) {
                    setError(err.message)
                }
            } finally {
                if (isMounted) {
                    setLoading(false)
                }
            }
        }

        fetchPosts()

        return () => {
            isMounted = false;
        }
    }, [page]) // Re-fetch whenever the page changes

    return (
        <div className="p-8 max-w-4xl mx-auto min-h-screen">
            <div className="mb-8">
                <h1 className="text-3xl font-bold mb-2">Client-Side Rendering (CSR)</h1>
                <p className="text-gray-600 bg-yellow-100 p-3 rounded-md">
                    This page fetches data from the browser using <code>useEffect</code>.
                    If you disable JavaScript, this page will be empty!
                </p>
            </div>

            {loading && (
                <div className="flex justify-center items-center h-40">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white-600"></div>
                </div>
            )}

            {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                    {error}
                </div>
            )}

            {!loading && !error && (
                <div className="grid gap-4 mb-8">
                    {posts.map(post => (
                        <div key={post.id} className="p-4 border rounded shadow-sm bg-white">
                            <h2 className="font-semibold text-lg capitalize mb-2">{post.id}. {post.title}</h2>
                            <p className="text-gray-600">{post.body}</p>
                        </div>
                    ))}
                </div>
            )}

            <div className="flex justify-between items-center mt-8 pt-4 border-t">
                <button
                    disabled={page === 1 || loading}
                    onClick={() => setPage(p => p - 1)}
                    className="px-4 py-2 bg-blue-600 text-white rounded disabled:bg-gray-300 disabled:cursor-not-allowed"
                >
                    Previous Page
                </button>
                <span className="font-medium text-gray-700">Page {page}</span>
                <button
                    disabled={posts.length < limit || loading}
                    onClick={() => setPage(p => p + 1)}
                    className="px-4 py-2 bg-blue-600 text-white rounded disabled:bg-gray-300 disabled:cursor-not-allowed"
                >
                    Next Page
                </button>
            </div>
        </div>
    )
}
