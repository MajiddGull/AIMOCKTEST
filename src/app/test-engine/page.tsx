import { TestEngine } from "@/components/test-engine";

export default function TestEnginePage({
  searchParams,
}: {
  searchParams?: { examType?: string };
}) {
  const examType = searchParams?.examType === "NEET" ? "NEET" : "JEE";

  return <TestEngine examType={examType} />;
}
