"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { login, loggedIn, endSession } from "@/lib/auth";
import { schema } from "@/lib/schema";
import { saveContent } from "@/lib/store";
export async function signIn(data: FormData) {
  let ok = false;
  try {
    ok = await login(
      String(data.get("username")),
      String(data.get("password")),
    );
  } catch {}
  redirect(ok ? "/admin" : "/admin?failed=1");
}
export async function logout() {
  await endSession();
  redirect("/admin");
}
export async function publish(draft: unknown) {
  if (!(await loggedIn()))
    return "Session expired. Sign in again in another tab, then retry.";
  const result = schema.safeParse(draft);
  if (!result.success) {
    const issue = result.error.issues[0];
    return (
      issue.path.map((p) => (typeof p === "number" ? p + 1 : p)).join(" → ") +
      " — " +
      issue.message
    );
  }
  try {
    await saveContent(result.data);
  } catch {
    return "Couldn’t save. Check the storage configuration and try again.";
  }
  revalidatePath("/");
  return "";
}
