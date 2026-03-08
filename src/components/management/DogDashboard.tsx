import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Id } from "../../convex/_generated/dataModel";
import { Leaderboard } from "./Leaderboard";
import { DogProfiles } from "./DogProfiles";
import { CareTracker } from "./CareTracker";

import { Button } from "@/components/ui/button";

export function DogDashboard() {
    const [activeTab, setActiveTab] = useState<'leaderboard' | 'profiles' | 'care'>('profiles');

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm">
                <h2 className="text-2xl font-bold text-gray-800">Khu Quản Lý Chó 🐾</h2>
                <div className="flex bg-gray-100 p-1 rounded-lg gap-1">
                    <Button
                        variant={activeTab === 'profiles' ? 'default' : 'ghost'}
                        onClick={() => setActiveTab('profiles')}
                        className={activeTab === 'profiles' ? 'bg-white text-blue-600 shadow-sm hover:bg-white' : ''}
                    >
                        Hồ sơ chó
                    </Button>
                    <Button
                        variant={activeTab === 'leaderboard' ? 'default' : 'ghost'}
                        onClick={() => setActiveTab('leaderboard')}
                        className={activeTab === 'leaderboard' ? 'bg-white text-blue-600 shadow-sm hover:bg-white' : ''}
                    >
                        Bảng xếp hạng
                    </Button>
                    <Button
                        variant={activeTab === 'care' ? 'default' : 'ghost'}
                        onClick={() => setActiveTab('care')}
                        className={activeTab === 'care' ? 'bg-white text-blue-600 shadow-sm hover:bg-white' : ''}
                    >
                        Chăm sóc
                    </Button>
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
