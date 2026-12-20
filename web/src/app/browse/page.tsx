import type { Metadata } from "next";
import BrowseClient from "@/components/BrowseClient";

export const metadata: Metadata = {
  title: "Sual bankı",
  description: "1001 sual içində axtarış, bölmə və mövzu üzrə baxış.",
};

export default function BrowsePage() {
  return <BrowseClient />;
}
