import React from "react";
import { Link } from "react-router-dom";

const Signin = () => {
    return (
        <div className="flex flex-col md:flex-row h-screen border-4 border-red-500">
            <div className="w-full md:w-1/2 flex flex-col justify-center items-center px-10">
                <h1 className="text-3xl font-bold mb-4">Hi, Welcome Back!</h1>
                <p className="mb-4 text-gray-500">Start your 7-day free trial.</p>
                <button className="w-full max-w-sm bg-white border py-2 rounded shadow mb-4">
                    <span className="text-gray-700">Sign in with Google</span>
                </button>
                <div className="w-full max-w-sm">
                    <input type="email" placeholder="name@email.com" className="w-full border p-2 rounded mb-3" />
                    <input type="password" placeholder="at least 8 characters" className="w-full border p-2 rounded mb-3" />
                    <div className="text-sm text-right text-blue-500 mb-3 cursor-pointer">Forgot Password?</div>
                    <button className="w-full bg-purple-600 text-white py-2 rounded">Sign In</button>
                    <p className="mt-4 text-center">
                        Don’t have an account? <Link to="/signup" className="text-purple-600">Signup</Link>
                    </p>
                </div>
            </div>
            <div className="hidden md:flex w-1/2 bg-purple-600 text-white items-center justify-center p-10">
                <div className="text-center">
                    <h2 className="text-2xl font-semibold mb-2">Unique Visitors</h2>
                    <p className="text-4xl font-bold mb-6">32,764</p>
                    <button className="bg-white text-purple-600 px-4 py-2 rounded font-medium">Visit Dashboard</button>
                </div>
            </div>
        </div>
    );
};

export default Signin;
