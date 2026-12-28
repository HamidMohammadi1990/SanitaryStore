"use client";

import { useState, type FormEvent } from "react";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { AuthModal } from "@/components/auth/auth-modal";
import { useAuthStore } from "@/store/auth.store";
import { useHydrated } from "@/hooks/use-hydrated";
import { useProductReviewsStore } from "@/store/product-reviews.store";
import { cn } from "@/lib/cn";

export function ProductReviewForm({ productId }: { productId: string }) {
  const hydrated = useHydrated();
  const user = useAuthStore((state) => state.user);
  const add = useProductReviewsStore((state) => state.add);
  const [authOpen, setAuthOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [done, setDone] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!user) {
      setAuthOpen(true);
      return;
    }
    if (body.trim().length < 8) return;
    add(productId, {
      authorName: user.name,
      rating,
      title: title.trim() || "تجربه خرید",
      body: body.trim(),
    });
    setTitle("");
    setBody("");
    setRating(5);
    setDone(true);
  }

  return (
    <div className="mt-8 rounded-[1.5rem] border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6">
      <h3 className="heading-display text-lg font-semibold">نظر شما</h3>
      {!hydrated ? (
        <p className="mt-2 text-sm text-[var(--muted)]">در حال آماده‌سازی…</p>
      ) : user ? (
        <form className="mt-4 space-y-4" onSubmit={onSubmit}>
          <div>
            <p className="mb-2 text-xs font-medium text-[var(--muted)]">امتیاز</p>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="grid size-9 place-items-center rounded-full transition hover:bg-gold/10"
                  aria-label={`امتیاز ${star}`}
                >
                  <Star
                    className={cn(
                      "size-5",
                      star <= rating ? "fill-gold text-gold" : "text-[var(--muted)]",
                    )}
                  />
                </button>
              ))}
            </div>
          </div>
          <div>
            <Label htmlFor="review-title">عنوان</Label>
            <Input
              id="review-title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="مثلاً کیفیت ساخت عالی"
            />
          </div>
          <div>
            <Label htmlFor="review-body">متن نظر</Label>
            <Textarea
              id="review-body"
              value={body}
              onChange={(event) => setBody(event.target.value)}
              required
              minLength={8}
              placeholder="تجربه استفاده از این محصول را بنویسید…"
            />
          </div>
          {done ? (
            <p className="text-xs text-gold-deep dark:text-gold-soft">نظر شما ثبت شد و در همین صفحه نمایش داده می‌شود.</p>
          ) : null}
          <Button type="submit">ارسال نظر</Button>
        </form>
      ) : (
        <div className="mt-3">
          <p className="text-sm leading-7 text-[var(--muted)]">برای ثبت نظر درباره این محصول وارد حساب شوید.</p>
          <Button className="mt-4" type="button" onClick={() => setAuthOpen(true)}>
            ورود برای ثبت نظر
          </Button>
        </div>
      )}
      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        reason="برای ثبت نظر درباره محصول، وارد حساب خورشید شوید."
      />
    </div>
  );
}
