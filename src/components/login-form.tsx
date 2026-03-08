import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useAuthActions } from "@convex-dev/auth/react";
import { useState } from "react";
import { toast } from "sonner";

export function LoginForm({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div">) {
  const { signIn } = useAuthActions();
  const [flow, setFlow] = useState<"signIn" | "signUp">("signIn");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    const formData = new FormData(e.currentTarget);
    formData.set("flow", flow);
    void signIn("password", formData).catch((error) => {
      let toastTitle = "";
      if (error.message.includes("Invalid password")) {
        toastTitle = "Mật khẩu không đúng. Vui lòng thử lại.";
      } else {
        toastTitle =
          flow === "signIn"
            ? "Không thể đăng nhập, bạn có muốn đăng ký?"
            : "Không thể đăng ký, bạn có muốn đăng nhập?";
      }
      toast.error(toastTitle);
      setSubmitting(false);
    });
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="shadow-2xl border-zinc-800 bg-zinc-950/50 backdrop-blur-sm">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold text-white">
            {flow === "signIn" ? "Đăng Nhập" : "Đăng Ký"}
          </CardTitle>
          <CardDescription>
            {flow === "signIn"
              ? "Nhập email của bạn để truy cập tài khoản"
              : "Tình nguyện tham gia cộng đồng yêu cún ngay hôm nay"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="name@example.com"
                  required
                />
              </div>
              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="password">Mật khẩu</Label>
                </div>
                <Input id="password" name="password" type="password" required />
              </div>
              <Button type="submit" className="w-full bg-white text-black hover:bg-zinc-200 font-bold" disabled={submitting}>
                {flow === "signIn" ? "Đăng Nhập" : "Đăng Ký"}
              </Button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-2 text-muted-foreground">
                    Hoặc
                  </span>
                </div>
              </div>

              <Button
                variant="outline"
                type="button"
                className="w-full border-zinc-700 text-zinc-300 hover:bg-zinc-800 hover:text-white"
                onClick={() => void signIn("anonymous")}
              >
                Tiếp tục với khách (Ẩn danh)
              </Button>
            </div>
            <div className="mt-4 text-center text-sm">
              {flow === "signIn" ? "Chưa có tài khoản? " : "Đã có tài khoản? "}
              <button
                type="button"
                className="underline underline-offset-4 font-semibold text-zinc-300 hover:text-white"
                onClick={() => setFlow(flow === "signIn" ? "signUp" : "signIn")}
              >
                {flow === "signIn" ? "Đăng ký ngay" : "Đăng nhập ngay"}
              </button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
