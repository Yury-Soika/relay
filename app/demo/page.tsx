import type { Metadata } from "next";
import { OperationsDemo } from "../components/OperationsDemo";

export const metadata: Metadata = {
  title: "Interactive operations demo",
  description: "Explore Relay's fictional seeded workflow for AI-assisted request structuring, approval, and routing.",
  robots: { index: false, follow: false },
};

export default function DemoPage() {
  return <OperationsDemo />;
}
