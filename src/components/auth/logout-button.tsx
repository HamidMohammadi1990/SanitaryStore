"use client";

import dynamic from "next/dynamic";
import { useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { useAuthStore } from "@/store/auth.store";
import { Button } from "@/components/ui/button";

const ConfirmDialog = dynamic(
  () => import("@/components/ui/confirm-dialog").then((mod) => ({ default: mod.ConfirmDialog })),
  { ssr: false },
);

export function LogoutButton({
  className,
  variant = "button",
  onAfterLogout,
  onOpenConfirm,
  children,
}: {
  className?: string;
  variant?: "button" | "nav";
  onAfterLogout?: () => void;
  onOpenConfirm?: () => void;
  children?: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const logout = useAuthStore((state) => state.logout);
  const router = useRouter();

  function confirm() {
    logout();
    setOpen(false);
    onAfterLogout?.();
    router.push("/login");
  }

  return (
    <>
      {variant === "nav" ? (
        <button
          type="button"
          className={className}
          onClick={() => {
            onOpenConfirm?.();
            setOpen(true);
          }}
        >
          {children ?? "خروج از حساب"}
        </button>
      ) : (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className={className}
          onClick={() => {
            onOpenConfirm?.();
            setOpen(true);
          }}
        >
          <LogOut className="size-4" aria-hidden />
          {children ?? "خروج"}
        </Button>
      )}
      {open ? (
        <ConfirmDialog
          open
          title="خروج از حساب"
          description="از حساب کاربری خارج می‌شوید؟ برای ورود دوباره باید شماره موبایل و رمز عبور را وارد کنید."
          confirmLabel="خروج از حساب"
          cancelLabel="ماندن در حساب"
          onConfirm={confirm}
          onCancel={() => setOpen(false)}
        />
      ) : null}
    </>
  );
}