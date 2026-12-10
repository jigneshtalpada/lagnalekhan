import type { Metadata } from "next";
import { BuilderView } from "@/components/sections/BuilderView";

export const metadata: Metadata = {
  title: "લાઇવ કંકોત્રી બનાવી જુઓ • લગ્નલેખન",
  description: "તમારી વિગતો ભરીને ૭ ગુજરાતી થીમમાં લાઇવ લગ્ન કંકોત્રી પ્રિવ્યૂ બનાવો.",
};

export default function CreateInvitationPage() {
  return <BuilderView />;
}
