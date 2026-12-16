"use client";

import { Input } from "@/components/ui/input";

import { useState } from "react";
import { checkpin } from "@/lib/chechpin";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export const Staff = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const [savePin, setSavePin] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setIsLoading(true);
    setError("");

    router.replace("/scan");

    try {
      const isValid = await checkpin(savePin);

      if (!isValid) {
        setError("Incorrect staff PIN");
        return;
      }

      console.log("PIN correct");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div>
      <div className="flex  justify-center">
        <form
          onSubmit={handleSubmit}
          className="w-88 h-59.5 rounded-xl border border-border flex flex-col  px-4"
        >
          <div className="flex items-center justify-between  mt-4 ">
            <p className="text-sm font-semibold">Staff admission</p>
            <p className="text-xs text-muted-foreground">Awaitin check in</p>
          </div>

          <p className="mt-5 text-xs text-muted-foreground">Staff Pin</p>
          <Input
            type="password"
            value={savePin}
            onChange={(e) => setSavePin(e.target.value)}
            className=" mt-4 h-10 w-full rounded-lg bg-transparent border border-input  text-sm"
          ></Input>
          {error && <p className="text-sm text-red-500">{error}</p>}
          <Button
            type="submit"
            disabled={isLoading}
            className="h-10 bg-white mt-6 rounded-lg text-black text-sm"
          >
            {isLoading ? "Loading..." : "Continue"}
          </Button>

          <p className="mt-3 text-xs text-muted-foreground">
            Checking in admits everyone on this ticket.
          </p>
        </form>
      </div>
    </div>
  );
};
