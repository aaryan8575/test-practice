"use client"

import React, { useState } from 'react'
import Modal from '@/components/modal'

const ModalTestPage = () => {
    const [isModalOpen, setIsModalOpen] = useState(false)

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                <div className="text-center mb-10">
                    <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 mb-4">React Portals & Modals</h1>
                    <p className="text-lg text-gray-600">
                        A robust, reusable modal component demonstrating optimal escape hatch listeners, outside-click handling, and <code>createPortal</code>.
                    </p>
                </div>

                <div className="flex justify-center mt-12">
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 active:translate-y-0"
                    >
                        Open The Modal
                    </button>
                </div>

                <Modal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    title="Terms of Service Confirmation"
                >
                    <div className="space-y-4 text-gray-600">
                        <p>
                            This modal is rendered at the root of the document using <strong>React Portals</strong>.
                            This completely bypasses any tricky <code>z-index</code> or <code>overflow: hidden</code>
                            issues that parent containers might have.
                        </p>
                        <p>
                            Try the following tests:
                        </p>
                        <ul className="list-disc pl-5 space-y-2 mt-2">
                            <li>Press the <strong>ESC</strong> key. The event listener will catch it and close this modal cleanly.</li>
                            <li>Click on the <strong>dark overlay</strong> outside this white box. This triggers the outside-click handler.</li>
                            <li>Try scrolling the background page. You'll notice it's locked while the modal is open!</li>
                        </ul>

                        <div className="mt-8 flex justify-end gap-3 pt-4 border-t border-gray-100">
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors font-medium"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={() => {
                                    alert("Action confirmed!")
                                    setIsModalOpen(false)
                                }}
                                className="px-5 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-medium shadow-sm hover:shadow"
                            >
                                Confirm Action
                            </button>
                        </div>
                    </div>
                </Modal>
            </div>
        </div>
    )
}

export default ModalTestPage
