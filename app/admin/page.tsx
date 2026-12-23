import Link from "next/link";
import { loggedIn, configured } from "@/lib/auth";
import { readContent } from "@/lib/store";
import { signIn } from "./actions";
import Editor from "./Editor";
import { ArrowLeft, LockKeyhole } from "lucide-react";
import "./admin.css";
export const metadata = {
  title: "Portfolio editor",
  robots: { index: false, follow: false },
};
export default async function Admin({
  searchParams,
}: {
  searchParams: Promise<{ failed?: string }>;
}) {
  if (await loggedIn()) return <Editor initial={await readContent()} />;
  const { failed } = await searchParams;
  return (
    <main className="admin grid place-items-center min-h-svh p-5">
      <form action={signIn} className="login grid gap-5">
        <Link href="/" className="textlink">
          <ArrowLeft />
          Portfolio
        </Link>
        <LockKeyhole className="text-blue-400 mt-5" />
        <h1 className="text-4xl">Admin sign in</h1>
        {configured ? (
          <>
            <label>
              Username
              <input name="username" autoComplete="username" required />
            </label>
            <label>
              Password
              <input
                name="password"
                type="password"
                autoComplete="current-password"
                required
                maxLength={512}
              />
            </label>
            {failed && (
              <p role="alert">
                Sign in failed. Check your credentials or wait five minutes
                after repeated attempts.
              </p>
            )}
            <button className="btn primary">Sign in</button>
          </>
        ) : (
          <p>
            Editor setup is incomplete. Check the server configuration in the
            README.
          </p>
        )}
      </form>
    </main>
  );
}
