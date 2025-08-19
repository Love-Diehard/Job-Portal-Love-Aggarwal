"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import AddJobDialog from "../AddJobButton/page";

export default function Header() {
    const [searchTerm, setSearchTerm] = useState('');
    const router = useRouter();

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!searchTerm.trim()) return;

        router.push(`/search?q=${encodeURIComponent(searchTerm.trim())}`);
    };

    return (
        <header className="flex flex-wrap items-center justify-between bg-white p-4 shadow-md">
            {/* Logo & Title */}
            <div className="flex items-center gap-3">
                <img
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTllNbtXaEUaCuGkcHhD6Wqb7QzOD0KGeYgkw&s"
                    alt="Job-Network Logo"
                    className="w-10 h-10 object-contain"
                />
                <h2 className="text-xl font-semibold text-gray-800">Job-Network</h2>
            </div>

            {/* Search Form */}
            <form onSubmit={handleSubmit} className="flex items-center gap-2">
                <input
                    type="text"
                    name="query"
                    placeholder="Search jobs..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="border border-gray-300 rounded px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    aria-label="Search jobs"
                />
                <button
                    type="submit"
                    className="bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700 transition"
                >
                    Search
                </button>
                <button
                    type="button"
                    className="p-1"
                    title="Wishlist"
                >
                    <img
                        src="https://w7.pngwing.com/pngs/156/1013/png-transparent-computer-icons-heart-like-button-love-symbol-love-text-desktop-wallpaper.png"
                        alt="Wishlist"
                        className="w-6 h-6"
                    />
                </button>
            </form>
            <AddJobDialog />
            <button
                onClick={() => router.push('/login')}
                className="bg-gray-800 text-white px-4 py-1 rounded hover:bg-gray-700 transition"
            >
                Login
            </button>
        </header>
    );
}
