import { Form } from "@base-ui/react/form";
import React from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { HallId } from "@/constants/hall";

type MovieHeroProps = {
  scheduledMovie: Movie;
  selectedSeat: string;
  selectedDate: string;
  hall: HallId;
  time: string;
  totalPrice: number;
};

export const BookingForm = ({
  scheduledMovie,
  selectedSeat,
  selectedDate,
  time,
  totalPrice,
}: MovieHeroProps) => {

  return (
    <Form className="fixed top-1/2 left-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y=1/2 gap-4 rounded-xl bg-popover p-4 text-sm text-popover-foreground ring-1 ring-foreground/10 max-h-9/10 overflow-y-auto sm:max-w-lg">
      <div className="flex flex-col gap-2">
        <p className="font-heading font-medium text-2xl">You're almost there</p>
        <p className="text-sm text-muted-foreground">
          Add your details to reserve these seats. No payment is collected in
          this learning app.
        </p>
      </div>
      <div className="rounded-xl border bg-muted/30 p-4">
        <p className="font-semibold">{scheduledMovie.title}</p>
        <div className="mt-1 text-xs text-muted-foreground">
          {[selectedDate, time, selectedSeat].join(" · ")}
        </div>
        <div className="flex justify-between border-t pt-3 text-sm mt-4">
          <p>{selectedSeat.length} tickets</p>
          <div>₮ {totalPrice}</div>
        </div>
      </div>
      <div className="space-y-4">
        <div className="space-y-2">
          <p>Full name</p>
          <Input placeholder="Your full name" type="text"></Input>
        </div>
        <div className="space-y-2">
          <p>Phone number</p>
          <Input placeholder="99112233" type="text"></Input>
        </div>
        <p>Enter your 8-digit phone number.</p>
        <Button className="w-full h-12">
          Confrim booking · ₮ {totalPrice}
        </Button>
        <p className="text-sm text-muted-foreground">
          Keep your ticket link private. Your QR code is your entry pass.
        </p>
      </div>
    </Form>
  );
};
