import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Id } from "../../convex/_generated/dataModel";
import { Leaderboard } from "./Leaderboard";
import { DogProfiles } from "./DogProfiles";
import { CareTracker } from "./CareTracker";

export function DogDashboard() {
    const [activeTab, setActiveTab] = useState<'leaderboard' | 'profiles' | 'care'>('profiles');

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm">
                <h2 className="text-2xl font-bold text-gray-800">Khu Quản Lý Chó 🐾</h2>
                <div className="flex bg-gray-100 p-1 rounded-lg">
                    <button
                        onClick={() => setActiveTab('profiles')}
                        className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'profiles'
                                ? 'bg-white text-blue-600 shadow-sm'
                                : 'text-gray-600 hover:text-gray-900'
                            }`}
                    >
                        Hồ sơ chó
                    </button>
                    <button
                        onClick={() => setActiveTab('leaderboard')}
                        className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'leaderboard'
                                ? 'bg-white text-blue-600 shadow-sm'
                                : 'text-gray-600 hover:text-gray-900'
                            }`}
                    >
                        Bảng xếp hạng
                    </button>
                    <button
                        onClick={() => setActiveTab('care')}
                        className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'care'
                                ? 'bg-white text-blue-600 shadow-sm'
                                : 'text-gray-600 hover:text-gray-900'
                            }`}
                    >
                        Chăm sóc
                    </button>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6">
                {activeTab === 'profiles' && <DogProfiles />}
                {activeTab === 'leaderboard' && <Leaderboard />}
                {activeTab === 'care' && <CareTracker />}
            </div>
        </div>
    );
}
