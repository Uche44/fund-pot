"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Copy, Share2 } from "lucide-react";

const InvitePage = () => {
  const router = useRouter();
  const [potId] = useState("0x1234...ABCD");
  const [copied, setCopied] = useState(false);

  const inviteLink = `${process.env.NEXT_PUBLIC_APP_URL}/pot/${potId}`;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(inviteLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleEmbed = () => {
    router.push(`/embed/${potId}`);
  };

  return (
    <div className="fixed inset-0 min-h-screen bg-gradient-to-b text-white flex items-center justify-center p-6">
      <Card className="w-full max-w-lg bg-gray-800/80 backdrop-blur-md rounded-2xl shadow-xl border border-gray-700">
        <CardContent className="p-6 space-y-6">
          <h1 className="text-2xl font-bold text-center">Invite Friends</h1>
          <p className="text-gray-300 text-center">
            Share your savings pot with friends. They can join without switching
            wallets.
          </p>

          <div className="bg-gray-900 rounded-xl p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="truncate text-gray-400">{inviteLink}</span>
              <Button
                onClick={handleCopy}
                variant="outline"
                className="flex items-center gap-2"
              >
                <Copy className="h-4 w-4" />
                {copied ? "Copied!" : "Copy"}
              </Button>
            </div>
            <Button
              onClick={handleEmbed}
              className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500"
            >
              <Share2 className="h-4 w-4" />
              Embed Progress Widget
            </Button>
          </div>

          <p className="text-sm text-gray-400 text-center">
            The progress widget can be embedded in Farcaster posts or Base feed.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default InvitePage;
