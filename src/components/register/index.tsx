"use client";

import React from 'react';
import CustomInput from '@/commonUI/Input';
import CustomButton from '@/commonUI/Button';
import Link from 'next/link';

const RegisterForm = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Register submitted");
  };

  return (
    <div className="w-full max-w-md space-y-8 p-10 bg-white/80 backdrop-blur-md rounded-2xl shadow-xl border border-gray-100">
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900">
          Create an account
        </h2>
        <p className="mt-2 text-sm text-gray-600">
          Join our community of writers and readers
        </p>
      </div>

      <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
        <div className="space-y-4">
          <CustomInput
            label="Full Name"
            type="text"
            placeholder="John Doe"
            required
            className="bg-white"
          />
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

        <div>
          <CustomButton
            label="Create account"
            type="submit"
            className="w-full py-3"
          />
        </div>
      </form>

      <div className="text-center mt-6">
        <p className="text-sm text-gray-600">
          Already have an account?{' '}
          <Link href="/login" className="font-semibold text-primary hover:text-primary/80 transition-colors">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterForm;
