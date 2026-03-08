import { mutation } from "./_generated/server";
import { v } from "convex/values";

const BREEDS = [
    "Golden Retriever", "Poodle", "Husky", "Alaska", "Corgi",
    "Shiba Inu", "Becgie", "Beagle", "Chihuahua", "Phốc Sóc",
    "Samoyed", "Bulldog", "Pitbull", "Pug", "Akita",
    "Dalmatian", "Cocker Spaniel", "Labrador", "Yorkshire Terrier", "Pomeranian"
];

const DIVERSE_TOPICS = [
    {
        title: "Kỹ thuật dạy {breed} bắt tay trong 5 phút",
        category: "basic-training",
        difficulty: "beginner",
        description: "Mẹo nhỏ giúp {breed} hiểu lệnh bắt tay nhanh chóng bằng phương pháp Clicker.",
        steps: [
            { title: "Thu hút sự chú ý", content: "Sử dụng bánh thưởng cầm trong tay và đưa sát mũi {breed}." },
            { title: "Kích thích hành vi", content: "Nâng nhẹ chân của {breed} lên và nói lệnh 'Bắt tay'." },
            { title: "Củng cố", content: "Ngay khi {breed} đặt chân vào tay bạn, hãy nhấn Clicker và thưởng ngay." }
        ]
    },
    {
        title: "Chế độ ăn Barf cho {breed}: Lợi và hại",
        category: "nutrition",
        difficulty: "advanced",
        description: "Phân tích chuyên sâu về việc cho {breed} ăn thực phẩm sống (Raw food).",
        steps: [
            { title: "Nguồn gốc thực phẩm", content: "Phải đảm bảo thịt sống cho {breed} được cấp đông ở nhiệt độ tiêu chuẩn để diệt khuẩn." },
            { title: "Cân bằng dinh dưỡng", content: "Kết hợp tỷ lệ 80% thịt, 10% xương và 10% nội tạng cho {breed}." },
            { title: "Lưu ý an toàn", content: "Thường xuyên tẩy giun định kỳ nếu bạn chọn chế độ này cho {breed}." }
        ]
    },
    {
        title: "Xử lý tình trạng {breed} sủa dai dẳng khi có khách",
        category: "behavior",
        difficulty: "intermediate",
        description: "Giải mã tâm lý tại sao {breed} lại sủa và cách điều hướng hành vi này.",
        steps: [
            { title: "Xác định nguyên nhân", content: "{breed} sủa có thể do bảo vệ lãnh thổ hoặc đơn giản là lo lắng." },
            { title: "Tạo vùng an toàn", content: "Hướng dẫn {breed} đi về thảm hoặc chuồng khi có tiếng chuông cửa." },
            { title: "Phương pháp phớt lờ", content: "Không quát mắng {breed} vì điều đó chỉ làm chúng hưng phấn và sủa to hơn." }
        ]
    },
    {
        title: "Cách nhận biết 5 dấu hiệu {breed} bị stress",
        category: "health-care",
        difficulty: "beginner",
        description: "Đừng để {breed} rơi vào tình trạng trầm cảm hoặc lo âu kéo dài.",
        steps: [
            { title: "Dấu hiệu qua đôi mắt", content: "Khi {breed} lộ lòng trắng mắt nhiều (mắt cá voi), đó là lúc chúng đang rất căng thẳng." },
            { title: "Hành vi liếm mép liên tục", content: "Nếu không phải sau khi ăn, {breed} liếm mép là để tự trấn an bản thân." },
            { title: "Rụng lông bất thường", content: "Stress làm giảm hệ miễn dịch khiến {breed} rụng lông nhiều hơn bình thường." }
        ]
    },
    {
        title: "Trò chơi phát triển trí tuệ (IQ) cho {breed}",
        category: "exercise",
        difficulty: "intermediate",
        description: "Kích thích não bộ của {breed} giúp chúng thông minh và điềm tĩnh hơn.",
        steps: [
            { title: "Trò chơi tìm kho báu", content: "Giấu bánh thưởng trong các hộp carton và để {breed} tự tìm kiếm bằng khứu giác." },
            { title: "Thử thách cốc úp", content: "Dùng 3 cái cốc, giấu mồi dưới 1 cái và hoán đổi vị trí để {breed} chọn." },
            { title: "Lệnh phân biệt đồ chơi", content: "Dạy {breed} nhớ tên từng món đồ chơi và mang về theo yêu cầu của bạn." }
        ]
    },
    {
        title: "Hướng dẫn cắt móng cho {breed} không bị chảy máu",
        category: "grooming",
        difficulty: "intermediate",
        description: "Kỹ năng cần thiết để giữ bàn chân {breed} khỏe mạnh và không làm xước sàn nhà.",
        steps: [
            { title: "Làm quen với kìm cắt", content: "Để {breed} đánh hơi kìm và thưởng cho chúng khi không tỏ ra sợ hãi." },
            { title: "Xác định phần tủy móng", content: "Chỉ cắt phần sừng trắng, tuyệt đối không cắt vào phần màu hồng/đen của {breed}." },
            { title: "Mài dũa", content: "Dùng dũa mài lại các cạnh sắc sau khi cắt để chân {breed} êm ái hơn." }
        ]
    },
    {
        title: "Các giống chó 'lai' từ {breed} đang cực hot",
        category: "puppy-care",
        difficulty: "beginner",
        description: "Khám phá thế giới đa dạng của các dòng lai có nguồn gốc từ {breed}.",
        steps: [
            { title: "Đặc điểm ngoại hình", content: "Các dòng lai thường thừa hưởng bộ lông của {breed} nhưng có kích thước nhỏ hơn." },
            { title: "Ưu thế lai", content: "Thông thường chó lai sẽ có sức đề kháng tốt hơn dòng thuần chủng {breed}." },
            { title: "Lựa chọn nơi uy tín", content: "Dù là chó lai, bạn vẫn cần biết rõ nguồn gốc bố mẹ để kiểm soát tính cách." }
        ]
    },
    {
        title: "Tại sao {breed} lại hay ăn cỏ?",
        category: "health-care",
        difficulty: "beginner",
        description: "Giải mã hành động kỳ lạ này của {breed} dưới góc nhìn y khoa.",
        steps: [
            { title: "Bổ sung chất xơ", content: "Có thể {breed} đang thiếu hụt một lượng nhỏ chất xơ trong khẩu phần ăn hàng ngày." },
            { title: "Làm sạch dạ dày", content: "{breed} ăn cỏ để gây nôn khi cảm thấy bụng không ổn hoặc có dị vật." },
            { title: "Hành vi bản năng", content: "Tổ tiên của {breed} thường ăn nội tạng của các loài ăn cỏ nên thói quen này vẫn còn." }
        ]
    },
    {
        title: "Dạy {breed} lệnh 'Đi sát chân' khi đi dạo",
        category: "basic-training",
        difficulty: "intermediate",
        description: "Giúp buổi đi dạo của bạn và {breed} trở nên thư giãn, không còn tình trạng lôi kéo.",
        steps: [
            { title: "Vị trí bắt đầu", content: "Luôn để {breed} đứng bên phía tay trái của bạn trước khi bước đi." },
            { title: "Sử dụng dây dẫn ngắn", content: "Giữ dây ngắn vừa đủ để {breed} không thể chạy quá xa nhưng vẫn thoải mái." },
            { title: "Dừng lại khi kéo", content: "Ngay khi {breed} kéo dây, hãy dừng lại và chỉ đi tiếp khi chúng quay lại nhìn bạn." }
        ]
    },
    {
        title: "Top 5 đồ chơi bền bỉ nhất cho {breed}",
        category: "exercise",
        difficulty: "beginner",
        description: "Tiết kiệm tiền mua đồ chơi mới liên tục cho dòng chó nghịch ngợm như {breed}.",
        steps: [
            { title: "Đồ chơi cao su đặc", content: "Vật liệu này cực bền, chịu được lực cắn lớn của {breed} mà không nát." },
            { title: "Đồ chơi dây thừng", content: "Vừa giúp {breed} giải trí vừa có tác dụng làm sạch cao răng tự nhiên." },
            { title: "Đồ chơi tương tác", content: "Các loại bóng có lỗ nhét thức ăn giúp {breed} bận rộn trong nhiều giờ." }
        ]
    }
];

