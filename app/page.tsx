import React from "react";
import { getAllWeddings } from "@/data/weddings";
import { LandingView } from "@/components/sections/LandingView";

export default function HomePage() {
  const weddings = getAllWeddings();
  return <LandingView weddings={weddings} />;
}
