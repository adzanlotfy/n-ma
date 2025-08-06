
import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function NomaLandingPage() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-4 py-10">
      <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">nōma</h1>
      <p className="text-lg md:text-xl mb-6 italic">minimal. iconic. nōma.</p>

      <Card className="bg-neutral-900 border border-neutral-700 shadow-xl max-w-md">
        <CardContent className="p-6">
          <img
            src="https://images.unsplash.com/photo-1542291026-7eec264c27ff"
            alt="Noma Bag"
            className="rounded-xl mb-4 object-cover h-64 w-full"
          />
          <h2 className="text-2xl font-semibold mb-2">The Signature Collection</h2>
          <p className="text-sm text-neutral-400 mb-4">
            Introducing our latest drop – the minimalist handbag that speaks luxury in every stitch.
          </p>
          <Button className="w-full bg-white text-black hover:bg-neutral-200 transition-all">
            View Collection
          </Button>
        </CardContent>
      </Card>

      <footer className="mt-10 text-neutral-600 text-sm">
        &copy; 2025 nōma. All rights reserved.
      </footer>
    </div>
  );
}
