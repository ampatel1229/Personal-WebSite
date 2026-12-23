import { readContent } from "@/lib/store";
import Portfolio from "@/components/Portfolio";
import { existsSync } from "node:fs";
export const dynamic = "force-dynamic";
export default async function Home() {
  const resume = "/resume/Aman-Patel-Resume.pdf";
  return (
    <Portfolio
      data={await readContent()}
      resume={
        process.env.VERCEL || existsSync(process.cwd() + "/public" + resume)
          ? resume
          : ""
      }
    />
  );
}
