import type { Metadata } from "next";
import ExamClient from "@/components/ExamClient";

export const metadata: Metadata = {
  title: "İmtahan",
  description:
    "Bölmələr üzrə öyrənmə və imtahan rejimində sınaq testləri.",
};

export default function ExamPage() {
  return <ExamClient />;
}
