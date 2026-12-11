"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Lock, ArrowRight } from "lucide-react";
import { useAdminAuth } from "@/components/AdminAuthContext";

const loginSchema = z.object({
  email: z.string().email("Valid staff email is required."),
  password: z.string().min(1, "Password is required."),
});

type LoginValues = z.infer<typeof loginSchema>;

export default function AdminLoginPage() {
  const { login } = useAdminAuth();
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (values: LoginValues) => {
    setError(null);
    try {
      await login(values.email, values.password);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed.");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#050505] px-5 text-[#F5F5F4]">
      <div className="w-full max-w-md border border-white/15 bg-[#111114] p-8 sm:p-10 shadow-2xl">
        <div className="flex flex-col items-start gap-2.5">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-11 w-11 items-center justify-center overflow-hidden rounded-full ring-1 ring-white/30">
              <img
                src="/branding/logos/sunflora-group-logo.png"
                alt=""
                className="h-full w-full object-contain"
              />
            </span>
            <div>
              <span className="block text-sm font-semibold uppercase tracking-[0.18em] text-white">
                SUNFLORA GROUP
              </span>
              <span className="block text-[10px] uppercase tracking-[0.24em] text-[#D4D4D8]">
                admin.sunfloragroup.com
              </span>
            </div>
          </div>
        </div>

        <p className="mt-6 text-sm text-[#D4D4D8]">
          Sign in with your authorized staff credentials to access the CRM,
          inventory, and CMS console.
        </p>

        {error && (
          <div
            role="alert"
            className="mt-5 border border-red-500/40 bg-red-500/10 p-3 text-xs text-red-300"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
          <div>
            <label htmlFor="admin-email" className="block text-xs uppercase tracking-wider text-white/85">
              Staff Email
            </label>
            <input
              id="admin-email"
              type="email"
              autoComplete="email"
              {...register("email")}
              placeholder="admin@sunfloragroup.com"
              className="mt-1.5 h-11 w-full border border-white/18 bg-[#050505] px-3.5 text-sm text-white focus:border-white focus:outline-none"
            />
            {errors.email && (
              <span className="mt-1 block text-xs text-red-400">{errors.email.message}</span>
            )}
          </div>

          <div>
            <label htmlFor="admin-password" className="block text-xs uppercase tracking-wider text-white/85">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              autoComplete="current-password"
              {...register("password")}
              className="mt-1.5 h-11 w-full border border-white/18 bg-[#050505] px-3.5 text-sm text-white focus:border-white focus:outline-none"
            />
            {errors.password && (
              <span className="mt-1 block text-xs text-red-400">{errors.password.message}</span>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-2 inline-flex h-11 w-full items-center justify-center gap-2 bg-white text-xs font-semibold uppercase tracking-[0.18em] text-[#050505] transition-colors hover:bg-[#D4D4D8]"
          >
            <Lock className="h-3.5 w-3.5" />
            <span>{isSubmitting ? "Authenticating..." : "Enter Admin Console"}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
}