export const seed100Guides = mutation({
    args: {},
    handler: async (ctx) => {
        let userId;
        const firstUser = await ctx.db.query("users").first();

        if (firstUser) {
            userId = firstUser._id;
        } else {
            userId = await ctx.db.insert("users", {
                name: "Hệ thống Lector",
                email: "system@lector.app",
            });
        }

        // Clean up existing guides to avoid confusion (optional, but requested 100 articles)
        const oldGuides = await ctx.db.query("guides").take(1500);
        for (const guide of oldGuides) {
            await ctx.db.delete(guide._id);
        }

        let count = 0;
        const selectedBreeds = BREEDS.slice(0, 10); // Use 10 breeds

        for (const breed of selectedBreeds) {
            for (const topicTemplate of DIVERSE_TOPICS) {
                const title = topicTemplate.title.replace(/{breed}/g, breed);
                const description = topicTemplate.description.replace(/{breed}/g, breed);
                const steps = topicTemplate.steps.map(s => ({
                    title: s.title.replace(/{breed}/g, breed),
                    content: s.content.replace(/{breed}/g, breed)
                }));

                await ctx.db.insert("guides", {
                    title,
                    description,
                    category: topicTemplate.category,
                    difficulty: topicTemplate.difficulty,
                    authorId: userId,
                    authorName: "Chuyên gia Thú cưng",
                    steps,
                    tags: [breed.toLowerCase(), topicTemplate.category],
                    viewCount: Math.floor(Math.random() * 200),
                    averageRating: 4.2 + Math.random() * 0.7,
                    ratingCount: Math.floor(Math.random() * 30),
                    totalRatingPoints: 0,
                    isPro: Math.random() > 0.9,
                    createdAt: Date.now() - Math.floor(Math.random() * 5000000),
                    updatedAt: Date.now(),
                });
                count++;
            }
        }
        return `Successfully seeded ${count} high-quality unique guides!`;
    }
});
const DOG_NAMES = [
    "Lu", "Mực", "Vàng", "Bông", "Kem", "Bơ", "Xúc Xích", "Đậu Đậu", "Mochi", "Su",
    "Max", "Bella", "Charlie", "Luna", "Cooper", "Daisy", "Milo", "Lucy", "Rocky", "Sadie",
    "Nâu", "Khoai", "Bắp", "Gấu", "Tí", "Tèo", "Na", "Bi", "Bầu", "Bé",
    "Rex", "Buddy", "Jack", "Toby", "Cody", "Buster", "Duke", "Bentley", "Bear", "Tucker",
    "Bánh Bao", "Há Cảo", "Bún", "Phở", "Nem", "Chả", "Cơm", "Xôi", "Mì", "Khô"
];

