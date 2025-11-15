// pages/index.js
"use client"
import { useSession, signIn, signOut } from "next-auth/react";
import Image from "next/image";

export default function Home() {
  const { data: session } = useSession();

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="w-full max-w-sm rounded-lg bg-white p-8 shadow-xl">
        <div className="mb-6 flex flex-col items-center">
          <Image
            src="/logo.svg" // Add a Gemini logo to your public folder
            alt="Gemini AI"
            width={60}
            height={60}
          />
          <h1 className="mt-4 text-2xl font-bold text-gray-800">
            AI Assistant
          </h1>
          <p className="mt-2 text-center text-gray-600">
            Your personal AI, powered by Gemini. Log in to start.
          </p>
        </div>
        {!session ? (
          <button
            onClick={() => signIn("google")}
            className="flex w-full items-center justify-center space-x-2 rounded-lg bg-white px-4 py-3 text-gray-700 shadow-md transition-all hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <Image
              src="/logo.svg" // Add a Google icon to your public folder
              alt="Google"
              width={20}
              height={20}
            />
            <span>Sign in with Google</span>
          </button>
        ) : (
          <div className="text-center">
            <p className="mb-4 text-gray-700">
              Welcome, {session.user.name}!
            </p>
            <a
              href="/chat"
              className="w-full rounded-lg bg-indigo-600 px-4 py-3 text-white transition-colors hover:bg-indigo-700"
            >
              Go to Chat
            </a>
          </div>
        )}
      </div>
    </div>
  );
}