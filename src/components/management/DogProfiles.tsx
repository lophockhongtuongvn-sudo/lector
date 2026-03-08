import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { toast } from "sonner";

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
                <button
                    onClick={() => setIsAdding(!isAdding)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                    {isAdding ? "Hủy" : "+ Thêm chó mới"}
                </button>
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
                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 font-medium transition"
                    >
                        Lưu hồ sơ
                    </button>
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
                    {dogs.map((dog) => (
                        <div key={dog._id} className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition group relative">
                            <div className="flex items-center space-x-4">
                                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-3xl">
                                    🐕
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold text-gray-800">{dog.name}</h4>
                                    <p className="text-sm text-gray-500">{dog.breed} • {dog.age} tuổi</p>
                                    <div className="mt-1 flex items-center space-x-2">
                                        <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded-full font-medium">
                                            ⭐ {dog.points} điểm
                                        </span>
                                    </div>
                                </div>
                            </div>
                            {dog.bio && (
                                <p className="mt-4 text-sm text-gray-600 line-clamp-2 italic">
                                    "{dog.bio}"
                                </p>
                            )}
                            <button
                                onClick={() => {
                                    if (confirm("Bạn có chắc muốn xóa hồ sơ này?")) {
                                        deleteDog({ dogId: dog._id });
                                    }
                                }}
                                className="absolute top-4 right-4 text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                ✕
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
