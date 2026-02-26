import React, { memo } from 'react'

type Props = {
    label: string;
    onClick: () => void;
}

// Reusable counter button. Can be used for both increment and decrement.
// Wrapped in memo to prevent unnecessary re-renders when parent state changes but props remain the same.
const CounterButton = memo(({ label, onClick }: Props) => {
    // Log to verify it doesn't re-render unnecessarily
    console.log(`CounterButton rendered: ${label}`)

    return (
        <button
            onClick={onClick}
            className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 active:bg-blue-700 transition-colors font-medium shadow-sm"
        >
            {label}
        </button>
    )
})

CounterButton.displayName = 'CounterButton'

export default CounterButton