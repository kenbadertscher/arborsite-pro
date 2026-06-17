"use client";

import { UserButton } from "@clerk/nextjs";

export function LogoutButton() {
  return (
    <UserButton
      appearance={{
        variables: {
          colorPrimary: "#15803D",
          borderRadius: "0.5rem",
        },
      }}
    />
  );
}
