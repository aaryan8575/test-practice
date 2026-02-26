"use client"

import Image from 'next/image';
import React, { useEffect, useState, ReactNode } from 'react'
import { createPortal } from 'react-dom'

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    children: ReactNode;
    title?: string;
}

const Modal = ({ isOpen, onClose, children, title }: ModalProps) => {
    // We need a state to track if the component has mounted on the client.
    // React Portals cannot be rendered on the server (SSR), because `document` doesn't exist there.
    const [mounted, setMounted] = useState(false)

    // Wait until after client-side hydration to show
    useEffect(() => {
        setMounted(true)
    }, [])

    // Handle Escape key press
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && isOpen) {
                onClose()
            }
        }

        // Add event listener when the modal is open
        if (isOpen) {
            window.addEventListener('keydown', handleKeyDown)
            // Prevent scrolling on the body when modal is open
            document.body.style.overflow = 'hidden'
        } else {
            // Restore scrolling when modal is closed
            document.body.style.overflow = 'unset'
        }

        // Cleanup: Removing the event listener is crucial to prevent memory leaks!
        return () => {
            window.removeEventListener('keydown', handleKeyDown)
            document.body.style.overflow = 'unset'
        }
    }, [isOpen, onClose])


    if (!mounted) return null

    // If it's not open, we still return null, but only after the portal mounting checks
    if (!isOpen) return null

    // We use createPortal to render the modal *outside* the normal DOM hierarchy,
    // attaching it directly to the body. This prevents parent elements with `overflow: hidden`
    // or `z-index` from accidentally clipping or hiding the modal.
    return createPortal(
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-0">
            {/* The Backdrop/Overlay (Clicking this closes the modal) */}
            <div
                className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ease-in-out"
                onClick={onClose}
                aria-hidden="true"
            />

            {/* The Modal Content container */}
            <div
                className="relative bg-white rounded-xl shadow-2xl w-full max-w-lg transform transition-all duration-300 ease-out scale-100 opacity-100 translate-y-0 z-10"
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-title"
                // We use stopPropagation so clicks INSIDE the white box don't bubble up to the backdrop and close the modal
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header (Optional) */}
                <div className="flex items-center justify-between p-5 border-b border-gray-100">
                    <h3 id="modal-title" className="text-xl font-semibold text-gray-900">
                        {title || "Modal Dialog"}
                    </h3>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 bg-gray-50 hover:bg-gray-100 rounded-full p-2 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
                        aria-label="Close modal"
                    >
                        <Image
                            src="/cancel.svg"
                            alt="Close modal"
                            width={24}
                            height={24}
                        />

                        {/* <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg> */}
                    </button>
                </div>

                {/* Body Content */}
                <div className="p-6">
                    {children}
                </div>
            </div>
        </div>,
        document.body
    )
}

export default Modal
