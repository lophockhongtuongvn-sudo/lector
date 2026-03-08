import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { toast } from "sonner";
import { Id } from "../../../convex/_generated/dataModel";
import { Button } from "@/components/ui/button";

export function CareTracker() {
    const dogs = useQuery(api.dogs.getDogs);
    const tasks = useQuery(api.care.getCareTasks);
    const createTask = useMutation(api.care.createCareTask);
    const toggleTask = useMutation(api.care.toggleTaskCompletion);
    const deleteTask = useMutation(api.care.deleteCareTask);

    const [isAdding, setIsAdding] = useState(false);
    const [newTask, setNewTask] = useState({
        dogId: "" as Id<"dogs">,
        title: "",
        type: "feeding",
        frequency: "daily",
    });

    const handleCreateTask = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newTask.dogId) return toast.error("Vui lòng chọn chó!");
        try {
            await createTask({ ...newTask, dogId: newTask.dogId as Id<"dogs"> });
            setIsAdding(false);
            setNewTask({ dogId: "" as any, title: "", type: "feeding", frequency: "daily" });
            toast.success("Đã thêm nhiệm vụ chăm sóc!");
        } catch (error) {
            toast.error("Lỗi khi thêm nhiệm vụ.");
        }
    };

    const types = [
        { value: "feeding", label: "Ăn uống 🦴", color: "bg-orange-100 text-orange-800" },
        { value: "walking", label: "Đi dạo 🦮", color: "bg-green-100 text-green-800" },
        { value: "grooming", label: "Vệ sinh 🧼", color: "bg-blue-100 text-blue-800" },
        { value: "training", label: "Huấn luyện 🎓", color: "bg-purple-100 text-purple-800" },
        { value: "medical", label: "Y tế 🏥", color: "bg-red-100 text-red-800" },
    ];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center bg-blue-50 p-6 rounded-xl border border-blue-100">
                <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-3xl shadow-sm">🗓️</div>
                    <div>
                        <h3 className="text-xl font-bold text-gray-800">Lịch Trình Chăm Sóc</h3>
                        <p className="text-sm text-gray-600">Theo dõi chăm sóc hàng ngày cho các bé chó.</p>
                    </div>
                </div>
                <Button
                    onClick={() => setIsAdding(!isAdding)}
                    disabled={!dogs || dogs.length === 0}
                    variant={isAdding ? "outline" : "default"}
                >
                    {isAdding ? "Hủy" : "+ Lên lịch"}
                </Button>
            </div>

            {isAdding && (
                <form onSubmit={handleCreateTask} className="bg-white p-6 rounded-xl border border-gray-200 shadow-lg space-y-4 animate-in slide-in-from-top duration-300">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Chọn chó</label>
                            <select
                                required
                                value={newTask.dogId}
                                onChange={(e) => setNewTask({ ...newTask, dogId: e.target.value as any })}
                                className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500"
                            >
                                <option value="">Chọn bé chó...</option>
                                {dogs?.map((dog) => (
                                    <option key={dog._id} value={dog._id}>{dog.name}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Nhiệm vụ</label>
                            <input
                                type="text"
                                placeholder="Ví dụ: Ăn sáng, Tắm rửa..."
                                required
                                value={newTask.title}
                                onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                                className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500"
                            />
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Loại chăm sóc</label>
                            <select
                                value={newTask.type}
                                onChange={(e) => setNewTask({ ...newTask, type: e.target.value })}
                                className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500"
                            >
                                {types.map((type) => (
                                    <option key={type.value} value={type.value}>{type.label}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Tần suất</label>
                            <select
                                value={newTask.frequency}
                                onChange={(e) => setNewTask({ ...newTask, frequency: e.target.value })}
                                className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500"
                            >
                                <option value="daily">Hàng ngày</option>
                                <option value="weekly">Hàng tuần</option>
                                <option value="monthly">Hàng tháng</option>
                                <option value="once">Một lần</option>
                            </select>
                        </div>
                    </div>
                    <Button
                        type="submit"
                        className="w-full"
                    >
                        Lưu nhiệm vụ
                    </Button>
                </form>
            )}

            {tasks === undefined ? (
                <div className="animate-pulse space-y-4">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="h-16 bg-gray-50 rounded-xl" />
                    ))}
                </div>
            ) : tasks.length === 0 ? (
                <div className="text-center py-12 bg-gray-50 rounded-xl border-dashed border-2 border-gray-100">
                    <p className="text-gray-500 italic">Chưa có lịch trình chăm sóc nào.</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {tasks.map((task) => (
                        <div
                            key={task._id}
                            className={`group flex items-center justify-between p-4 rounded-xl border transition-all ${task.isCompleted
                                ? "bg-gray-50 border-gray-200 opacity-75"
                                : "bg-white border-blue-100 hover:border-blue-300 shadow-sm"
                                }`}
                        >
                            <div className="flex items-center space-x-4">
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => toggleTask({ taskId: task._id })}
                                    className={`w-8 h-8 rounded-full border-2 flex items-center justify-center p-0 ${task.isCompleted
                                        ? "bg-green-500 border-green-500 text-white hover:bg-green-600 hover:text-white"
                                        : "border-gray-300 hover:border-blue-500 hover:bg-white"
                                        }`}
                                >
                                    {task.isCompleted && "✓"}
                                </Button>
                                <div>
                                    <h4 className={`font-bold ${task.isCompleted ? "text-gray-500 line-through" : "text-gray-800"}`}>
                                        {task.title}
                                    </h4>
                                    <div className="flex items-center space-x-2 mt-1">
                                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-widest ${types.find(t => t.value === task.type)?.color || "bg-gray-100 text-gray-800"
                                            }`}>
                                            {types.find(t => t.value === task.type)?.label || task.type}
                                        </span>
                                        <span className="text-[10px] text-gray-400">• {task.frequency}</span>
                                        <span className="text-[10px] text-gray-400">• Bé chó: {dogs?.find(d => d._id === task.dogId)?.name || "N/A"}</span>
                                    </div>
                                </div>
                            </div>
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => {
                                    if (confirm("Xóa nhiệm vụ này?")) deleteTask({ taskId: task._id });
                                }}
                                className="text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100"
                            >
                                ✕
                            </Button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
