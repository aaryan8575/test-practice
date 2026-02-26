import CounterSection from '@/containers/counterSection'
import React from 'react'

const CounterPage = () => {
  return (
    <div className="min-h-screen bg-white text-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 mb-4">React Optimizations</h1>
          <p className="text-lg text-gray-600">
            Showcasing <code className="bg-gray-100 px-2 py-1 rounded text-red-500 text-sm">React.memo</code>,
            <code className="bg-gray-100 px-2 py-1 rounded text-red-500 text-sm mx-1">useCallback</code>,
            and <code className="bg-gray-100 px-2 py-1 rounded text-red-500 text-sm">useMemo</code>
          </p>
        </div>

        <div className="max-w-lg mx-auto">
          <CounterSection />
        </div>
      </div>
    </div>
  )
}

export default CounterPage