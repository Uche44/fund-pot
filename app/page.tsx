// "use client";

// import {
//   useMiniKit,
//   useAddFrame,
//   useOpenUrl,
// } from "@coinbase/onchainkit/minikit";
// import {
//   Name,
//   Identity,
//   Address,
//   Avatar,
//   EthBalance,
// } from "@coinbase/onchainkit/identity";
// import {
//   ConnectWallet,
//   Wallet,
//   WalletDropdown,
//   WalletDropdownDisconnect,
// } from "@coinbase/onchainkit/wallet";
// import { useEffect, useMemo, useState, useCallback } from "react";
// import { Button } from "./components/DemoComponents";
// import { Icon } from "./components/DemoComponents";
// import { Home } from "./components/DemoComponents";
// import { Features } from "./components/DemoComponents";

// export default function App() {
//   const { setFrameReady, isFrameReady, context } = useMiniKit();
//   const [frameAdded, setFrameAdded] = useState(false);
//   const [activeTab, setActiveTab] = useState("home");

//   const addFrame = useAddFrame();
//   const openUrl = useOpenUrl();

//   useEffect(() => {
//     if (!isFrameReady) {
//       setFrameReady();
//     }
//   }, [setFrameReady, isFrameReady]);

//   const handleAddFrame = useCallback(async () => {
//     const frameAdded = await addFrame();
//     setFrameAdded(Boolean(frameAdded));
//   }, [addFrame]);

//   const saveFrameButton = useMemo(() => {
//     if (context && !context.client.added) {
//       return (
//         <Button
//           variant="ghost"
//           size="sm"
//           onClick={handleAddFrame}
//           className="text-[var(--app-accent)] p-4"
//           icon={<Icon name="plus" size="sm" />}
//         >
//           Save Frame
//         </Button>
//       );
//     }

//     if (frameAdded) {
//       return (
//         <div className="flex items-center space-x-1 text-sm font-medium text-[#0052FF] animate-fade-out">
//           <Icon name="check" size="sm" className="text-[#0052FF]" />
//           <span>Saved</span>
//         </div>
//       );
//     }

//     return null;
//   }, [context, frameAdded, handleAddFrame]);

//   return (
//     <div className="flex flex-col min-h-screen font-sans text-[var(--app-foreground)] mini-app-theme from-[var(--app-background)] to-[var(--app-gray)]">
//       <div className="w-full max-w-md mx-auto px-4 py-3">
//         <header className="flex justify-between items-center mb-3 h-11">
//           <div>
//             <div className="flex items-center space-x-2">
//               <Wallet className="z-10">
//                 <ConnectWallet>
//                   <Name className="text-inherit" />
//                 </ConnectWallet>
//                 <WalletDropdown>
//                   <Identity className="px-4 pt-3 pb-2" hasCopyAddressOnClick>
//                     <Avatar />
//                     <Name />
//                     <Address />
//                     <EthBalance />
//                   </Identity>
//                   <WalletDropdownDisconnect />
//                 </WalletDropdown>
//               </Wallet>
//             </div>
//           </div>
//           <div>{saveFrameButton}</div>
//         </header>

//         <main className="flex-1">
//           {activeTab === "home" && <Home setActiveTab={setActiveTab} />}
//           {activeTab === "features" && <Features setActiveTab={setActiveTab} />}
//         </main>

//         <footer className="mt-2 pt-4 flex justify-center">
//           <Button
//             variant="ghost"
//             size="sm"
//             className="text-[var(--ock-text-foreground-muted)] text-xs"
//             onClick={() => openUrl("https://base.org/builders/minikit")}
//           >
//             Built on Base with MiniKit
//           </Button>
//         </footer>
//       </div>
//     </div>
//   );
// }

"use client";

import { useMemo, useState } from "react";
// import { Privacy } from "./types";
import { CreatePotForm } from "./types";
import InvitePage from "./invite/page";
import Image from "next/image";

// type Privacy = "public" | "invite";

// type CreatePotForm = {
//   title: string;
//   target: string; // keep as string for input
//   deadline?: string; // yyyy-mm-dd
//   privacy: Privacy;
//   nftFile?: File | null;
// };