export const seed50Dogs = mutation({
    args: {},
    handler: async (ctx) => {
        let userId;
        const systemUser = await ctx.db.query("users").filter(q => q.eq(q.field("email"), "system_dogs@lector.app")).first();

        if (systemUser) {
            userId = systemUser._id;
        } else {
            userId = await ctx.db.insert("users", {
                name: "Cộng đồng Yêu Cún",
                email: "system_dogs@lector.app",
            });
        }

        let count = 0;
        for (let i = 0; i < 50; i++) {
            const name = DOG_NAMES[i % DOG_NAMES.length] + (i >= DOG_NAMES.length ? ` ${Math.floor(i / DOG_NAMES.length) + 1}` : "");
            const breed = BREEDS[Math.floor(Math.random() * BREEDS.length)];
            const age = Math.floor(Math.random() * 12) + 1;
            const points = Math.floor(Math.random() * 950) + 50; // 50 to 1000 points
            const league = Math.floor(i / 5); // Distribute across leagues (5 dogs per league for 10 leagues)

            await ctx.db.insert("dogs", {
                name,
                breed,
                age,
                ownerId: userId,
                points,
                league: league > 9 ? 9 : league,
                bio: `Một chú chó ${breed} cực kỳ năng động và ham học hỏi!`,
                createdAt: Date.now() - Math.floor(Math.random() * 1000000000),
            });
            count++;
        }
        return `Successfully seeded ${count} dogs across all leagues!`;
    }
});

const QUIZ_TOPICS = [
    { title: "Hiểu về khẩu phần ăn của {breed}", desc: "Những thức ăn nên và không nên cho {breed} ăn hàng ngày." },
    { title: "Ngôn ngữ cơ thể {breed}", desc: "Nhận biết các dấu hiệu vui, buồn, sợ hãi từ {breed} nhà bạn." },
    { title: "Bài tập sức khỏe cho {breed}", desc: "Kiểm tra kiến thức về nhu cầu vận động của giống {breed}." },
    { title: "Huấn luyện vâng lời {breed}", desc: "Phương pháp tốt nhất để đào tạo {breed} tuân thủ lệnh cơ bản." },
    { title: "Chăm sóc lông {breed} mùa rụng", desc: "Bí quyết giữ nhà cửa sạch sẽ khi nuôi {breed}." },
    { title: "Phòng bệnh phổ biến ở {breed}", desc: "Những rủi ro sức khỏe đặc trưng của giống r{breed}." }
];

