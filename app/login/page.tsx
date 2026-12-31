"use client";

import Page from "@/components/page";
import { createClient } from "@/supabase/client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  async function login(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const supabase = createClient();

    const { error } = await supabase.auth.signInWithPassword({
      email: String(formData.get("email")),
      password: String(formData.get("password")),
    });

    if (error) {
      setError(error.message);
      return;
    }

    router.replace("/");
    router.refresh();
  }

  return (
    <Page title="login">
      <form onSubmit={login}>
        <input name="email" type="email" required />
        <input name="password" type="password" required />

        {error && <p>{error}</p>}

        <button type="submit">Sign in</button>
      </form>
    </Page>
  );
}
