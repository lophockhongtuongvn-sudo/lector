import { useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";

export function Leaderboard() {
    const leaderboard = useQuery(api.dogs.getLeaderboard, { limit: 10 });

    return (
        <div className="space-y-6">
            <div className="flex items-center space-x-3 mb-8">
                <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center text-2xl">🏆</div>
                <h3 className="text-xl font-bold text-gray-800">Bảng Xếp Hạng Chó Giỏi</h3>
            </div>

            {leaderboard === undefined ? (
                <div className="animate-pulse space-y-4">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="h-16 bg-gray-100 rounded-xl" />
                    ))}
                </div>
            ) : leaderboard.length === 0 ? (
                <div className="text-center py-12 bg-gray-50 rounded-xl">
                    <p className="text-gray-500 italic">Hiện tại chưa có xếp hạng.</p>
                </div>
            ) : (
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    {leaderboard.map((entry, index) => (
                        <div
                            key={entry._id}
                            className={`flex items-center justify-between p-4 ${index !== leaderboard.length - 1 ? "border-b border-gray-100" : ""
                                } ${index === 0 ? "bg-yellow-50/30" : ""}`}
                        >
                            <div className="flex items-center space-x-4">
                                <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${index === 0 ? "bg-yellow-400 text-white" :
                                        index === 1 ? "bg-gray-400 text-white" :
                                            index === 2 ? "bg-orange-400 text-white" :
                                                "bg-gray-100 text-gray-500"
                                    }`}>
                                    {index + 1}
                                </span>
                                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-2xl">
                                    {index === 0 ? "👑" : index === 1 ? "🥈" : index === 2 ? "🥉" : "🐕"}
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-800">{entry.name}</h4>
                                    <p className="text-xs text-gray-500">{entry.breed} • Owner: {entry.ownerName}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <span className="text-lg font-bold text-blue-600">{entry.points}</span>
                                <p className="text-xs text-gray-500 uppercase tracking-widest font-medium">điểm</p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
