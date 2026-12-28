"use server";

import { createInstallationRequest, validateInstallationPayload } from "./installation.service";
import type { InstallationPayload, InstallationRequest } from "@/models";

export async function submitInstallationRequest(
  payload: InstallationPayload,
): Promise<{ ok: true; request: InstallationRequest } | { ok: false; errors: string[] }> {
  const errors = validateInstallationPayload(payload);
  if (errors.length) return { ok: false, errors };

  const request = createInstallationRequest(payload);
  return { ok: true, request };
}
