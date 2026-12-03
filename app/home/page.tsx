"use client";

import Header from "@/components/header";
import { apiFetch } from "@/lib/api";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  async function handleLogout() {
    await apiFetch("/auth/logout", { method: "POST" });
    router.push("/login");
  }

  return (
    <main className="relative min-h-screen w-full bg-amber-50">
      <Header />
      <div className="px-6 pt-32">
        <div className="mb-5">
          <label className="text-black">Santosh</label>
        </div>

        <button type="button" onClick={handleLogout} className="text-black cursor-pointer px-3 py-2 border">
          Logout
        </button>
      </div>
    </main>
  );
}