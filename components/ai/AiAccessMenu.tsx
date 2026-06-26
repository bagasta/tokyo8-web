"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Bot, ChevDown, Copy, ExternalLink, FileText, Globe } from "@/components/ui/icons";

type AiAccessMenuProps = {
  scrolled: boolean;
};

const fallbackUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://tokyo8.id").replace(/\/+$/, "");

const getPrompt = (pageUrl: string) =>
  `Baca halaman TOKYO8 ini dan jelaskan poin pentingnya untuk calon petani, distributor, atau mitra B2B: ${pageUrl}`;

export default function AiAccessMenu({ scrolled }: AiAccessMenuProps) {
  const [open, setOpen] = useState(false);
  const [pageUrl] = useState(() =>
    typeof window === "undefined" ? fallbackUrl : window.location.href.split("#")[0],
  );
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const closeOnOutsideClick = (event: MouseEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  const prompt = useMemo(() => getPrompt(pageUrl), [pageUrl]);
  const encodedPrompt = encodeURIComponent(prompt);

  const copyPage = async () => {
    try {
      await navigator.clipboard.writeText(pageUrl);
    } catch {
      return;
    }

    setOpen(false);
  };

  const linkItems = [
    {
      title: "llms.txt",
      description: "Open AI documentation index",
      href: "/llms.txt",
      icon: FileText,
    },
    {
      title: "Open in ChatGPT",
      description: "Ask about this page",
      href: `https://chatgpt.com/?q=${encodedPrompt}`,
      icon: Bot,
    },
    {
      title: "Open in Perplexity",
      description: "Search this page context",
      href: `https://www.perplexity.ai/search?q=${encodedPrompt}`,
      icon: Globe,
    },
  ];

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-label="Open AI access menu"
        className={
          "inline-flex h-10 items-center gap-2 rounded-md px-3 text-sm font-semibold transition-all " +
          (scrolled
            ? "bg-white text-ink ring-1 ring-ink/10 hover:bg-azure-50 hover:text-azure-800"
            : "bg-white/15 text-white ring-1 ring-white/25 backdrop-blur-sm hover:bg-white/25")
        }
      >
        <Bot size={17} />
        <span className="hidden sm:inline">AI Access</span>
        <ChevDown size={15} className={open ? "rotate-180 transition-transform" : "transition-transform"} />
      </button>

      {open ? (
        <div className="absolute right-0 top-[calc(100%+0.65rem)] w-[min(21rem,calc(100vw-2rem))] overflow-hidden rounded-lg border border-white/10 bg-ink p-2 text-white shadow-2xl shadow-ink/25 ring-1 ring-white/10">
          <button
            type="button"
            onClick={copyPage}
            className="flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left transition-colors hover:bg-white/8"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-white/15 text-azure-300">
              <Copy size={18} />
            </span>
            <span>
              <span className="block text-sm font-semibold">Copy page</span>
              <span className="block text-xs text-white/55">Copy current page URL</span>
            </span>
          </button>

          {linkItems.map((item) => {
            const Icon = item.icon;

            return (
              <a
                key={item.title}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                onClick={() => {
                  item.onClick?.();
                  setOpen(false);
                }}
                className="flex items-center gap-3 rounded-md px-3 py-2.5 transition-colors hover:bg-white/8"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-white/15 text-azure-300">
                  <Icon size={18} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold">{item.title}</span>
                  <span className="block truncate text-xs text-white/55">{item.description}</span>
                </span>
                {item.href.startsWith("http") ? <ExternalLink size={14} className="text-white/35" /> : null}
              </a>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
