import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { toast } from "sonner";
import { LEAGUES } from "../../lib/leagues";
import { Button } from "@/components/ui/button";

export function DogProfiles() {
    const dogs = useQuery(api.dogs.getDogs);
    const createDog = useMutation(api.dogs.createDog);
    const deleteDog = useMutation(api.dogs.deleteDog);

    const [isAdding, setIsAdding] = useState(false);
    const [newDog, setNewDog] = useState({
        name: "",
        breed: "",
        age: 0,
        bio: "",
    });

    const handleAddDog = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await createDog(newDog);
            setIsAdding(false);
            setNewDog({ name: "", breed: "", age: 0, bio: "" });
            toast.success("Đã thêm chó thành công!");
        } catch (error) {
            toast.error("Không thể thêm chó.");
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h3 className="text-xl font-semibold text-gray-800">Danh sách chó của tôi</h3>
                <Button
                    onClick={() => setIsAdding(!isAdding)}
                    variant={isAdding ? "outline" : "default"}
                >
                    {isAdding ? "Hủy" : "+ Thêm chó mới"}
                </Button>
            </div>

            {isAdding && (
                <form onSubmit={handleAddDog} className="bg-gray-50 p-6 rounded-xl border border-gray-100 space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Tên chó</label>
                            <input
                                type="text"
                                required
                                value={newDog.name}
                                onChange={(e) => setNewDog({ ...newDog, name: e.target.value })}
                                className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Giống loài</label>
                            <input
                                type="text"
                                required
                                value={newDog.breed}
                                onChange={(e) => setNewDog({ ...newDog, breed: e.target.value })}
                                className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Tuổi</label>
                            <input
                                type="number"
                                required
                                value={newDog.age}
                                onChange={(e) => setNewDog({ ...newDog, age: parseInt(e.target.value) })}
                                className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500"
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Tiểu sử (tùy chọn)</label>
                        <textarea
                            value={newDog.bio}
                            onChange={(e) => setNewDog({ ...newDog, bio: e.target.value })}
                            className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500"
                            rows={3}
                        />
                    </div>
                    <Button
                        type="submit"
                        className="w-full"
                    >
                        Lưu hồ sơ
                    </Button>
                </form>
            )}

            {dogs === undefined ? (
                <div className="animate-pulse space-y-4">
                    {[1, 2].map((i) => (
                        <div key={i} className="h-32 bg-gray-100 rounded-xl" />
                    ))}
                </div>
            ) : dogs.length === 0 ? (
                <div className="text-center py-12 bg-gray-50 rounded-xl border-dashed border-2 border-gray-200">
                    <p className="text-gray-500 italic">Chưa có chó nào được thêm.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {dogs.map((dog) => {
                        const leagueInfo = LEAGUES[dog.league || 0];
                        return (
                            <div key={dog._id} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all group relative overflow-hidden">
                                {isAdding && <div className="absolute inset-0 bg-white/50 backdrop-blur-[1px] z-10" />}
                                <div className={`absolute top-0 right-0 w-24 h-24 ${leagueInfo.bg} opacity-10 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110`} />

                                <div className="flex items-center space-x-4 relative z-0">
                                    <div className={`w-16 h-16 ${leagueInfo.bg} rounded-2xl flex items-center justify-center text-4xl shadow-inner border ${leagueInfo.border}`}>
                                        {leagueInfo.icon}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center justify-between">
                                            <h4 className="text-xl font-black text-zinc-900">{dog.name}</h4>
                                            <div className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${leagueInfo.bg} ${leagueInfo.color} border ${leagueInfo.border}`}>
                                                {leagueInfo.name}
                                            </div>
                                        </div>
                                        <p className="text-sm text-gray-500 font-medium">{dog.breed} • {dog.age} tuổi</p>
                                        <div className="mt-2 flex items-center space-x-2">
                                            <span className="text-xs bg-zinc-900 text-white px-2.5 py-1 rounded-lg font-bold shadow-sm">
                                                ⭐ {dog.points} XP TUẦN
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                {dog.bio && (
                                    <p className="mt-4 text-sm text-gray-600 line-clamp-2 italic relative z-0">
                                        "{dog.bio}"
                                    </p>
                                )}
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => {
                                        if (confirm("Bạn có chắc muốn xóa hồ sơ này?")) {
                                            deleteDog({ dogId: dog._id });
                                        }
                                    }}
                                    className="absolute top-4 right-4 text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 p-0 h-8 w-8"
                                >
                                    ✕
                                </Button>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
