"use client";

import axios, { AxiosError } from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

interface AuthFormProps {
  isSignUp: boolean;
}
interface FormData {
  username?: string;
  email: string;
  password: string;
  rePassword?: string;
}

export default function AuthForm({ isSignUp }: AuthFormProps) {
  const Router = useRouter();
  const timeRef = useRef<NodeJS.Timeout | null>(null);
  const [formData, setFormData] = useState<FormData>({
    username: "",
    email: "",
    password: "",
    rePassword: "",
  });
  const [validationAlert, setValidationAlert] = useState<string>("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  const clearMessage = () => {
    if (timeRef.current) clearTimeout(timeRef.current);
    timeRef.current = setTimeout(() => {
      setValidationAlert("");
    }, 2000);
  };

  useEffect(() => {
    return () => {
      if (timeRef.current) clearTimeout(timeRef.current);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const { username, email, password, rePassword } = formData;
    if (isSignUp) {
      if (!username || !email || !password || !rePassword) {
        setValidationAlert("All fields are required!");
        clearMessage();
        return;
      }
      if (password !== rePassword) {
        setValidationAlert("Passwords do not match!");
        clearMessage();
        return;
      }
      if (password.length < 6) {
        setValidationAlert("password must be at least 6 characters");
        clearMessage();
        return;
      }
      try {
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_API_URL}/api/auth/register`,
          formData
        );
        if (response.status === 201) {
          Router.push("/sign-in");
        }
      } catch (err) {
        const error = err as AxiosError<{ message: string }>;
        const message =
          error?.response?.data?.message || "Something went wrong!";
        setValidationAlert(message);
        clearMessage();
      }
    } else {
      try {
        const userCredentials = { email, password };
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_API_URL}/api/auth/login`,
          userCredentials
        );
        if ((response.status = 200)) {
          Router.push("/dashboard");
        }
      } catch (err) {
        const error = err as AxiosError<{ message: string }>;
        const message =
          error?.response?.data?.message || "Something went wrong!";
        setValidationAlert(message);
        clearMessage();
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-gray-900 to-gray-800 px-4">
      <div className="w-full max-w-md bg-gray-800/90 p-8 rounded-2xl shadow-2xl backdrop-blur-sm border border-gray-700">
        <h2 className="text-3xl font-semibold text-center text-white mb-6 tracking-wide">
          {isSignUp ? "Create Account" : "Sign In"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {isSignUp && (
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Username
              </label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Enter your username"
                className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white border border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white border border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white border border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          {isSignUp && (
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Re-enter Password
              </label>
              <input
                type="password"
                name="rePassword"
                value={formData.rePassword}
                onChange={handleChange}
                placeholder="Re-enter your password"
                className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white border border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>
          )}
          {validationAlert && (
            <p className="flex justify-center items-center mt-1 text-red-600 font-semibold py-1 rounded-md">
              {validationAlert}
            </p>
          )}
          <button
            type="submit"
            className="w-full py-2 mt-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg transition duration-200"
          >
            {isSignUp ? "Sign Up" : "Sign In"}
          </button>
        </form>

        <p className="text-gray-400 text-sm text-center mt-5">
          {isSignUp ? "Already have an account?" : "Don’t have an account?"}{" "}
          <Link href={isSignUp ? "/sign-in" : "/sign-up"}>
            {isSignUp ? "Sign In" : "Create one"}
          </Link>
        </p>
      </div>
    </div>
  );
}
