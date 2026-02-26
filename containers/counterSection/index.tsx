"use client"

import CounterButton from '@/components/counterButton'
import React, { useState, useCallback, useMemo } from 'react'

type Props = {}

const CounterSection = (props: Props) => {
    // State for the counter
    const [count, setCount] = useState(0)
    // Secondary state to test independent re-renders
    const [text, setText] = useState('')

    // useCallback: Memoizes the increment function so its reference is stable across renders.
    // If we didn't use useCallback, a new function would be created on EVERY render.
    const handleIncrement = useCallback(() => {
        setCount((prev) => prev + 1)
    }, [])

    // useCallback: Memoizes the decrement function
    const handleDecrement = useCallback(() => {
        setCount((prev) => prev - 1)
    }, [])

    // useMemo: Caches the result of an expensive calculation.
    // It only re-runs when the 'count' dependency changes. It will NOT re-run when 'text' changes.
    const expensiveCalculation = useMemo(() => {
        console.log("Running expensive computation based on count...")
        let result = 0
        // Simulate a heavy calculation
        for (let i = 0; i < 5000000; i++) {
            result += 1
        }
        return `Count is ${count % 2 === 0 ? 'Even' : 'Odd'}`
    }, [count])

    return (
        <div className="p-8 border rounded-xl shadow-lg bg-gray-50 flex flex-col gap-8">
            <div className="text-center">
                <h2 className="text-xl font-bold text-gray-800 mb-2">Counter State</h2>
                <div className="text-6xl font-black text-blue-600">{count}</div>
            </div>

            <div className="flex justify-center gap-4">
                {/* 
                    Because CounterButton is wrapped in React.memo and handleDecrement/handleIncrement 
                    are wrapped in useCallback, these buttons will NOT re-render when 'text' changes. 
                */}
                <CounterButton label="- Decrement" onClick={handleDecrement} />
                <CounterButton label="+ Increment" onClick={handleIncrement} />
            </div>

            <div className="p-4 bg-white border border-blue-100 rounded-lg shadow-sm">
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">
                    useMemo Result
                </h3>
                <p className="text-lg font-medium text-gray-800">{expensiveCalculation}</p>
            </div>

            <div className="pt-6 border-t border-gray-200">
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">
                    Test Indepedent State (Re-render Test)
                </h3>
                <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Type here to test component re-renders..."
                />
                <p className="text-xs text-gray-500 mt-2">
                    Notice: Typing in this field updates the parent <code>CounterSection</code> state,
                    but check the console—the <code>CounterButton</code> components do <b>not</b> re-render,
                    and the expensive calculation does <b>not</b> re-run!
                </p>
            </div>
        </div>
    )
}

export default CounterSection