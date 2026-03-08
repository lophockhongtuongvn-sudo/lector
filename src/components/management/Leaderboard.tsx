import { useState } from "react";
import { useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { LEAGUES } from "../../lib/leagues";

import { Button } from "@/components/ui/button";

export function Leaderboard() {
    const [selectedLeague, setSelectedLeague] = useState(0);
    const leaderboard = useQuery(api.dogs.getLeaderboard, {
        limit: 50,
        league: selectedLeague
    });

    const currentLeague = LEAGUES[selectedLeague];

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div className="flex items-center space-x-3">
                    <div className={`w-12 h-12 ${currentLeague.bg} rounded-full flex items-center justify-center text-3xl shadow-sm border ${currentLeague.border}`}>
                        {currentLeague.icon}
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-gray-800">Giải Đấu {currentLeague.name}</h3>
                        <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Cạnh tranh & Thăng hạng</p>
                    </div>
                </div>

                <div className="flex bg-gray-100 p-1 rounded-xl overflow-x-auto no-scrollbar gap-1">
                    {LEAGUES.map((league) => (
                        <Button
                            key={league.id}
                            variant={selectedLeague === league.id ? 'default' : 'ghost'}
                            size="sm"
                            onClick={() => setSelectedLeague(league.id)}
                            className={selectedLeague === league.id ? "bg-white text-zinc-950 shadow-sm hover:bg-white" : "text-gray-500"}
                        >
                            {league.name}
                        </Button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="bg-green-50 border border-green-100 p-4 rounded-xl flex items-center space-x-3">
                    <span className="text-2xl">📈</span>
                    <div>
                        <h4 className="font-bold text-green-800 text-sm">Khu vực Thăng hạng</h4>
                        <p className="text-xs text-green-600">Top 5 sẽ lên giải {selectedLeague < 9 ? LEAGUES[selectedLeague + 1].name : "Challenger"}</p>
                    </div>
                </div>
                <div className="bg-red-50 border border-red-100 p-4 rounded-xl flex items-center space-x-3">
                    <span className="text-2xl">📉</span>
                    <div>
                        <h4 className="font-bold text-red-800 text-sm">Khu vực Xuống hạng</h4>
                        <p className="text-xs text-red-600">Top 10 cuối sẽ xuống giải {selectedLeague > 0 ? LEAGUES[selectedLeague - 1].name : "Bronze"}</p>
                    </div>
                </div>
            </div>

            {leaderboard === undefined ? (
                <div className="animate-pulse space-y-4">
                    {[1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className="h-16 bg-gray-100 rounded-xl" />
                    ))}
                </div>
            ) : leaderboard.length === 0 ? (
                <div className="text-center py-16 bg-white rounded-3xl border-2 border-dashed border-gray-100">
                    <div className="text-6xl mb-4">🥚</div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Chưa có ai ở giải này</h3>
                    <p className="text-gray-500">Hãy là chú chó đầu tiên thăng tiến lên đây nào!</p>
                </div>
            ) : (
                <div className="bg-white rounded-3xl shadow-xl shadow-zinc-100 border border-gray-100 overflow-hidden">
                    <div className="grid grid-cols-1 divide-y divide-gray-50">
                        {leaderboard.map((entry, index) => {
                            const isPromoted = index < 5 && !(entry as any).isExtra;
                            const isDemoted = leaderboard.length > 20 && index >= leaderboard.length - 10 && !(entry as any).isExtra;
                            const isMine = (entry as any).isMine;
                            const isExtra = (entry as any).isExtra;

                            return (
                                <div
                                    key={entry._id}
                                    className={`flex items-center justify-between p-5 transition-colors group hover:bg-gray-50 ${isPromoted ? "bg-green-50/20" : isDemoted ? "bg-red-50/20" : ""
                                        } ${isMine ? "ring-2 ring-blue-500 ring-inset bg-blue-50/10" : ""}`}
                                >
                                    <div className="flex items-center space-x-4">
                                        <div className="relative">
                                            <span className={`w-10 h-10 rounded-2xl flex items-center justify-center font-black text-lg shadow-sm border-2 ${isExtra ? "bg-zinc-200 border-zinc-300 text-zinc-500" :
                                                index === 0 ? "bg-yellow-400 border-yellow-300 text-white scale-110" :
                                                    index === 1 ? "bg-slate-300 border-slate-200 text-white" :
                                                        index === 2 ? "bg-amber-600 border-amber-500 text-white" :
                                                            "bg-zinc-50 border-gray-100 text-gray-500"
                                                }`}>
                                                {isExtra ? "..." : index + 1}
                                            </span>
                                            {isPromoted && index >= 3 && (
                                                <div className="absolute -top-2 -right-2 bg-green-500 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-full uppercase">UP</div>
                                            )}
                                        </div>

                                        <div className="w-14 h-14 bg-zinc-100 rounded-2xl flex items-center justify-center text-3xl shadow-inner group-hover:scale-105 transition-transform">
                                            {isMine ? "🐶" : (index === 0 ? "🥇" : index === 1 ? "🥈" : index === 2 ? "🥉" : "🐾")}
                                        </div>

                                        <div>
                                            <div className="flex items-center gap-2">
                                                <h4 className={`font-bold text-lg ${isMine ? "text-blue-700" : "text-zinc-900"}`}>{entry.name}</h4>
                                                {isMine && <span className="bg-blue-100 text-blue-800 text-[10px] font-extrabold px-1.5 py-0.5 rounded-md uppercase">Của bạn</span>}
                                                {isPromoted && <span className="text-green-500 text-xs font-bold">↑ Thăng hạng</span>}
                                                {isDemoted && <span className="text-red-500 text-xs font-bold">↓ Xuống hạng</span>}
                                            </div>
                                            <p className="text-sm text-gray-500 font-medium">
                                                {entry.breed} • <span className="text-zinc-400">Chủ: {isMine ? "Tôi" : entry.ownerName}</span>
                                            </p>
                                        </div>
                                    </div>

                                    <div className="text-right">
                                        <div className="flex items-center justify-end gap-1.5">
                                            <span className={`text-2xl font-black ${isMine ? "text-blue-700" : "text-zinc-950"}`}>{entry.points}</span>
                                            <div className="text-[10px] font-black text-zinc-400 uppercase leading-none">
                                                Điểm<br />Tuần
                                            </div>
                                        </div>
                                        <div className={`mt-1 inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${currentLeague.bg} ${currentLeague.color}`}>
                                            {currentLeague.name}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
}