const RANDOM_QUESTIONS = [
    { text: "Nhiệt độ cơ thể bình thường của chó là bao nhiêu?", options: ["37.0 - 38.0°C", "38.3 - 39.2°C", "36.5 - 37.5°C", "39.5 - 40.5°C"], ans: 1, exp: "Nhiệt độ cơ thể chó cao hơn người một chút, trung bình từ 38.3 đến 39.2 độ C." },
    { text: "Chó tiết mồ hôi chủ yếu qua đâu?", options: ["Lưỡi", "Miệng", "Đệm bàn chân", "Da"], ans: 2, exp: "Chó làm mát cơ thể bằng cách thở hổn hển, nhưng tuyến mồ hôi thực sự nằm ở đệm bàn chân của chúng." },
    { text: "Giác quan nào của chó phát triển mạnh nhất?", options: ["Thị giác", "Thính giác", "Khứu giác", "Vị giác"], ans: 2, exp: "Khứu giác của chó nhạy cảm hơn con người từ 10.000 đến 100.000 lần." },
    { text: "Có nên dùng dầu gội của người để tắm cho chó không?", options: ["Có, rất tốt", "Không bao giờ", "Thỉnh thoảng dùng tạm", "Tùy loại dầu gội"], ans: 1, exp: "Da chó có độ pH khác da người. Dầu gội người có thể gây kích ứng và làm hỏng lớp dầu tự nhiên trên lông chó." },
    { text: "Trái cây nào sau đây an toàn cho chó?", options: ["Táo (bỏ hạt)", "Nho", "Bơ", "Cherry"], ans: 0, exp: "Táo không hạt rất tốt cho chó, trong khi nho, bơ và cherry lại chứa các chất độc hại với chúng." },
    { text: "Tại sao nên tiêm phòng dại định kỳ cho chó?", options: ["Để lông đẹp hơn", "Vì quy định bắt buộc của thú y", "Bảo vệ chó và cộng đồng khỏi bệnh tử vong", "Giúp chó ăn ngoan hơn"], ans: 2, exp: "Dại là căn bệnh vô phương cứu chữa và có thể lây sang người, tiêm phòng dại là bắt buộc." }
];

export const seed50Quizzes = mutation({
    args: {},
    handler: async (ctx) => {
        let userId;
        const systemUser = await ctx.db.query("users").filter(q => q.eq(q.field("email"), "system_quizzes@lector.app")).first();

        if (systemUser) {
            userId = systemUser._id;
        } else {
            userId = await ctx.db.insert("users", {
                name: "Quiz Master Lector",
                email: "system_quizzes@lector.app",
            });
        }

        let count = 0;
        for (let i = 0; i < 50; i++) {
            const breed = BREEDS[Math.floor(Math.random() * BREEDS.length)];
            const topic = QUIZ_TOPICS[Math.floor(Math.random() * QUIZ_TOPICS.length)];
            const title = topic.title.replace(/{breed}/g, breed);
            if (i > 10) { title.concat(` - Cấp độ ${Math.floor(i / 10)}`) }

            const description = topic.desc.replace(/{breed}/g, breed);

            // Generate 3-5 random questions from the pool
            const numQuestions = Math.floor(Math.random() * 3) + 3;
            const shuffledQuestions = [...RANDOM_QUESTIONS].sort(() => 0.5 - Math.random());
            const selectedQuestions = shuffledQuestions.slice(0, numQuestions).map(q => ({
                text: q.text,
                options: q.options,
                correctAnswerIndex: q.ans,
                explanation: q.exp,
            }));

            await ctx.db.insert("quizzes", {
                title: i === 0 ? "Quiz Test Sơ Cấp (Ví dụ)" : `${title} (${i})`,
                description,
                authorId: userId,
                authorName: "Quiz Master",
                questions: selectedQuestions,
                createdAt: Date.now() - Math.floor(Math.random() * 500000000),
            });
            count++;
        }
        return `Successfully seeded ${count} quizzes!`;
    }
});
