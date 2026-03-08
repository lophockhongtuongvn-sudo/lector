import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Id } from "../../convex/_generated/dataModel";
import { toast } from "sonner";
import { Plus, Trash2, ArrowLeft, Play, LayoutList } from "lucide-react";

export function DogQuiz() {
    const [view, setView] = useState<"list" | "create" | "play">("list");
    const [selectedQuizId, setSelectedQuizId] = useState<Id<"quizzes"> | null>(null);

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            {view === "list" && (
                <QuizList
                    onPlay={(id) => { setSelectedQuizId(id); setView("play"); }}
                    onCreate={() => setView("create")}
                />
            )}
            {view === "create" && (
                <QuizCreator
                    onBack={() => setView("list")}
                    onSuccess={() => setView("list")}
                />
            )}
            {view === "play" && selectedQuizId && (
                <QuizPlayer
                    quizId={selectedQuizId}
                    onBack={() => { setView("list"); setSelectedQuizId(null); }}
                />
            )}
        </div>
    );
}

function QuizList({ onPlay, onCreate }: { onPlay: (id: Id<"quizzes">) => void, onCreate: () => void }) {
    const quizzes = useQuery(api.quizzes.getQuizzes);

    return (
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">Thử thách Quiz</h2>
                    <p className="text-gray-500">Khám phá và tham gia các bài Quiz để kiểm tra kiến thức về cún cưng của bạn.</p>
                </div>
                <div className="flex gap-3">
                    <Button
                        onClick={() => {
                            if (quizzes && quizzes.length > 0) {
                                const randomIndex = Math.floor(Math.random() * quizzes.length);
                                onPlay(quizzes[randomIndex]._id);
                            } else {
                                toast.error("Chưa có bài Quiz nào để chơi ngẫu nhiên");
                            }
                        }}
                        variant="outline"
                        className="font-bold px-6 py-6 rounded-xl flex items-center gap-2 border-gray-200 text-gray-700 hover:bg-gray-50"
                    >
                        🎲 Chơi ngẫu nhiên
                    </Button>
                    <Button onClick={onCreate} className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-6 rounded-xl flex items-center gap-2">
                        <Plus size={20} />
                        Tạo Quiz mới
                    </Button>
                </div>
            </div>

            {quizzes === undefined ? (
                <div className="text-center py-12 text-gray-500">Đang tải danh sách Quiz...</div>
            ) : quizzes.length === 0 ? (
                <div className="text-center py-12 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                    <LayoutList size={48} className="mx-auto text-gray-400 mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Chưa có Quiz nào</h3>
                    <p className="text-gray-500 mb-6">Hãy là người đầu tiên tạo một bài Quiz thú vị!</p>
                    <Button onClick={onCreate} variant="outline" className="border-blue-200 text-blue-600 hover:bg-blue-50">
                        Tạo Quiz ngay
                    </Button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {quizzes.map((quiz) => (
                        <div key={quiz._id} className="border border-gray-100 rounded-2xl p-6 hover:shadow-md transition-shadow bg-gray-50 flex flex-col justify-between">
                            <div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-1">{quiz.title}</h3>
                                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{quiz.description}</p>
                                <div className="text-sm font-semibold text-gray-400 mb-6 flex items-center gap-2">
                                    <span className="bg-gray-200 px-2 py-1 rounded-md text-gray-600">{quiz.questions.length} câu hỏi</span>
                                    <span>•</span>
                                    <span>Bởi {quiz.authorName}</span>
                                </div>
                            </div>
                            <Button onClick={() => onPlay(quiz._id)} className="w-full bg-black text-white hover:bg-gray-800 rounded-xl py-6 flex items-center gap-2 font-bold">
                                <Play size={18} fill="currentColor" />
                                Làm bài ngay
                            </Button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

function QuizCreator({ onBack, onSuccess }: { onBack: () => void, onSuccess: () => void }) {
    const createQuizMutation = useMutation(api.quizzes.createQuiz);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [questions, setQuestions] = useState([
        { text: "", options: ["", "", "", ""], correctAnswerIndex: 0, explanation: "" }
    ]);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleAddQuestion = () => {
        setQuestions([...questions, { text: "", options: ["", "", "", ""], correctAnswerIndex: 0, explanation: "" }]);
    };

    const handleRemoveQuestion = (index: number) => {
        if (questions.length === 1) return;
        const newQuestions = [...questions];
        newQuestions.splice(index, 1);
        setQuestions(newQuestions);
    };

    const handleQuestionChange = (index: number, field: string, value: any) => {
        const newQuestions = [...questions];
        (newQuestions[index] as any)[field] = value;
        setQuestions(newQuestions);
    };

    const handleOptionChange = (qIndex: number, optIndex: number, value: string) => {
        const newQuestions = [...questions];
        newQuestions[qIndex].options[optIndex] = value;
        setQuestions(newQuestions);
    };

    const handleSubmit = async () => {
        if (!title.trim() || !description.trim()) {
            toast.error("Vui lòng nhập tên và mô tả cho Quiz");
            return;
        }

        for (const [i, q] of questions.entries()) {
            if (!q.text.trim()) {
                toast.error(`Câu hỏi ${i + 1} không được để trống tiêu đề`);
                return;
            }
            for (const [j, opt] of q.options.entries()) {
                if (!opt.trim()) {
                    toast.error(`Tùy chọn ${j + 1} của câu hỏi ${i + 1} không được để trống`);
                    return;
                }
            }
            if (!q.explanation.trim()) {
                toast.error(`Vui lòng nhập giải thích cho câu hỏi ${i + 1}`);
                return;
            }
        }

        setIsSubmitting(true);
        try {
            await createQuizMutation({
                title,
                description,
                questions,
            });
            toast.success("Tạo Quiz thành công!");
            onSuccess();
        } catch (e: any) {
            toast.error(e.message || "Có lỗi xảy ra khi tạo Quiz");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
            <Button variant="ghost" onClick={onBack} className="mb-6 -ml-4 flex items-center gap-2 text-gray-500 hover:text-black">
                <ArrowLeft size={20} /> Quay lại
            </Button>

            <h2 className="text-3xl font-bold text-gray-900 mb-8">Tạo Quiz Mới</h2>

            <div className="space-y-6 mb-12 bg-gray-50 p-6 rounded-2xl border border-gray-100">
                <div className="space-y-2">
                    <Label htmlFor="quiz-title" className="text-gray-700 font-bold">Tên Quiz</Label>
                    <Input
                        id="quiz-title"
                        placeholder="Ví dụ: Kiểm tra kiến thức thức ăn dinh dưỡng cho chó"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="text-lg py-6 bg-white"
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="quiz-desc" className="text-gray-700 font-bold">Mô tả ngắn</Label>
                    <Input
                        id="quiz-desc"
                        placeholder="Nhập mô tả về nội dung của quiz này..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="bg-white"
                    />
                </div>
            </div>

            <div className="space-y-8">
                {questions.map((q, qIndex) => (
                    <div key={qIndex} className="p-6 border-2 border-gray-100 rounded-2xl relative bg-white">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold text-blue-600">Câu hỏi {qIndex + 1}</h3>
                            {questions.length > 1 && (
                                <Button variant="ghost" size="icon" onClick={() => handleRemoveQuestion(qIndex)} className="text-red-500 hover:bg-red-50 hover:text-red-700">
                                    <Trash2 size={20} />
                                </Button>
                            )}
                        </div>

                        <div className="space-y-6">
                            <div className="space-y-2">
                                <Label className="text-gray-700 font-semibold">Nội dung câu hỏi</Label>
                                <Input
                                    placeholder="Nhập nội dung câu hỏi..."
                                    value={q.text}
                                    onChange={(e) => handleQuestionChange(qIndex, "text", e.target.value)}
                                />
                            </div>

                            <div className="space-y-3">
                                <Label className="text-gray-700 font-semibold">Các lựa chọn (Chọn 1 đáp án đúng nhất)</Label>
                                {q.options.map((opt, optIndex) => (
                                    <div key={optIndex} className="flex items-center gap-3">
                                        <input
                                            type="radio"
                                            name={`correct-${qIndex}`}
                                            checked={q.correctAnswerIndex === optIndex}
                                            onChange={() => handleQuestionChange(qIndex, "correctAnswerIndex", optIndex)}
                                            className="w-5 h-5 text-blue-600 focus:ring-blue-500"
                                        />
                                        <Input
                                            placeholder={`Lựa chọn ${optIndex + 1}`}
                                            value={opt}
                                            onChange={(e) => handleOptionChange(qIndex, optIndex, e.target.value)}
                                            className={q.correctAnswerIndex === optIndex ? "border-green-400 bg-green-50" : ""}
                                        />
                                    </div>
                                ))}
                            </div>

                            <div className="space-y-2">
                                <Label className="text-gray-700 font-semibold">Giải thích đáp án (Hiển thị khi người dùng chọn xong)</Label>
                                <Input
                                    placeholder="Tại sao đáp án này là đúng?"
                                    value={q.explanation}
                                    onChange={(e) => handleQuestionChange(qIndex, "explanation", e.target.value)}
                                />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <Button onClick={handleAddQuestion} variant="outline" className="w-full mt-6 py-6 border-dashed border-2 border-gray-300 text-gray-500 hover:text-blue-600 hover:border-blue-400 font-bold bg-transparent">
                <Plus size={20} className="mr-2" /> Thêm câu hỏi
            </Button>

            <div className="mt-12 flex justify-end gap-4 border-t border-gray-100 pt-8">
                <Button variant="ghost" onClick={onBack} className="py-6 px-8 font-bold text-gray-500">
                    Từ chối
                </Button>
                <Button onClick={handleSubmit} disabled={isSubmitting} className="py-6 px-12 bg-black hover:bg-gray-800 text-white font-bold text-lg rounded-full">
                    {isSubmitting ? "Đang lưu..." : "Lưu Quiz"}
                </Button>
            </div>
        </div>
    );
}

function QuizPlayer({ quizId, onBack }: { quizId: Id<"quizzes">, onBack: () => void }) {
    const quiz = useQuery(api.quizzes.getQuiz, { id: quizId });
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedOptionIndex, setSelectedOptionIndex] = useState<number | null>(null);
    const [isAnswerChecked, setIsAnswerChecked] = useState(false);
    const [score, setScore] = useState(0);
    const [isQuizFinished, setIsQuizFinished] = useState(false);

    if (quiz === undefined) return <div className="text-center py-12">Đang tải Quiz...</div>;
    if (quiz === null) return <div className="text-center py-12">Không tìm thấy bài Quiz này.</div>;

    const questions = quiz.questions;

    if (!questions || questions.length === 0) {
        return (
            <div className="bg-white rounded-3xl p-8 text-center">
                <p className="text-gray-500 mb-4">Quiz này chưa có câu hỏi nào.</p>
                <Button onClick={onBack}>Quay lại</Button>
            </div>
        );
    }

    const currentQuestion = questions[currentQuestionIndex];

    const handleOptionClick = (index: number) => {
        if (isAnswerChecked) return;
        setSelectedOptionIndex(index);
    };

    const handleCheckAnswer = () => {
        if (selectedOptionIndex === null) return;

        setIsAnswerChecked(true);
        if (selectedOptionIndex === currentQuestion.correctAnswerIndex) {
            setScore(score + 1);
        }
    };

    const handleNextQuestion = () => {
        setIsAnswerChecked(false);
        setSelectedOptionIndex(null);

        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
        } else {
            setIsQuizFinished(true);
        }
    };

    const handleRetry = () => {
        setCurrentQuestionIndex(0);
        setSelectedOptionIndex(null);
        setIsAnswerChecked(false);
        setScore(0);
        setIsQuizFinished(false);
    };

    if (isQuizFinished) {
        return (
            <div className="max-w-2xl mx-auto py-12 px-4 shadow-xl bg-white rounded-3xl text-center border border-gray-100">
                <h2 className="text-4xl font-bold text-gray-900 mb-6">Hoàn Thành! 🎉</h2>
                <h3 className="text-xl text-gray-600 mb-8">{quiz.title}</h3>
                <div className="text-2xl mb-8">
                    Điểm của bạn: <span className="font-bold text-blue-600">{score} / {questions.length}</span>
                </div>

                {score === questions.length ? (
                    <p className="text-lg text-green-600 font-semibold mb-8">Tuyệt vời! Bạn trả lời đúng tất cả!</p>
                ) : score >= questions.length / 2 ? (
                    <p className="text-lg text-yellow-600 font-semibold mb-8">Khá lắm! Bạn đã làm rất tốt.</p>
                ) : (
                    <p className="text-lg text-gray-600 font-semibold mb-8">Không sao, hãy thử lại để cải thiện điểm số nhé!</p>
                )}

                <div className="flex justify-center gap-4">
                    <Button onClick={onBack} variant="outline" size="lg" className="font-bold px-8 py-6 rounded-full border-gray-300">
                        Danh sách Quiz
                    </Button>
                    <Button onClick={handleRetry} size="lg" className="font-bold px-8 py-6 rounded-full bg-blue-600 text-white">
                        Làm lại Quiz
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto py-4">
            <Button variant="ghost" onClick={onBack} className="mb-4 flex items-center gap-2 text-gray-500 hover:text-black hover:bg-transparent -ml-2">
                <ArrowLeft size={20} /> Danh sách Quiz
            </Button>

            <div className="bg-white rounded-3xl p-8 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-100">
                <div className="mb-8 flex justify-between items-end">
                    <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">
                        Câu hỏi {currentQuestionIndex + 1} / {questions.length}
                    </span>
                    <span className="text-sm font-semibold px-4 py-1.5 bg-blue-50 text-blue-600 rounded-full border border-blue-100">
                        Điểm: {score}
                    </span>
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-8 leading-tight">
                    {currentQuestion.text}
                </h3>

                <div className="space-y-4 mb-8">
                    {currentQuestion.options.map((option, index) => {
                        let buttonClass = "w-full justify-start text-left text-lg py-8 px-6 border-2 font-medium break-words h-auto whitespace-normal rounded-2xl transition-all ";

                        if (!isAnswerChecked) {
                            buttonClass += selectedOptionIndex === index
                                ? "border-blue-600 bg-blue-50 text-blue-700 shadow-sm"
                                : "border-gray-100 hover:border-blue-200 hover:bg-gray-50 text-gray-700 hover:shadow-sm";
                        } else {
                            if (index === currentQuestion.correctAnswerIndex) {
                                buttonClass += "border-green-500 bg-green-50 text-green-800 scale-[1.02] shadow-sm"; // Correct answer
                            } else if (index === selectedOptionIndex) {
                                buttonClass += "border-red-500 bg-red-50 text-red-800"; // Incorrect selected answer
                            } else {
                                buttonClass += "border-gray-100 text-gray-400 opacity-40"; // Unselected answers fade 
                            }
                        }

                        return (
                            <Button
                                key={index}
                                variant="outline"
                                className={buttonClass}
                                onClick={() => handleOptionClick(index)}
                            >
                                {option}
                            </Button>
                        );
                    })}
                </div>

                {isAnswerChecked && (
                    <div className={`p-6 rounded-2xl mb-8 flex items-start gap-4 ${selectedOptionIndex === currentQuestion.correctAnswerIndex ? 'bg-green-50 border border-green-100' : 'bg-red-50 border border-red-100'}`}>
                        <div className="mt-1">
                            {selectedOptionIndex === currentQuestion.correctAnswerIndex ? '🎉' : '😅'}
                        </div>
                        <div>
                            <h4 className={`font-bold text-lg mb-1 ${selectedOptionIndex === currentQuestion.correctAnswerIndex ? 'text-green-800' : 'text-red-800'}`}>
                                {selectedOptionIndex === currentQuestion.correctAnswerIndex ? 'Chính xác!' : 'Chưa chính xác!'}
                            </h4>
                            <p className="text-gray-700 leading-relaxed text-sm">{currentQuestion.explanation}</p>
                        </div>
                    </div>
                )}

                <div className="flex justify-end mt-4">
                    {!isAnswerChecked ? (
                        <Button
                            onClick={handleCheckAnswer}
                            disabled={selectedOptionIndex === null}
                            size="lg"
                            className="px-8 py-6 text-lg font-bold rounded-full w-full sm:w-auto shadow-md transition-transform hover:scale-[1.02] disabled:hover:scale-100"
                        >
                            Kiểm tra đáp án
                        </Button>
                    ) : (
                        <Button
                            onClick={handleNextQuestion}
                            size="lg"
                            className="px-8 py-6 text-lg font-bold rounded-full w-full sm:w-auto bg-black text-white hover:bg-gray-800 shadow-md transition-transform hover:scale-[1.02]"
                        >
                            {currentQuestionIndex < questions.length - 1 ? 'Câu tiếp theo' : 'Xem kết quả'}
                        </Button>
                    )}
                </div>
            </div>
        </div>
    );
}
