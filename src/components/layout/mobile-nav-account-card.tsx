import type { AuthUser } from "@/store/auth.store";
import { authRoleLabel, profileInitials } from "@/lib/auth-labels";
import { formatMobileDisplay } from "@/lib/phone";

export function MobileNavAccountCard({ user }: { user: AuthUser }) {
  const role = authRoleLabel(user.role);

  return (
    <div className="mobile-nav-account">
      <span className="mobile-nav-account__avatar" aria-hidden>
        {profileInitials(user.name)}
      </span>
      <div className="mobile-nav-account__body">
        <p className="mobile-nav-account__name">{user.name}</p>
        <p className="mobile-nav-account__meta">
          <span dir="ltr">{formatMobileDisplay(user.phone)}</span>
          <span aria-hidden> · </span>
          <span>{role}</span>
        </p>
      </div>
    </div>
  );
}