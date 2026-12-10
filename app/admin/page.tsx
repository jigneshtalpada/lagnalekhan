import type { Metadata } from "next";
import { getAllWeddings } from "@/data/weddings";
import { AdminDashboardView } from "@/components/sections/AdminDashboardView";

export const metadata: Metadata = {
  title: "યજમાન હાજરી ડેશબોર્ડ • લગ્નલેખન",
  description: "મહેમાનોની હાજરીની ગણતરી, મહેમાન લિંક અને Excel CSV એક્સપોર્ટ.",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  const weddings = getAllWeddings();
  return <AdminDashboardView weddings={weddings} />;
}
