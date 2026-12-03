"use client";

import EyeIcon from "@/components/eyeicon";
import { ApiError, apiFetch } from "@/lib/api";
import { registerFormSchema, RegisterFormValues } from "@/lib/schema/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";

const inputClass =
  "w-full rounded-lg border border-rose-200 bg-white px-3 py-2 text-stone-800 outline-none focus:border-rose-400 focus:ring-rose-100 focus:ring-2";

export default function RegisterPage() {
  const router = useRouter();
  const [serverError, setServerError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerFormSchema),
    defaultValues: { name: "", email: "", phone: "", password: "", confirmPassword: "" },
  });

  async function onSubmit(values: RegisterFormValues) {
    setServerError("");

    try {
      await apiFetch("/auth/register", {
        method: "POST",
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          password: values.password,
          ...(values.phone ? { phone: values.phone } : {}),
        }),
      });
      router.push("/login?registered=true");
    } catch (error) {
      if (error instanceof ApiError) {
        error.details?.forEach((d) => {
          if (d.field in values) {
            setError(d.field as keyof RegisterFormValues, { message: d.message });
          }
        });
        setServerError(error.message);
      } else {
        setServerError("Could not reach the server. Is the backend running?");
      }
    }
  }

  return (
    <main className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center blur-xs scale-105"
        style={{
          backgroundImage: "url('/images/background.png')",
        }}
      ></div>
      <div className="absolute inset-0 bg-[#DACCB6]/20"></div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="relative z-10 w-full max-w-md space-y-4 rounded-2xl bg-white p-8 shadow-sm ring-1 ring-rose-100"
      >
        <div className="mb-2">
          <h1 className="mb-1 text-3xl font-bold text-stone-800">Create account</h1>
          <p className="text-sm text-stone-400 mb-6">Join Thrift In KTM</p>
        </div>

        <div>
          <label className="mb-1 block text-sm text-stone-700">Full name</label>
          <input className={inputClass} {...register("name")} />
          {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
        </div>

        <div>
          <label className="mb-1 block text-sm text-stone-700">Email</label>
          <input type="email" className={inputClass} {...register("email")} />
          {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
        </div>

        <div>
          <label className="mb-1 block text-sm text-stone-700">Phone (Optional)</label>
          <input inputMode="numeric" className={inputClass} {...register("phone")} />
          {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>}
        </div>

        <div>
          <label className="mb-1 block text-sm text-stone-700">Password</label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              className={`${inputClass} pr-10`}
              {...register("password")}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 cursor-pointer"
            >
              <EyeIcon open={showPassword} />
            </button>
          </div>
          {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>}
        </div>

        <div>
          <label className="mb-1 block text-sm text-stone-700">Confirm password</label>
          <div className="relative">
            <input
              type={showConfirmPassword ? "text" : "password"}
              className={`${inputClass} pr-10`}
              {...register("confirmPassword")}
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword((prev) => !prev)}
              aria-label={showConfirmPassword ? "Hide password" : "Show password"}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 cursor-pointer"
            >
              <EyeIcon open={showConfirmPassword} />
            </button>
          </div>
          {errors.confirmPassword && (
            <p className="mt-1 text-sm text-red-600">{errors.confirmPassword.message}</p>
          )}
        </div>

        {serverError && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{serverError}</p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-lg bg-[#61131d] py-2.5 text-white font-medium hover:bg-rose-700 cursor-pointer transition duration-300 disabled:opacity-60"
        >
          {isSubmitting ? "Creating account..." : "Sign up"}
        </button>

        <p className="text-stone-500 text-sm flex gap-1 justify-center">
          Already have an account?
          <a href="/login" className="text-blue-400 hover:underline">
            Login
          </a>
        </p>
      </form>
    </main>
  );
}