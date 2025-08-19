// app/embed/[potId]/page.tsx
"use client";
import { useParams } from "next/navigation";

export default function EmbedPage() {
  const { potId } = useParams();
  return (
    <div>
      <h1>Embed Progress Widget</h1>
      <p>Pot ID: {potId}</p>
      {/* Add your widget code here */}
    </div>
  );
}
