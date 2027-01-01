"use client";
import React from "react";
import axios from "axios";
import Router, { useRouter } from "next/navigation";

export default function ForgotPassword(){
    const router = useRouter();
    const [email, setEmail] = React.useState("");
    const [loading, setLoading] = React.useState(false);
    const [message, setMessage] = React.useState("");
    const [error, setError] = React.useState("");

    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        setMessage("");
        setError("");

        try {
            const response = await axios.post("/api/users/forgotpassword", {email})
            setMessage(response.data.message);
            router.push("/login");
            setEmail("");
        } catch (error: any) {
            setError(error.response?.data?.message ||"Something went wrong")
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <h1>Forgot Password</h1>
            <h2>Enter your email</h2>
            <hr />

            <form onSubmit={onSubmit}>
                <input
                    className='p-1 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600' 
                    id="email"
                    type="text"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder='email'/>
                
                <hr />
                
                <button 
                    className='p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600'
                    type="submit"
                    disabled={loading}>
                    {loading ? "Sending..." : "Send Reset Link"}
                </button>
            </form>

            {message && (
                <p className="text-green-500 text-sm mt-4">
                    {message}
                </p>
            )}

            {error && (
                <p className="text-red-600 text-sm mt-4">
                    {error}
                </p>
            )}
        </div>
    )
}