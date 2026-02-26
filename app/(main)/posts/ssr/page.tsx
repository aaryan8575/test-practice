import React from 'react'
import Link from 'next/link'

interface Post {
    id: number;
    title: string;
    body: string;
}

interface PageProps {
    searchParams: Promise<{ page?: string }>
}

// In Next.js App Router, Server Components function as the equivalent of `getServerSideProps`.
// Because we process `searchParams`, Next.js automatically dynamically renders this page on EVERY request!
export default async function SSRPosts({ searchParams }: PageProps) {
    const params = await searchParams;
    const page = params.page ? parseInt(params.page, 10) : 1;
    const limit = 10;

    let posts: Post[] = [];
    let error: string | null = null;

    try {
        // We can also enforce no-caching to guarantee fresh SSR on every hit:
        const res = await fetch(`https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=${limit}`, {
            cache: 'no-store'
        });

        if (!res.ok) throw new Error('Failed to fetch posts');
        posts = await res.json();
    } catch (err: any) {
        error = err.message;
    }

    // Loading state is handled by Next.js Server Side, so the user sees the page ONLY after data is loaded.
    // There is no UI "spinner" required in the component itself (you would use loading.tsx instead).

    return (
        <div className="p-8 max-w-4xl mx-auto min-h-screen">
            <div className="mb-8">
                <h1 className="text-3xl font-bold mb-2">Server-Side Rendering (SSR)</h1>
                <p className="text-gray-600 bg-blue-100 p-3 rounded-md mb-2">
                    This page fetches data on the <b>Server</b> per request (similar to <code>getServerSideProps</code>).
                </p>
                <p className="text-gray-600 bg-blue-100 p-3 rounded-md">
                    Notice how pagination uses URL Query Parameters (<code>?page=X</code>). If you disable JS, this page still works perfectly!
                </p>
            </div>

            {error ? (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                    {error}
                </div>
            ) : (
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
                {page > 1 ? (
                    <Link
                        href={`?page=${page - 1}`}
                        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                    >
                        Previous Page
                    </Link>
                ) : (
                    <span className="px-4 py-2 bg-gray-300 text-gray-500 rounded cursor-not-allowed">
                        Previous Page
                    </span>
                )}

                <span className="font-medium text-gray-700">Page {page}</span>

                {posts.length === limit ? (
                    <Link
                        href={`?page=${page + 1}`}
                        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                    >
                        Next Page
                    </Link>
                ) : (
                    <span className="px-4 py-2 bg-gray-300 text-gray-500 rounded cursor-not-allowed">
                        Next Page
                    </span>
                )}
            </div>
        </div>
    )
}
