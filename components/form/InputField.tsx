import React, { InputHTMLAttributes } from 'react';
import { UseFormRegisterReturn, FieldError } from 'react-hook-form';

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
    label: string;
    error?: FieldError;
    registration?: UseFormRegisterReturn;
    hint?: React.ReactNode;
    rightElement?: React.ReactNode;
}

export const InputField: React.FC<InputFieldProps> = ({
    label,
    error,
    registration,
    hint,
    rightElement,
    className,
    ...rest
}) => {
    return (
        <div className={className}>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                {label}
            </label>
            <div className="relative">
                <input
                    {...registration}
                    {...rest}
                    className={`w-full p-3 bg-white/80 border rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:outline-none transition-all ${error
                            ? "border-red-400 focus:border-red-500"
                            : "border-gray-200 hover:border-blue-400 focus:border-blue-500"
                        }`}
                />
                {rightElement && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center">
                        {rightElement}
                    </div>
                )}
            </div>
            {error && (
                <p className="text-red-500 text-sm mt-1.5 font-medium">{error.message}</p>
            )}
            {hint && (
                <p className="text-xs text-gray-500 mt-2 font-medium">{hint}</p>
            )}
        </div>
    );
};
