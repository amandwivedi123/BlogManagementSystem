"use client";

import React from 'react';
import CustomInput from '@/commonUI/Input';
import CustomButton from '@/commonUI/Button';
import Link from 'next/link';

const LoginForm = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Login submitted");
  };

  return (
    <div className="w-full max-w-md space-y-8 p-10 bg-white/80 backdrop-blur-md rounded-2xl shadow-xl border border-gray-100">
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900">
          Welcome back
        </h2>
        <p className="mt-2 text-sm text-gray-600">
          Please enter your details to sign in
        </p>
      </div>

      <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
        <div className="space-y-4">
          <CustomInput
            label="Email address"
            type="email"
            placeholder="name@example.com"
            required
            className="bg-white"
          />
          <CustomInput
            label="Password"
            type="password"
            placeholder="••••••••"
            required
            className="bg-white"
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <input
              id="remember-me"
              name="remember-me"
              type="checkbox"
              className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
            />
            <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700">
              Remember me
            </label>
          </div>

          <div className="text-sm">
            <Link href="#" className="font-medium text-primary hover:text-primary/80 transition-colors">
              Forgot password?
            </Link>
          </div>
        </div>

        <div>
          <CustomButton
            label="Sign in"
            type="submit"
            className="w-full py-3"
          />
        </div>
      </form>

      <div className="text-center mt-6">
        <p className="text-sm text-gray-600">
          Don't have an account?{' '}
          <Link href="/register" className="font-semibold text-primary hover:text-primary/80 transition-colors">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginForm;
