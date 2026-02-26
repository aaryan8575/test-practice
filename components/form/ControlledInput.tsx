import React, { InputHTMLAttributes } from 'react';
import { Controller, Control, FieldValues, Path, RegisterOptions, FieldError } from 'react-hook-form';

interface ControlledInputProps<T extends FieldValues> extends InputHTMLAttributes<HTMLInputElement> {
    name: Path<T>;
    control: Control<T>;
    label: string;
    rules?: Omit<RegisterOptions<T, Path<T>>, "valueAsNumber" | "valueAsDate" | "setValueAs" | "disabled">;
    hint?: React.ReactNode;
}

export const ControlledInput = <T extends FieldValues>({
    name,
    control,
    label,
    rules,
    hint,
    className,
    ...rest
}: ControlledInputProps<T>) => {
    return (
        <div className={className}>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5" htmlFor={name}>
                {label}
            </label>
            <Controller
                name={name}
                control={control}
                rules={rules}
                render={({ field, fieldState: { error } }) => (
                    <>
                        <input
                            id={name}
                            {...field}
                            {...rest}
                            className={`w-full p-3 bg-white/80 border rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:outline-none transition-all ${error
                                    ? "border-red-400 focus:border-red-500"
                                    : "border-gray-200 hover:border-blue-400 focus:border-blue-500"
                                }`}
                        />
                        {error && (
                            <p className="text-red-500 text-sm mt-1.5 font-medium">{error.message}</p>
                        )}
                        {hint && (
                            <p className="text-xs text-gray-500 mt-2 font-medium">{hint}</p>
                        )}
                    </>
                )}
            />
        </div>
    );
};
