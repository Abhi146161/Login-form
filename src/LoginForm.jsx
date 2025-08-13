// src/RegisterForm.jsx
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Eye, EyeOff, Moon, Sun } from "lucide-react";

export default function LoginForm() {
  const [darkMode, setDarkMode] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({ mode: "onTouched" });

  const onSubmit = (data) => {
    console.log("Form Data:", data);
  };

  const password = watch("password");

  return (
    <div
      className={`min-h-screen flex items-center justify-center px-4 sm:px-6 py-12 transition-colors duration-500 overflow-x-hidden ${
        darkMode ? "bg-gray-900" : "bg-gradient-to-br from-sky-50 via-white to-indigo-50"
      }`}
    >
      {/* Toggle */}
      <button
        onClick={() => setDarkMode((s) => !s)}
        aria-label="Toggle dark mode"
        className="fixed top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border bg-white/40 shadow-sm backdrop-blur-sm transition hover:scale-105 active:scale-95 dark:bg-gray-800/50"
      >
        {darkMode ? <Sun size={18} className="text-yellow-300" /> : <Moon size={18} className="text-indigo-600" />}
      </button>

      {/* Card */}
      <div
        className={`relative w-full max-w-full sm:max-w-3xl md:max-w-4xl rounded-3xl border bg-white/60 p-6 sm:p-8 shadow-2xl backdrop-blur-md transition-colors
          ${darkMode ? "border-gray-800 bg-gradient-to-br from-gray-800/60 to-gray-900/40 text-gray-100" : "border-transparent"}
        `}
      >
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Left - Hero / Info */}
          <div className="flex flex-col justify-center gap-4 px-3 py-6">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold leading-tight">
              Create your <span className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">professional</span> account
            </h1>
            <p className="max-w-md text-sm sm:text-base text-gray-600 dark:text-gray-300">
              Smart, accessible and responsive registration form — includes all input types (text, email, password, select, radio, date, checkbox).
              Perfect for showing off skills on your resume and portfolio.
            </p>

            <ul className="mt-4 flex flex-wrap gap-2 sm:gap-3">
              <li className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300">React</li>
              <li className="inline-flex items-center gap-2 rounded-full bg-purple-50 px-3 py-1 text-xs font-medium text-purple-700 dark:bg-purple-900/30 dark:text-purple-300">Tailwind</li>
              <li className="inline-flex items-center gap-2 rounded-full bg-sky-50 px-3 py-1 text-xs font-medium text-sky-700 dark:bg-sky-900/25 dark:text-sky-300">Forms</li>
            </ul>

            <div className="mt-6 hidden lg:block">
              <div className="h-2 w-32 rounded-full bg-gradient-to-r from-indigo-400 to-purple-400 opacity-80" />
            </div>
          </div>

          {/* Right - Form */}
          <div className="px-3 py-6">
            <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {/* First Name */}
              <div className="col-span-1">
                <label className="mb-2 block text-xs sm:text-sm font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-300">First name</label>
                <input
                  {...register("firstName", { required: "First name is required" })}
                  placeholder="Enter your first name"
                  className={`w-full rounded-xl border px-4 py-3 text-sm sm:text-base placeholder-gray-400 transition focus:outline-none focus:ring-2
                    ${errors.firstName ? "border-red-300 ring-red-200" : "border-transparent ring-0"} 
                    ${darkMode ? "bg-gray-800 text-gray-100" : "bg-white text-gray-800"}`}
                />
                {errors.firstName && <p className="mt-1 text-xs text-red-400">{errors.firstName.message}</p>}
              </div>

              {/* Last Name */}
              <div className="col-span-1">
                <label className="mb-2 block text-xs sm:text-sm font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-300">Last name</label>
                <input
                  {...register("lastName", { required: "Last name is required" })}
                  placeholder="Enter your last name"
                  className={`w-full rounded-xl border px-4 py-3 text-sm sm:text-base placeholder-gray-400 transition focus:outline-none focus:ring-2
                    ${errors.lastName ? "border-red-300 ring-red-200" : "border-transparent ring-0"} 
                    ${darkMode ? "bg-gray-800 text-gray-100" : "bg-white text-gray-800"}`}
                />
                {errors.lastName && <p className="mt-1 text-xs text-red-400">{errors.lastName.message}</p>}
              </div>

              {/* Email - full width */}
              <div className="col-span-1 sm:col-span-2">
                <label className="mb-2 block text-xs sm:text-sm font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-300">Email</label>
                <input
                  {...register("email", {
                    required: "Email is required",
                    pattern: { value: /^\S+@\S+$/i, message: "Enter valid email" },
                  })}
                  placeholder="you@example.com"
                  className={`w-full rounded-xl border px-4 py-3 text-sm sm:text-base placeholder-gray-400 transition focus:outline-none focus:ring-2
                    ${errors.email ? "border-red-300 ring-red-200" : "border-transparent ring-0"} 
                    ${darkMode ? "bg-gray-800 text-gray-100" : "bg-white text-gray-800"}`}
                />
                {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>}
              </div>

              {/* Password */}
              <div className="col-span-1">
                <label className="mb-2 block text-xs sm:text-sm font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-300">Password</label>
                <div className="relative">
                  <input
                    {...register("password", { required: "Password is required", minLength: { value: 6, message: "Min 6 chars" } })}
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter password"
                    className={`w-full rounded-xl border px-4 py-3 text-sm sm:text-base placeholder-gray-400 transition focus:outline-none focus:ring-2
                      ${errors.password ? "border-red-300 ring-red-200" : "border-transparent ring-0"} 
                      ${darkMode ? "bg-gray-800 text-gray-100" : "bg-white text-gray-800"}`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/40 text-gray-600 transition hover:scale-105 dark:bg-gray-700/40"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {errors.password && <p className="mt-1 text-xs text-red-400">{errors.password.message}</p>}
              </div>

              {/* Confirm Password */}
              <div className="col-span-1">
                <label className="mb-2 block text-xs sm:text-sm font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-300">Confirm</label>
                <div className="relative">
                  <input
                    {...register("confirmPassword", {
                      required: "Confirm password",
                      validate: (v) => v === password || "Passwords do not match",
                    })}
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm password"
                    className={`w-full rounded-xl border px-4 py-3 text-sm sm:text-base placeholder-gray-400 transition focus:outline-none focus:ring-2
                      ${errors.confirmPassword ? "border-red-300 ring-red-200" : "border-transparent ring-0"} 
                      ${darkMode ? "bg-gray-800 text-gray-100" : "bg-white text-gray-800"}`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((s) => !s)}
                    className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/40 text-gray-600 transition hover:scale-105 dark:bg-gray-700/40"
                    aria-label="Toggle confirm password visibility"
                  >
                    {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {errors.confirmPassword && <p className="mt-1 text-xs text-red-400">{errors.confirmPassword.message}</p>}
              </div>

              {/* City */}
              <div className="col-span-1">
                <label className="mb-2 block text-xs sm:text-sm font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-300">City</label>
                <select
                  {...register("city", { required: "City is required" })}
                  className={`w-full rounded-xl border px-4 py-3 text-sm sm:text-base transition focus:outline-none focus:ring-2
                    ${errors.city ? "border-red-300 ring-red-200" : "border-transparent ring-0"} 
                    ${darkMode ? "bg-gray-800 text-gray-100" : "bg-white text-gray-800"}`}
                >
                  <option value="">Select city</option>
                  <option>Delhi</option>
                  <option>Mumbai</option>
                  <option>Bangalore</option>
                  <option>Other</option>
                </select>
                {errors.city && <p className="mt-1 text-xs text-red-400">{errors.city.message}</p>}
              </div>

              {/* Gender */}
              <div className="col-span-1">
                <label className="mb-2 block text-xs sm:text-sm font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-300">Gender</label>
                <div className="flex flex-wrap gap-3">
                  <label className="inline-flex items-center gap-2 rounded-full bg-white/60 px-3 py-2 text-sm dark:bg-gray-800/40">
                    <input type="radio" value="Male" {...register("gender")} className="h-4 w-4 accent-indigo-600" /> Male
                  </label>
                  <label className="inline-flex items-center gap-2 rounded-full bg-white/60 px-3 py-2 text-sm dark:bg-gray-800/40">
                    <input type="radio" value="Female" {...register("gender")} className="h-4 w-4 accent-indigo-600" /> Female
                  </label>
                </div>
              </div>

              {/* DOB */}
              <div className="col-span-1">
                <label className="mb-2 block text-xs sm:text-sm font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-300">Date of birth</label>
                <input
                  {...register("dob", { required: "Date of birth is required" })}
                  type="date"
                  className={`w-full rounded-xl border px-4 py-3 text-sm sm:text-base transition focus:outline-none focus:ring-2
                    ${errors.dob ? "border-red-300 ring-red-200" : "border-transparent ring-0"} 
                    ${darkMode ? "bg-gray-800 text-gray-100" : "bg-white text-gray-800"}`}
                />
                {errors.dob && <p className="mt-1 text-xs text-red-400">{errors.dob.message}</p>}
              </div>

              {/* Terms */}
              <div className="col-span-1 sm:col-span-2 flex flex-wrap items-center gap-3">
                <input {...register("terms", { required: true })} type="checkbox" className="h-4 w-4 accent-indigo-600" />
                <label className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">I agree to the Terms & Conditions</label>
                {errors.terms && <p className="ml-auto text-xs text-red-400">Required</p>}
              </div>

              {/* Submit */}
              <div className="col-span-1 sm:col-span-2">
                <button
                  type="submit"
                  className="w-full rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-3 text-sm sm:text-base font-semibold text-white shadow-lg transition-transform hover:-translate-y-0.5 active:scale-95"
                >
                  Create account
                </button>

                <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                  <a href="#" className="underline">Already have an account? Login</a>
                  <span className="mx-2">•</span>
                  <a href="#" className="underline">Forgot password?</a>
                </div>
              </div>
            </form>
          </div>
        </div>

        <div className="mt-6 text-center text-xs sm:text-sm text-gray-500 dark:text-gray-400">
          Built with React · Tailwind CSS · React Hook Form
        </div>
      </div>
    </div>
  );
}
