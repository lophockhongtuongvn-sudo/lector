import { useState } from "react";
import { Button } from "@/components/ui/button";
import { LoginForm } from "./login-form";
import { BookText, Tags, ShieldCheck } from "lucide-react";

export function LandingPage() {
    const [showLogin, setShowLogin] = useState(false);

    if (showLogin) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center py-16 px-4 bg-gray-50">
                <Button variant="ghost" className="absolute top-8 left-8" onClick={() => setShowLogin(false)}>
                    &larr; Quay lại
                </Button>
                <div className="w-full max-w-md bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
                    <div className="text-center mb-6">
                        <h2 className="text-2xl font-bold text-gray-900">Bắt đầu ngay</h2>
                        <p className="text-sm text-gray-500 mt-2">Đăng nhập hoặc đăng ký để tiếp tục</p>
                    </div>
                    <LoginForm />
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white">
            {/* Header */}
            <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex justify-between items-center">
                <div className="flex items-center gap-3 text-2xl font-bold text-gray-900 tracking-tight">
                    <div className="w-9 h-9 bg-black text-white flex items-center justify-center rounded-lg text-lg">
                        L
                    </div>
                    Lector
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="ghost" className="font-semibold text-gray-600 hover:text-black py-5 px-6" onClick={() => setShowLogin(true)}>
                        Sign In
                    </Button>
                    <Button className="bg-black text-white hover:bg-gray-800 font-semibold py-5 px-6 rounded-lg shadow-sm" onClick={() => setShowLogin(true)}>
                        Get Started
                    </Button>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 text-center">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-[3.5rem] md:text-[5.5rem] font-extrabold text-[#404452] tracking-tighter leading-[1.1] mb-8">
                        Chăm sóc cún cưng <br />
                        <span className="font-serif italic text-[#30333f] font-medium tracking-normal">dễ dàng hơn.</span>
                    </h1>
                    <p className="text-[1.15rem] text-gray-500 mb-10 max-w-2xl mx-auto leading-relaxed">
                        Lector là không gian tối giản, nhanh chóng cho các bài huấn luyện, hình ảnh,
                        và lịch trình hàng ngày. Tổ chức cuộc sống cùng thú cưng bằng sự thoải mái.
                    </p>
                    <Button
                        size="lg"
                        className="bg-[#111] text-white rounded-full px-10 py-7 text-[1.1rem] hover:bg-black shadow-2xl shadow-black/10 font-bold transition-transform hover:scale-[1.02]"
                        onClick={() => setShowLogin(true)}
                    >
                        Bắt đầu huấn luyện — Miễn phí
                    </Button>
                </div>

                {/* Features */}
                <div className="grid md:grid-cols-3 gap-6 mt-32 text-left">
                    {/* Card 1 */}
                    <div className="bg-white border border-gray-100 p-8 rounded-3xl shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:shadow-md transition-shadow">
                        <div className="w-12 h-12 bg-[#EFF6FF] text-[#3B82F6] rounded-2xl flex items-center justify-center mb-8">
                            <BookText size={24} strokeWidth={2.5} />
                        </div>
                        <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.15em] mb-4">HƯỚNG DẪN CHI TIẾT</h3>
                        <p className="text-gray-500 leading-relaxed text-[0.95rem]">
                            Kết hợp văn bản và hình ảnh để tạo ra các bài viết đẹp, nhiều ngữ cảnh cho người bạn lông xù của bạn.
                        </p>
                    </div>

                    {/* Card 2 */}
                    <div className="bg-white border border-gray-100 p-8 rounded-3xl shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:shadow-md transition-shadow">
                        <div className="w-12 h-12 bg-[#F5F3FF] text-[#8B5CF6] rounded-2xl flex items-center justify-center mb-8">
                            <Tags size={24} strokeWidth={2.5} />
                        </div>
                        <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.15em] mb-4">THEO DÕI THÔNG MINH</h3>
                        <p className="text-gray-500 leading-relaxed text-[0.95rem]">
                            Lọc và tổ chức lịch trình ngay lập tức với hệ thống thẻ đánh dấu phân loại trực quan của chúng tôi.
                        </p>
                    </div>

                    {/* Card 3 */}
                    <div className="bg-white border border-gray-100 p-8 rounded-3xl shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:shadow-md transition-shadow">
                        <div className="w-12 h-12 bg-[#ECFDF5] text-[#10B981] rounded-2xl flex items-center justify-center mb-8">
                            <ShieldCheck size={24} strokeWidth={2.5} />
                        </div>
                        <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.15em] mb-4">LƯU TRỮ AN TOÀN</h3>
                        <p className="text-gray-500 leading-relaxed text-[0.95rem]">
                            Dữ liệu của bạn. Chúng tôi sử dụng bảo mật cấp doanh nghiệp để giữ cho kỷ niệm của cún cưng an toàn.
                        </p>
                    </div>
                </div>
            </main>
        </div>
    );
}
