"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  useEffect(() => {
    const isGuest = localStorage.getItem("guest");

    if (isGuest === "true") {
      router.replace("/");
    }
  }, [router]);

  function handleGuestLogin() {
    localStorage.setItem("guest", "true");

    document.cookie = "guest=true; path=/; max-age=86400";

    router.push("/");
  }

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-sm">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900">
            AbleSpace
          </h1>

          <p className="mt-2 text-gray-600">
            Task Management System
          </p>
        </div>

        <div className="space-y-5">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              Welcome
            </h2>

            <p className="mt-2 text-sm text-gray-600">
              Continue as a guest to manage your tasks.
            </p>
          </div>

          <button
            onClick={handleGuestLogin}
            className="w-full rounded-lg bg-black px-5 py-3 font-medium text-white transition hover:bg-gray-800"
          >
            Continue as Guest
          </button>
        </div>
      </div>
    </main>
  );
}