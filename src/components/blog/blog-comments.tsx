"use client";

import { useState, type FormEvent } from "react";
import { ThumbsUp } from "lucide-react";
import type { BlogComment } from "@/models";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/cn";

export function BlogComments({ initialComments }: { initialComments: BlogComment[] }) {
  const [comments, setComments] = useState(initialComments);
  const [name, setName] = useState("");
  const [body, setBody] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const trimmed = body.trim();
    const who = name.trim() || "کاربر مهمان";
    if (!trimmed) return;
    setComments((prev) => [
      {
        id: `local-${Date.now()}`,
        author: who,
        body: trimmed,
        createdAt: new Date().toISOString().slice(0, 10),
      },
      ...prev,
    ]);
    setBody("");
    setSubmitted(true);
    window.setTimeout(() => setSubmitted(false), 3000);
  }

  return (
    <section className="space-y-6" aria-labelledby="blog-comments-heading">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h2 id="blog-comments-heading" className="font-display text-2xl">
          نظرات خوانندگان
        </h2>
        <p className="text-sm text-[var(--muted)]">{comments.length} نظر</p>
      </div>

      <form onSubmit={onSubmit} className="soft-card space-y-3 p-4 sm:p-5">
        <p className="text-sm font-medium">نظر خود را بنویسید</p>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="نام (اختیاری)"
          className="h-10 w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 text-sm outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
        />
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="تجربهٔ نصب، سؤال فنی یا پیشنهاد…"
          rows={4}
          className="w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2.5 text-sm leading-7 outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
          required
        />
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="submit"
            className="h-10 rounded-xl bg-gold px-5 text-sm font-medium text-ink transition hover:bg-gold-soft"
          >
            ارسال نظر
          </button>
          {submitted ? <span className="text-xs text-gold-deep">نظر شما ثبت شد و نمایش داده می‌شود.</span> : null}
        </div>
        <p className="text-[11px] text-[var(--muted)]">نظرات پس از بررسی کوتاه تحریریه منتشر می‌شوند.</p>
      </form>

      <ul className="space-y-3">
        {comments.map((comment) => (
          <li key={comment.id}>
            <article
              className={cn(
                "rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 sm:p-5",
                comment.author === "تیم خورشید" && "border-gold/25 bg-gold/[0.06]",
              )}
            >
              <header className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-semibold">{comment.author}</p>
                <time className="text-xs text-[var(--muted)]" dateTime={comment.createdAt}>
                  {formatDate(comment.createdAt)}
                </time>
              </header>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{comment.body}</p>
              {comment.helpful ? (
                <p className="mt-3 inline-flex items-center gap-1 text-[11px] text-[var(--muted)]">
                  <ThumbsUp className="size-3.5" aria-hidden />
                  {comment.helpful} نفر مفید دانستند
                </p>
              ) : null}
            </article>
          </li>
        ))}
      </ul>
      {!comments.length ? (
        <p className="text-sm text-[var(--muted)]">هنوز نظری ثبت نشده — اولین نفر باشید.</p>
      ) : null}
    </section>
  );
}