"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Check, Copy, Share2 } from "lucide-react";
import styles from "./ReadingTools.module.css";

const subscribeToShareSupport = () => () => {};
const getShareSupport = () => typeof navigator.share === "function";
const getServerShareSupport = () => false;

export default function ReadingTools({ title, url }: { title: string; url: string }) {
  const [progress, setProgress] = useState(0);
  const canShare = useSyncExternalStore(subscribeToShareSupport, getShareSupport, getServerShareSupport);
  const [copied, setCopied] = useState(false);
  const [manualCopy, setManualCopy] = useState(false);
  const [status, setStatus] = useState("");
  const copyInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const article = document.getElementById("article-body");
    if (!article) return;
    let frame = 0;

    const measure = () => {
      frame = 0;
      const bounds = article.getBoundingClientRect();
      const distance = bounds.height - window.innerHeight;
      const value = distance <= 0
        ? (bounds.bottom <= window.innerHeight ? 100 : 0)
        : (-bounds.top / distance) * 100;
      setProgress(Math.round(Math.max(0, Math.min(100, value))));
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(measure);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(schedule) : undefined;
    observer?.observe(article);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (manualCopy) {
      copyInput.current?.focus();
      copyInput.current?.select();
    }
  }, [manualCopy]);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setManualCopy(false);
      setStatus("Article link copied.");
    } catch {
      setCopied(false);
      setManualCopy(true);
      setStatus("Select and copy the address below to share this article.");
    }
  }

  async function shareArticle() {
    try {
      await navigator.share({ title, url });
      setStatus("Share options opened.");
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      setStatus("Sharing is unavailable. Use Copy link to share the article.");
    }
  }

  return (
    <div className={styles.tools}>
      <progress className={styles.progress} max={100} value={progress} aria-label="Article reading progress" />
      <div className={styles.buttons}>
        <button type="button" className={styles.button} onClick={copyLink}>
          {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
          {copied ? "Copied" : "Copy link"}
        </button>
        {canShare && (
          <button type="button" className={styles.button} onClick={shareArticle}>
            <Share2 size={16} aria-hidden="true" /> Share
          </button>
        )}
      </div>
      <p className={styles.status} role="status">{status}</p>
      {manualCopy && (
        <label className={styles.manualCopy}>
          Article address
          <input ref={copyInput} type="url" value={url} readOnly onFocus={(event) => event.currentTarget.select()} />
        </label>
      )}
    </div>
  );
}
