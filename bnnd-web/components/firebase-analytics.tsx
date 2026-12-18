"use client";

import { useEffect } from "react";
import { initializeAnalytics } from "@/lib/firebase";

export function FirebaseAnalytics() {
  useEffect(() => { void initializeAnalytics().catch(() => null); }, []);
  return null;
}
