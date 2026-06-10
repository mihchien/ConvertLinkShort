"use client";

import { ArrowRight, Clipboard, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { detectPlatform, isValidUrl } from "@/lib/platforms";

export function UrlConverterForm() {
  const router = useRouter();
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);

  async function handlePaste() {
    try {
      const text = await navigator.clipboard.readText();
      setUrl(text);
    } catch {
      toast.error("Could not read clipboard. Please paste the link manually.");
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmed = url.trim();
    if (!trimmed) {
      toast.error("Please paste a video link first.");
      return;
    }

    if (!isValidUrl(trimmed)) {
      toast.error("That doesn't look like a valid URL.");
      return;
    }

    if (!detectPlatform(trimmed)) {
      toast.error("Unsupported link. Please use Facebook, Instagram, TikTok or YouTube.");
      return;
    }

    setLoading(true);
    router.push(`/result?url=${encodeURIComponent(trimmed)}`);
  }

  return (
    <form
      id="convert"
      onSubmit={handleSubmit}
      className="glass-card mx-auto flex w-full max-w-2xl flex-col gap-3 rounded-2xl p-3 sm:flex-row sm:items-center"
    >
      <div className="relative flex-1">
        <Input
          value={url}
          onChange={(event) => setUrl(event.target.value)}
          placeholder="Paste Facebook, Instagram, TikTok or YouTube URL here..."
          className="h-12 rounded-xl border-0 bg-transparent pr-11 text-base shadow-none focus-visible:ring-1"
          inputMode="url"
          autoComplete="off"
          spellCheck={false}
        />
        <button
          type="button"
          onClick={handlePaste}
          aria-label="Paste from clipboard"
          className="absolute top-1/2 right-2 -translate-y-1/2 rounded-lg p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
        >
          <Clipboard className="size-4" />
        </button>
      </div>
      <Button
        type="submit"
        size="lg"
        disabled={loading}
        className="h-12 rounded-xl bg-gradient-brand px-8 text-base font-semibold text-white shadow-lg shadow-primary/25 transition-transform hover:scale-[1.02] hover:opacity-95 active:scale-[0.99]"
      >
        {loading ? (
          <Loader2 className="size-5 animate-spin" />
        ) : (
          <>
            Convert
            <ArrowRight className="size-4" />
          </>
        )}
      </Button>
    </form>
  );
}
