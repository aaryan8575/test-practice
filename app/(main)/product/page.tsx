import { listProducts } from '@/lib/data/products'
import Image from 'next/image';
import Link from 'next/link'

interface PageProps {
  searchParams: Promise<{ limit?: string; offset?: string }>
}

const page = async ({ searchParams }: PageProps) => {
  // Next.js 15+ searchParams is a Promise
  const params = await searchParams

  const limit = params.limit ? parseInt(params.limit, 10) : 10
  const offset = params.offset ? parseInt(params.offset, 10) : 0

  const products = await listProducts(limit, offset)

  const nextOffset = offset + limit
  const prevOffset = Math.max(0, offset - limit)

  // Check if there are more products to fetch based on totalProducts
  const totalProducts = products?.totalProducts || 0
  const hasNextPage = totalProducts > nextOffset
  const hasPrevPage = offset > 0

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Products</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {products?.data?.map((product: any) => (
          <div key={product._id} className="border rounded-lg p-4 shadow-sm bg-white border-gray-100 flex flex-col h-full hover:shadow-md">
            <div className="relative w-full aspect-square">
              <Image src={product.image} alt={product.title} fill className="object-cover mb-4 rounded-md" />
            </div>
            <h2 className="font-semibold text-black/70 text-lg line-clamp-2 mb-2">{product.title}</h2>
            <div className="flex items-center mb-2 gap-1">
              <span className="text-gray-500 line-through">${product.oldPrice}</span>
              <p className="text-gray-900 font-medium">${product.price}</p>
            </div>
            <p className="text-sm text-gray-500 line-clamp-3 flex-grow">{product.description}</p>
          </div>
        ))}
      </div>

      <div className="flex justify-between items-center mt-8">
        {hasPrevPage ? (
          <Link
            href={`?limit=${limit}&offset=${prevOffset}`}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors"
            prefetch={true}
          >
            Previous
          </Link>
        ) : (
          <span className="px-4 py-2 bg-gray-200 text-gray-500 rounded-md cursor-not-allowed">
            Previous
          </span>
        )}

        <span className="text-sm font-medium text-gray-600">
          Showing {totalProducts > 0 ? offset + 1 : 0}-{Math.min(offset + limit, totalProducts)} of {totalProducts}
        </span>

        {hasNextPage ? (
          <Link
            href={`?limit=${limit}&offset=${nextOffset}`}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors"
            prefetch={true}
          >
            Next
          </Link>
        ) : (
          <span className="px-4 py-2 bg-gray-200 text-gray-500 rounded-md cursor-not-allowed">
            Next
          </span>
        )}
      </div>
    </div>
  )
}

export default page