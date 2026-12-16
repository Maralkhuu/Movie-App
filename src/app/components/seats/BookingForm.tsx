import { HallId } from "@/constants/hall";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { Input } from "@/components/ui/input";
import React, { useState } from "react";
import { bookingSchema } from "@/lib/bookingSchema";
import { RegistrationPayLoad } from "@/constants/hall";
import { saveValue } from "@/lib/cloud-storage";
import { useRouter } from "next/navigation";
import { DialogContent } from "@/components/ui/dialog";

type SelectionSeatsProps = {
  time: string;
  hall: any;
  selectedDate: string;
  selectedSeat: string[];
  totalPrice: number;
  title: string;
  movieId: number;
};
export const BookingForm = ({
  time,
  hall,
  selectedDate,
  selectedSeat,
  totalPrice,
  title,
  movieId,
}: SelectionSeatsProps) => {
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = bookingSchema.safeParse({ fullName, phoneNumber });

    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Invalid booking details");
      return;
    }

    setError("");

    const values: RegistrationPayLoad = {
      movieId,
      title,
      selectedDate,
      time,
      hall,
      selectedSeat,
      totalPrice,
      ...result.data,
    };
    setIsLoading(true);

    try {
      const bookingId = await saveValue(values);

      router.push(`/ticket/${bookingId}`, {
        scroll: true,
      });
    } catch {
      console.error(error);
      setError("Failed to save booking. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <DialogContent className="w-[calc(100%-2rem)] max-w-3xl gap-0 rounded-2xl border border-white/10 bg-[#171717] p-6 text-white sm:p-8">
      <div className="flex flex-col gap-2">
        <p className="text-3xl font-bold">You're almost there.</p>

        <p className="text-base leading-relaxed text-muted-foreground">
          Add your details to reserve these seats. No payment is collected in
          this learning app.
        </p>
      </div>

      <div className="mt-8 rounded-3xl border border-white/10 bg-[#262626] p-6">
        <p className="text-xl font-semibold">{title}</p>

        <p className="mt-2 text-base text-muted-foreground">
          {selectedDate} · {time} · Seats {selectedSeat.join(", ")}
        </p>

        <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-6">
          <p className="text-lg">{selectedSeat.length} tickets</p>

          <p className="text-2xl font-bold">₮ {totalPrice.toLocaleString()}</p>
        </div>
      </div>

      <form className="mt-8 flex flex-col gap-6" onSubmit={handleSubmit}>
        <div className="flex flex-col gap-3">
          <label className="text-lg font-semibold">
            Full Name <span className="text-red-500">*</span>
          </label>

          <Input
            className="h-14 rounded-xl border border-white/30 bg-[#222222] px-5 text-lg text-white"
            placeholder="Your full name"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />
        </div>

        <div className="flex flex-col gap-3">
          <label className="text-lg font-semibold">
            Phone number <span className="text-red-500">*</span>
          </label>

          <Input
            className="h-14 rounded-xl border border-white/30 bg-[#222222] px-5 text-lg text-white"
            placeholder="99112233"
            type="tel"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            maxLength={8}
            required
          />

          <p className="text-base text-muted-foreground">
            Enter your 8-digit phone number.
          </p>
        </div>

        {error && <p className="text-sm text-red-500">{error}</p>}

        <Button
          className="h-20 w-full rounded-xl bg-white text-xl font-semibold text-black hover:bg-gray-200"
          type="submit"
          disabled={isLoading}
        >
          {isLoading
            ? "Booking..."
            : `Confirm booking · ₮ ${totalPrice.toLocaleString()}`}
        </Button>

        <p className="text-center text-base text-muted-foreground">
          Keep your ticket link private. Your QR code is your entry pass.
        </p>
      </form>
    </DialogContent>
  );
};
