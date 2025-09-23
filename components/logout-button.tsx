"use client";
import { Button } from "@/components/ui/button";
import { getAuth, signOut } from "firebase/auth";
import { useState, useEffect } from "react";

export function LogoutButton() {
  const [loggedIn, setLoggedIn] = useState(false);
  useEffect(() => {
    const auth = getAuth();
    const unsub = auth.onAuthStateChanged((user) => setLoggedIn(!!user));
    return () => unsub();
  }, []);
  if (!loggedIn) return null;
  return (
    <Button className="w-full bg-gray-700 hover:bg-gray-800 text-white" onClick={() => signOut(getAuth())}>
      Logout
    </Button>
  );
}