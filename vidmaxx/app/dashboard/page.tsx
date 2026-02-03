import { syncUser } from "@/lib/users";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
    const user = await syncUser();

    if (!user) {
        redirect("/sign-in");
    }

    return (
        <div className="flex min-h-screen flex-col items-center justify-center p-24">
            <h1 className="text-4xl font-bold mb-8">Dashboard</h1>
            <p className="text-xl">Welcome, {user.firstName}!</p>
        </div>
    );
}
