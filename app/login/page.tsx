import { LoginPicker } from "@/components/login-picker";
import { listUsers } from "@/lib/users-repo";

export default function LoginPage() {
  const users = listUsers();

  return (
    <main className="flex min-h-screen flex-col items-center gap-6 p-16">
      <h1 className="text-2xl font-semibold">Log in</h1>
      <p className="text-sm text-muted-foreground">Pick a user to review games as.</p>
      <LoginPicker users={users} />
    </main>
  );
}
