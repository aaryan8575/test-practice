import React from 'react'
import Link from 'next/link'

interface Post {
    id: number;
    title: string;
    body: string;
}

// 1. In App Router, `generateStaticParams` is the exact equivalent of `getStaticPaths`.
// We tell Next.js to pre-build Pages 1, 2, and 3 at BUILD TIME.
export async function generateStaticParams() {
    // Pre-generate pages 1 to 3
    return [{ page: '1' }, { page: '2' }, { page: '3' }]
}

// 2. The Server Component itself acts like `getStaticProps` when data is cached.
export default async function SSGPosts({ params }: { params: Promise<{ page: string }> }) {
    const resolvedParams = await params;
    const page = parseInt(resolvedParams.page, 10);
    const limit = 10;

    let posts: Post[] = [];
    let error: string | null = null;

    try {
        // cache: 'force-cache' guarantees we statically generate the result at build time.
        const res = await fetch(`https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=${limit}`, {
            cache: 'force-cache'
        });

        if (!res.ok) throw new Error('Failed to fetch posts');
        posts = await res.json();
    } catch (err: any) {
        error = err.message;
    }

    return (
        <div className="p-8 max-w-4xl mx-auto min-h-screen">
            <div className="mb-8">
                <h1 className="text-3xl font-bold mb-2 text-green-700">Static Site Generation (SSG)</h1>
                <p className="text-gray-600 bg-green-100 p-3 rounded-md mb-2">
                    This page fetches data at <b>Build Time</b> (similar to <code>getStaticProps</code> and <code>getStaticPaths</code>).
                </p>
                <p className="text-gray-600 bg-green-100 p-3 rounded-md">
                    We pre-generated pages 1, 2, and 3. The HTML is already baked in and loads instantly without hitting the server!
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
                            <h2 className="font-semibold text-lg capitalize mb-2 text-green-800">{post.id}. {post.title}</h2>
                            <p className="text-gray-600">{post.body}</p>
                        </div>
                    ))}
                </div>
            )}

            <div className="flex justify-between items-center mt-8 pt-4 border-t">
                {page > 1 ? (
                    <Link
                        href={`/posts/ssg/${page - 1}`}
                        className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                    >
                        Previous Page
                    </Link>
                ) : (
                    <span className="px-4 py-2 bg-gray-300 text-gray-500 rounded cursor-not-allowed">
                        Previous Page
                    </span>
                )}

                <span className="font-medium text-gray-700">Page {page}</span>

                <Link
                    href={`/posts/ssg/${page + 1}`}
                    className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                >
                    Next Page
                </Link>
            </div>
        </div>
    )
}
