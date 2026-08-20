"use client";

import React, { useEffect, useState } from "react";
import { Shell } from "@/components/layout/Shell";
import { ProfileStats } from "@/components/profile/ProfileStats";
import { UserProgress } from "@/types";
import { ProgressEngine } from "@/lib/progress/progress-engine";
import { createClient } from "@/lib/supabase/client";

export default function ProfilePage() {
  const [progress, setProgress] = useState<UserProgress>(() => {
    return ProgressEngine.getUserProgress();
  });

  useEffect(() => {
    const supabase = createClient();
    
    // Fetch user progress and overlay Supabase user details if authenticated
    supabase.auth.getUser().then(({ data }) => {
      if (data.user) {
        const authName = data.user.user_metadata?.username || data.user.email?.split("@")[0] || "Operative";
        const authDisplay = data.user.user_metadata?.display_name || authName;

        fetch("/api/progress")
          .then((res) => res.json())
          .then((json) => {
            if (json.data) {
              setProgress({
                ...json.data,
                username: authName,
                displayName: authDisplay,
              });
            }
          })
          .catch(() => {
            setProgress((prev) => ({
              ...prev,
              username: authName,
              displayName: authDisplay,
            }));
          });
      } else {
        fetch("/api/progress")
          .then((res) => res.json())
          .then((json) => {
            if (json.data) {
              setProgress(json.data);
            }
          })
          .catch(() => {});
      }
    });
  }, []);

  return (
    <Shell>
      <div id="profile-page-root" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ProfileStats progress={progress} />
      </div>
    </Shell>
  );
}