const Page = () => {
  const [form, setForm] = useState<CreatePotForm>({
    title: "",
    target: "",
    deadline: "",
    privacy: "public",
    nftFile: null,
  });

  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [result, setResult] = useState<{
    potId: string;
    address: string;
  } | null>(null);
  const [showInvitePage, setShowInvitePage] = useState<boolean>(false);

  function update<K extends keyof CreatePotForm>(
    key: K,
    value: CreatePotForm[K],
  ) {
    setForm((s) => ({ ...s, [key]: value }));
  }

  const validate = (): boolean => {
    const e: Record<string, string> = {};
    if (!form.title || form.title.trim().length < 3)
      e.title = "Title must be at least 3 characters.";
    const num = Number(form.target);
    if (!form.target) e.target = "Target is required.";
    if (isNaN(num) || num <= 0) e.target = "Enter a valid positive number.";
    if (form.deadline) {
      const d = new Date(form.deadline);
      const now = new Date();
      if (d.getTime() < now.getTime() - 24 * 60 * 60 * 1000)
        e.deadline = "Deadline must be in the future.";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (!f.type.startsWith("image/")) {
      setErrors((p) => ({ ...p, nftFile: "Please upload an image file." }));
      return;
    }
    update("nftFile", f);
    const u = URL.createObjectURL(f);
    setPreviewUrl(u);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setResult(null);

    // Simulated onchain deploy placeholder — replace with your flow
    await new Promise((r) => setTimeout(r, 900));
    const fakePotId = Math.random().toString(36).slice(2, 10);
    const fakeAddr = `0x${Array.from(crypto.getRandomValues(new Uint8Array(20)))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("")}`;
    setResult({ potId: fakePotId, address: fakeAddr });
    setSubmitting(false);
    // setShowInvitePage(true);
  };

  const targetHint = useMemo(() => {
    const n = Number(form.target);
    if (!n || isNaN(n)) return "";
    return n < 10 ? "Tip: targets under 10 USDC may be test pots." : "";
  }, [form.target]);

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <section className="rounded-2xl bg-tba-card/80 ring-1 ring-white/10 shadow-tba p-6 md:p-8">
        <header className="mb-6 flex items-center gap-3">
          <div className="size-9 rounded-2xl bg-gradient-to-br from-tba-ring to-tba-accent" />
          <div>
            <h1 className="text-lg font-semibold tracking-tight">
              Create Savings Pot
            </h1>
            <p className="text-sm text-tba-sub">
              Set a goal, invite friends, and save together on Base.
            </p>
          </div>
        </header>

        <form onSubmit={handleSubmit} className="grid gap-5">
          {/* Title */}
          <div>
            <label className="mb-2 block text-sm text-tba-sub">
              Goal Title
            </label>
            <input
              value={form.title}
              onChange={(e) => update("title", e.target.value)}
              placeholder="Beach Trip Fund"
              className="w-full rounded-xl2 bg-white/5 border border-white/10 px-4 py-3 outline-none focus:ring-2 focus:ring-tba-ring"
            />
            {errors.title && (
              <p className="mt-1 text-xs text-red-400">{errors.title}</p>
            )}
          </div>

          {/* Target */}
          <div>
            <label className="mb-2 block text-sm text-tba-sub">
              Target Amount (USDC)
            </label>
            <div className="relative">
              <input
                inputMode="decimal"
                value={form.target}
                onChange={(e) =>
                  update("target", e.target.value.replace(/[^0-9.]/g, ""))
                }
                placeholder="500"
                className="w-full rounded-xl2 bg-white/5 border border-white/10 px-4 py-3 pr-14 outline-none focus:ring-2 focus:ring-tba-ring"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-tba-sub">
                USDC
              </span>
            </div>
            {targetHint && (
              <p className="mt-1 text-xs text-tba-sub/70">{targetHint}</p>
            )}
            {errors.target && (
              <p className="mt-1 text-xs text-red-400">{errors.target}</p>
            )}
          </div>

          {/* Deadline */}
          <div>
            <label className="mb-2 block text-sm text-tba-sub">
              Deadline (optional)
            </label>
            <input
              type="date"
              value={form.deadline}
              onChange={(e) => update("deadline", e.target.value)}
              className="w-full rounded-xl2 bg-white/5 border border-white/10 px-4 py-3 outline-none focus:ring-2 focus:ring-tba-ring"
            />
            {errors.deadline && (
              <p className="mt-1 text-xs text-red-400">{errors.deadline}</p>
            )}
          </div>

          {/* Privacy */}
          <div>
            <label className="mb-2 block text-sm text-tba-sub">Privacy</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => update("privacy", "public")}
                className={`rounded-xl2 border px-4 py-3 text-sm transition ${
                  form.privacy === "public"
                    ? "bg-tba-ring/10 border-tba-ring/40 shadow-tba"
                    : "bg-white/5 border-white/10 hover:bg-white/10"
                }`}
              >
                Public
              </button>
              <button
                type="button"
                onClick={() => update("privacy", "invite")}
                className={`rounded-xl2 border px-4 py-3 text-sm transition ${
                  form.privacy === "invite"
                    ? "bg-tba-ring/10 border-tba-ring/40 shadow-tba"
                    : "bg-white/5 border-white/10 hover:bg-white/10"
                }`}
              >
                Invite‑only
              </button>
            </div>
          </div>

          {/* NFT Theme */}
          <div>
            <label className="mb-2 block text-sm text-tba-sub">
              NFT Theme (optional)
            </label>
            <div className="flex items-center gap-3">
              <label className="inline-flex cursor-pointer items-center gap-3 rounded-xl2 border border-white/10 bg-white/5 px-4 py-3 text-sm hover:bg-white/10">
                <input
                  type="file"
                  accept="image/*"
                  onChange={onFileChange}
                  className="hidden"
                />
                <span className="inline-flex size-7 items-center justify-center rounded-lg bg-gradient-to-br from-tba-ring to-tba-accent" />
                <span>Upload image</span>
              </label>
              {previewUrl && (
                <div className="relative h-12 w-12 overflow-hidden rounded-xl2 ring-1 ring-white/10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={previewUrl}
                    alt="NFT preview"
                    className="h-full w-full object-cover"
                  />
                </div>
              )}
            </div>
            {errors.nftFile && (
              <p className="mt-1 text-xs text-red-400">{errors.nftFile}</p>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-br from-tba-ring to-tba-accent px-5 py-3 text-sm font-medium text-white shadow-tba transition active:translate-y-px disabled:opacity-60"
            >
              {submitting ? "Deploying…" : "Deploy Pot"}
            </button>
            <span className="text-xs text-tba-sub">
              You’ll share this as a Farcaster Frame after deploy.
            </span>
          </div>
        </form>
      </section>

      {/* Live Preview / Result */}
      <aside className="rounded-2xl bg-tba-card/50 ring-1 ring-white/10 p-6 md:p-8">
        <h2 className="mb-4 text-sm font-medium text-tba-sub">Live Preview</h2>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-2xl bg-gradient-to-br from-tba-ring to-tba-accent" />
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">
                {form.title || "Untitled Pot"}
              </p>
              <p className="text-xs text-tba-sub">
                Target: {form.target || "—"} USDC
              </p>
            </div>
          </div>
          <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-1/5 bg-gradient-to-r from-tba-ring to-tba-accent" />
          </div>
          <div className="mt-3 text-xs text-tba-sub">
            {form.deadline ? `Deadline: ${form.deadline}` : "No deadline set"} •{" "}
            {form.privacy === "public" ? "Public" : "Invite‑only"}
          </div>
          {previewUrl && (
            <div className="mt-4">
              <p className="mb-2 text-xs text-tba-sub">NFT Theme</p>
              <div className="relative h-28 w-full overflow-hidden rounded-xl2 ring-1 ring-white/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={previewUrl}
                  alt="NFT preview large"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          )}
        </div>

        {/* Result */}
        {result && (
          <div className="mt-6 rounded-xl2 border border-tba-ring/40 bg-tba-ring/10 p-4 text-sm">
            <p className="mb-1">✅ Pot deployed!</p>
            <p className="text-tba-sub/90">
              Pot ID: <span className="font-mono">{result.potId}</span>
            </p>
            <p className="text-tba-sub/90">
              Address:{" "}
              <span className="font-mono break-all">{result.address}</span>
            </p>
            <div className="mt-3 flex gap-2">
              <button
                onClick={() => setShowInvitePage(true)}
                className="rounded-xl2 border border-white/15 bg-white/5 px-3 py-2 text-xs hover:bg-white/10"
              >
                Share Frame
              </button>
              <button className="rounded-xl2 border border-white/15 bg-white/5 px-3 py-2 text-xs hover:bg-white/10">
                View Pot
              </button>
            </div>
          </div>
        )}

        {!result && (
          <p className="mt-6 text-xs text-tba-sub/80">
            Preview updates as you type. Deploy to generate a Pot ID and
            contract address.
          </p>
        )}
      </aside>

      {showInvitePage && <InvitePage />}
    </div>
  );
};

export default Page;
