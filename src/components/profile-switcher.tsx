"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useData } from "@/context/data-provider";
import type { ProfileId } from "@/lib/data";

export function ProfileSwitcher() {
  const { profiles, currentProfile, setCurrentProfile } = useData();

  return (
    <Select
      value={currentProfile}
      onValueChange={(value) => setCurrentProfile(value as ProfileId)}
    >
      <SelectTrigger className="w-[180px]">
        <SelectValue placeholder="Select a profile" />
      </SelectTrigger>
      <SelectContent>
        {profiles.map((profile) => (
          <SelectItem key={profile.id} value={profile.id}>
            {profile.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
