import { servicePackages } from "@/data/service-packages";
import type { InstallationPayload, InstallationRequest, ServicePackage } from "@/models";

async function getAllPackages(): Promise<ServicePackage[]> {
  "use cache";
  return servicePackages;
}

export async function getServicePackages(): Promise<ServicePackage[]> {
  return getAllPackages();
}

export async function getServicePackageBySlug(
  slug: string,
): Promise<ServicePackage | undefined> {
  const all = await getAllPackages();
  return all.find((item) => item.slug === slug);
}

export function createInstallationRequest(
  payload: InstallationPayload,
): InstallationRequest {
  return {
    id: `req-${Date.now()}`,
    packageId: payload.packageId,
    fullName: payload.fullName,
    phone: payload.phone,
    city: payload.city,
    address: payload.address,
    preferredDate: payload.preferredDate,
    notes: payload.notes,
    productSlug: payload.productSlug,
    status: "submitted",
    createdAt: new Date().toISOString(),
  };
}

export function validateInstallationPayload(payload: InstallationPayload): string[] {
  const errors: string[] = [];
  if (payload.fullName.trim().length < 3) errors.push("نام را کامل وارد کنید.");
  if (!/^09\d{9}$/.test(payload.phone.replace(/\s/g, ""))) {
    errors.push("شماره موبایل معتبر وارد کنید.");
  }
  if (!payload.city) errors.push("شهر را انتخاب کنید.");
  if (payload.address.trim().length < 10) errors.push("آدرس دقیق‌تری بنویسید.");
  if (!payload.preferredDate) errors.push("تاریخ مراجعه را مشخص کنید.");
  if (!payload.packageId) errors.push("نوع خدمت را انتخاب کنید.");
  return errors;
}
