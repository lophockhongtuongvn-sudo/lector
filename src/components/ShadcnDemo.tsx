import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

export function ShadcnDemo() {
    return (
        <div className="p-8 flex justify-center">
            <Card className="w-[350px] shadow-lg border-blue-100">
                <CardHeader>
                    <CardTitle className="text-blue-600">DogGuide UI</CardTitle>
                    <CardDescription>Kiểm tra giao diện shadcn/ui đã cài đặt.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-gray-500">
                        Hệ thống shadcn/ui đã được cấu hình thành công với Tailwind CSS.
                    </p>
                </CardContent>
                <CardFooter className="flex justify-between">
                    <Button variant="outline">Hủy bỏ</Button>
                    <Button className="bg-blue-600 hover:bg-blue-700">Xác nhận</Button>
                </CardFooter>
            </Card>
        </div>
    );
}
