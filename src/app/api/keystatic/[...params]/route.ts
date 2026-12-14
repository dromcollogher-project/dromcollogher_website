import { makeRouteHandler } from "@keystatic/next/route-handler";
import type { NextRequest } from "next/server";
import config from "../../../../../keystatic.config";
import { denyUnauthorizedAdmin } from "@/lib/admin-session";

const keystatic = makeRouteHandler({ config });

export async function GET(request: NextRequest) {
  const denied = await denyUnauthorizedAdmin();
  if (denied) return denied;
  return keystatic.GET(request);
}

export async function POST(request: NextRequest) {
  const denied = await denyUnauthorizedAdmin();
  if (denied) return denied;
  return keystatic.POST(request);
}
