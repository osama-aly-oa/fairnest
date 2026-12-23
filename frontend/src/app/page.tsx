"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  const [health, setHealth] = useState("Checking backend...");

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/health", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Health check failed");
        return response.json() as Promise<{ status: string }>;
      })
      .then((data) => setHealth(data.status === "ok" ? "Backend connected" : "Backend unavailable"))
      .catch(() => {
        if (!controller.signal.aborted) setHealth("Backend unavailable");
      });
    return () => controller.abort();
  }, []);

  return (
    <main className="mx-auto max-w-xl p-8">
      <Card>
        <CardHeader>
          <CardTitle>FairNest</CardTitle>
        </CardHeader>
        <CardContent>
          <p role="status">{health}</p>
        </CardContent>
      </Card>
    </main>
  );
}
