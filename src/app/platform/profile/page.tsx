"use client";

import { Suspense } from "react";
import { ProfileView } from "@/components/shared/profile-view";

export default function PlatformProfilePage() {
  return (
    <Suspense fallback={null}>
      <ProfileView />
    </Suspense>
  );
}
