import React from "react";
import { IndividualForm } from "@/components/form/IndividualForm";
import { DynamicForm } from "@/components/form/DynamicForm";

export default function FormPage() {
    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl">
                        React Hook Form Validation
                    </h1>
                    <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
                        Demonstrating two approaches: individual field implementation vs. dynamic array-based form rendering. Both include debounced simulated API validation.
                    </p>
                </div>

                <div className="flex flex-col lg:flex-row gap-12 justify-center items-start">
                    <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
                        <IndividualForm />
                    </div>

                    <div className="w-full lg:w-1/2 flex justify-center lg:justify-start">
                        <DynamicForm />
                    </div>
                </div>
            </div>
        </div>
    );
}
