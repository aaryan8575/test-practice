"use client";

import React, { useState, useEffect } from "react";
import { Controller, FieldValues, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { InputField } from "./InputField";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
});
// const formSchema = z.object({
//   name: z.string().min(2, "Name must be at least 2 characters"),
//   email: z.string().email("Invalid email address"),
//   password: z.string().min(6, "Password must be at least 6 characters"),
//   confirmPassword: z.string(),
// }).refine((data) => data.password === data.confirmPassword, {
//   message: "Passwords don't match",
//   path: ["confirmPassword"],
// });

type FormData = z.infer<typeof formSchema>;

export const IndividualForm = () => {
  const {
    register,
    control,
    handleSubmit,
    watch,
    setError,
    clearErrors,
    formState: { errors, isValid, isSubmitting, isSubmitSuccessful },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: "onChange",
    defaultValues: {
      name: "",
      email: "",
      // password: "",
      // confirmPassword: "",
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
  // useEffect(() => {
  //   const checkEmail = async () => {
  //     if (!debouncedEmail || !debouncedEmail.includes("@")) {
  //       // ensure we clear async errors if it goes back to invalid format or empty
  //       clearErrors("email");
  //       return;
  //     }
  //     setIsCheckingEmail(true);
  //     // Simulate API call
  //     await new Promise((resolve) => setTimeout(resolve, 800));

  //     if (debouncedEmail === "taken@example.com") {
  //       setError("email", {
  //         type: "manual",
  //         message: "Email is already taken",
  //       });
  //     } else {
  //       clearErrors("email");
  //     }
  //     setIsCheckingEmail(false);
  //   };

  //   checkEmail();
  // }, [debouncedEmail, setError, clearErrors]);

  const onSubmit = async (data: FieldValues) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log("Individual Form Submitted:", data);
  };

  return (
    <div className="w-full max-w-md p-8 bg-white/50 backdrop-blur-xl rounded-2xl shadow-xl border border-white/20">
      <h2 className="text-3xl font-bold mb-6 text-gray-800 bg-clip-text bg-linear-to-r from-blue-600 to-indigo-600">
        Individual Form
      </h2>

      {isSubmitSuccessful && (
        <div className="mb-6 p-4 bg-green-500/10 border border-green-500/20 text-green-700 rounded-xl font-medium animate-in fade-in slide-in-from-top-4">
          Data submitted successfully!
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <Controller
          name="name"
          control={control}
          key={"name"}
          rules={{
            required: "Name is required",
            minLength: {
              value: 2,
              message: "Name must be at least 2 characters"
            },
            maxLength: {
              value: 20,
              message: "Name must be at most 20 characters"
            }
          }}
          render={({ field }) => {
            return (
              <>
                <input {...field} placeholder="Full Name" className="w-full p-2 border border-gray-300 rounded-md placeholder:text-black" />
                {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
              </>
            )
          }}
        />
        <Controller
          name="email"
          control={control}
          key={"email"}
          rules={{
            required: "Email is required",
            minLength: {
              value: 2,
              message: "Email must be at least 2 characters"
            },
            maxLength: {
              value: 20,
              message: "Email must be at most 20 characters"
            }
          }}
          render={({ field }) => {
            return (
              <>
                <input {...field} placeholder="Email Address" className="w-full p-2 border border-gray-300 rounded-md placeholder:text-black" />
                {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
              </>
            )
          }}
        />
        {/* <InputField
          label="Full Name"
          placeholder="John Doe"
          registration={register("name")}
          error={errors.name}
        /> */}

        {/* <InputField
          label="Email Address"
          placeholder="you@example.com"
          registration={register("email")}
          error={errors.email}
          rightElement={
            isCheckingEmail && (
              <span className="text-xs text-blue-600 font-bold tracking-wider animate-pulse">
                CHECKING...
              </span>
            )
          }
          hint='Hint: Use "taken@example.com" to trigger server error'
        />

        <InputField
          label="Password"
          type="password"
          placeholder="••••••••"
          registration={register("password")}
          error={errors.password}
        />

        <InputField
          label="Confirm Password"
          type="password"
          placeholder="••••••••"
          registration={register("confirmPassword")}
          error={errors.confirmPassword}
        /> */}

        <button
          type="submit"
          disabled={!isValid || isSubmitting || isCheckingEmail}
          className="w-full relative overflow-hidden group bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed text-white font-bold py-3.5 px-4 rounded-xl transition-all shadow-md hover:shadow-lg disabled:shadow-none translate-y-0 hover:-translate-y-0.5 disabled:translate-y-0 mt-4"
        >
          <span className="relative z-10 flex items-center justify-center gap-2">
            {isSubmitting ? "Processing..." : "Create Account"}
          </span>
        </button>
      </form>
    </div>
  );
};
