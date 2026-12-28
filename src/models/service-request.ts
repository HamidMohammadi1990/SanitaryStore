import type { ID } from "./common";

export type ServiceKind =
  | "faucet-install"
  | "basin-install"
  | "toilet-install"
  | "hood-install"
  | "cooktop-oven-install"
  | "maintenance";

export type ServiceStatus = "submitted" | "scheduled" | "done";

export interface ServicePackage {
  id: ID;
  slug: string;
  kind: ServiceKind;
  title: string;
  summary: string;
  description: string;
  duration: string;
  priceFrom: number;
  includes: string[];
  image: string;
}

export interface InstallationRequest {
  id: ID;
  packageId: ID;
  fullName: string;
  phone: string;
  city: string;
  address: string;
  preferredDate: string;
  notes?: string;
  productSlug?: string;
  status: ServiceStatus;
  createdAt: string;
}

export interface InstallationPayload {
  packageId: string;
  fullName: string;
  phone: string;
  city: string;
  address: string;
  preferredDate: string;
  notes?: string;
  productSlug?: string;
}
