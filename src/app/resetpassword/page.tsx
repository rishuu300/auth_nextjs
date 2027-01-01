"use client";

import axios from "axios";
import Link from "next/link";
import { useState, Suspense, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";

function ResetPasswordForm(){
    const router = useRouter();
    const searchParams = useSearchParams();

    const token = searchParams.get("token");

    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setMessage("");
        setError("");

        if (!token){
            setError("Invalid reset link");
            return;
        }

        if (password !== confirmPassword){
            setError("Password do not match.");
            return;
        }

        setLoading(true);

        try {
            const response = await axios.post("/api/users/resetpassword", {token, password});
            setMessage(response.data.message);
            setPassword("");
            setConfirmPassword("");
            router.push("/login");
        } catch (error: any) {
            setError(error.response?.data?.message || "Something went wrong.");
        } finally {
            setLoading(false);
        }
    };

    if (!token) {
        return (
            <div className="text-center bg-white p-8 rounded-xl shadow-md">
                <h1 className="text-2xl font-bold">
                    Invalid Reset Link
                </h1>

                <p className="text-gray-500 mt-2">
                    Please request a new password reset link.
                </p>

                <Link
                    href="/forgot-password"
                    className="text-blue-600 mt-4 inline-block"
                >
                    Request New Link
                </Link>
            </div>
        );
    }

    return (
        <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-md">

            <h1 className="text-2xl font-bold mb-2">
                    Reset Password
                </h1>

            <p className="text-gray-500 mb-6">
                    Enter your new password below.
                </p>

            <form onSubmit={handleSubmit}>

                <label className="block text-sm font-medium mb-2">
                        New Password
                    </label>

                <input
                        type="password"
                        value={password}
                        onChange={(e) =>
                            setPassword(e.target.value)
                        }
                        placeholder="Enter new password"
                        minLength={8}
                        maxLength={128}
                        autoComplete="new-password"
                        required
                        className="w-full border rounded-lg p-3 mb-4"
                    />

                <label className="block text-sm font-medium mb-2">
                        Confirm Password
                    </label>

                <input
                        type="password"
                        value={confirmPassword}
                        onChange={(e) =>
                            setConfirmPassword(e.target.value)
                        }
                        placeholder="Confirm new password"
                        minLength={8}
                        maxLength={128}
                        autoComplete="new-password"
                        required
                        className="w-full border rounded-lg p-3"
                    />

                <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg p-3 mt-5 disabled:opacity-50"
                    >
                        {loading
                            ? "Updating..."
                            : "Reset Password"}
                    </button>

            </form>

            {message && (
                    <p className="text-green-600 text-sm mt-4">
                        {message}
                    </p>
                )}

            {error && (
                    <p className="text-red-600 text-sm mt-4">
                        {error}
                    </p>
                )}

            <div className="text-center mt-5">
                    <Link
                        href="/login"
                        className="text-blue-600 text-sm hover:underline"
                    >
                        Back to Login
                    </Link>
            </div>

        </div>
    );
}

export default function ResetPasswordPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
            <Suspense fallback={<p>Loading...</p>}>
                <ResetPasswordForm />
            </Suspense>
        </div>
    );
}