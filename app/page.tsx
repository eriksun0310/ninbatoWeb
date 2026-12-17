import type { Metadata } from "next";
import Link from "next/link";
import LearningMapLink from "./learning-map-link";

export const metadata: Metadata = {
  title: "忍者信鴿 Ninbato - 日文學習 App",
  description:
    "忍者信鴿（Ninbato）是 PTalk 的日文學習 App。前往 App 介紹與下載，或查看隱私權政策。",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main className="flex-1 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-6 text-3xl font-bold text-primary">
          忍者信鴿 Ninbato
        </h1>
        <p className="mb-6 leading-relaxed">
          忍者信鴿（Ninbato / にんばと）是 PTalk 的日文學習 App。
        </p>
        <ul className="ml-4 list-disc space-y-3 leading-relaxed">
          <li>
            <LearningMapLink />
          </li>
          <li>
            <Link
              href="/privacy"
              className="text-primary underline hover:text-primary/80"
            >
              隱私權政策
            </Link>
          </li>
        </ul>
      </div>
    </main>
  );
}
