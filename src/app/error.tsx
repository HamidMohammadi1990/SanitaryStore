"use client";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <Container className="py-24 text-center">
      <h1 className="font-display text-4xl">مشکلی پیش آمد</h1>
      <p className="mt-3 text-sm text-[var(--muted)]">لطفاً دوباره تلاش کنید.</p>
      <Button className="mt-6" onClick={reset}>
        تلاش مجدد
      </Button>
    </Container>
  );
}
