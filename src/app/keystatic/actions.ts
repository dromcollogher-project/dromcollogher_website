"use server";

import { draftMode } from "next/headers";
import { signOut } from "@/auth";

export async function logoutAdmin() {
  const draft = await draftMode();
  draft.disable();
  await signOut({ redirectTo: "/admin-login" });
}
