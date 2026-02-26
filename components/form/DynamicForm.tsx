"use client";

import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { InputField } from "./InputField";

type FieldConfig = {
  name: string;
  label: string;
  type: string;
  placeholder?: string;
  hint?: string;
};

const formConfig: FieldConfig[] = [
  { name: "name", label: "Full Name", type: "text", placeholder: "Jane Doe" },
  { name: "email", label: "Email Address", type: "email", placeholder: "jane@example.com", hint: 'Hint: Use "taken@example.com" to trigger server error' },
  { name: "password", label: "Password", type: "password", placeholder: "••••••••" },
  { name: "confirmPassword", label: "Confirm Password", type: "password", placeholder: "••••••••" },
];

const dynamicSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type DynamicFormData = z.infer<typeof dynamicSchema>;

export const DynamicForm = () => {
  const {
    register,
    handleSubmit,
    watch,
    setError,
    clearErrors,
    formState: { errors, isValid, isSubmitting, isSubmitSuccessful },
  } = useForm<DynamicFormData>({
    resolver: zodResolver(dynamicSchema),
    mode: "onChange",
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const emailValue = watch("email");
  const [isCheckingEmail, setIsCheckingEmail] = useState(false);
  const [debouncedEmail, setDebouncedEmail] = useState(emailValue);

  // Debounce email input
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedEmail(emailValue);
    }, 500);
    return () => clearTimeout(handler);
  }, [emailValue]);

  // Simulate remote email validation
  useEffect(() => {
    const checkEmail = async () => {
      if (!debouncedEmail || !debouncedEmail.includes("@")) {
        clearErrors("email");
        return;
      }
      setIsCheckingEmail(true);
      await new Promise((resolve) => setTimeout(resolve, 800));

      if (debouncedEmail === "taken@example.com") {
        setError("email", {
          type: "manual",
          message: "Email is already taken",
        });
      } else {
        clearErrors("email");
      }
      setIsCheckingEmail(false);
    };

    checkEmail();
  }, [debouncedEmail, setError, clearErrors]);

  const onSubmit = async (data: DynamicFormData) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log("Dynamic Form Submitted:", data);
  };

  return (
    <div className="w-full max-w-md p-8 bg-white/50 backdrop-blur-xl rounded-2xl shadow-xl border border-white/20">
      <h2 className="text-3xl font-bold mb-6 text-gray-800 bg-clip-text bg-linear-to-r from-purple-600 to-pink-600">
        Dynamic Form
      </h2>

      {isSubmitSuccessful && (
        <div className="mb-6 p-4 bg-green-500/10 border border-green-500/20 text-green-700 rounded-xl font-medium animate-in fade-in slide-in-from-top-4">
          Data submitted successfully!
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {formConfig.map((field) => (
          <InputField
            key={field.name}
            label={field.label}
            type={field.type}
            placeholder={field.placeholder}
            registration={register(field.name as keyof DynamicFormData)}
            error={errors[field.name as keyof DynamicFormData]}
            hint={field.hint}
            rightElement={
              field.name === "email" && isCheckingEmail ? (
                <span className="text-xs text-purple-600 font-bold tracking-wider animate-pulse">
                  CHECKING...
                </span>
              ) : undefined
            }
          />
        ))}

        <button
          type="submit"
          disabled={!isValid || isSubmitting || isCheckingEmail}
          className="w-full relative overflow-hidden group bg-linear-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed text-white font-bold py-3.5 px-4 rounded-xl transition-all shadow-md hover:shadow-lg disabled:shadow-none translate-y-0 hover:-translate-y-0.5 disabled:translate-y-0 mt-4"
        >
          <span className="relative z-10 flex items-center justify-center gap-2">
            {isSubmitting ? "Processing..." : "Register (Dynamic)"}
          </span>
        </button>
      </form>
    </div>
  );
};
