
import { Form } from "@base-ui/react/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { HallId } from "@/constants/hall";

type MovieHeroProps = {
  scheduledMovie: Movie;
  selectedSeat: string[];
  selectedDate: string;
  hall: HallId;
  time: string;
  totalPrice: number;
};

export const BookingForm = ({
  scheduledMovie,
  selectedSeat,
  selectedDate,
  hall,
  time,
  totalPrice,
}: MovieHeroProps) => {
  return (
    <Form className="grid w-full gap-4 text-sm text-popover-foreground">
      <div className="flex flex-col gap-2">
        <p className="font-heading font-medium text-2xl">
          You're almost there
        </p>
        <p className="text-sm text-muted-foreground">
          Add your details to reserve these seats. No payment is collected in
          this learning app.
        </p>
      </div>

      <div className="rounded-xl border bg-muted/30 p-4">
        <p className="font-semibold">{scheduledMovie.title}</p>

        <div className="mt-1 text-xs text-muted-foreground">
          {[selectedDate, time, selectedSeat.join(", "), `Hall ${hall}`]
            .filter(Boolean)
            .join(" · ")}
        </div>

        <div className="mt-4 flex justify-between border-t pt-3 text-sm">
          <p>{selectedSeat.length} tickets</p>
          <div>₮ {totalPrice.toLocaleString()}</div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <p>Full name</p>
          <Input placeholder="Your full name" type="text" />
        </div>

        <div className="space-y-2">
          <p>Phone number</p>
          <Input placeholder="99112233" type="tel" />
        </div>

        <p className="text-xs text-muted-foreground">
          Enter your 8-digit phone number.
        </p>

        <Button className="h-12 w-full" type="submit">
          Confirm booking · ₮ {totalPrice.toLocaleString()}
        </Button>

        <p className="text-sm text-muted-foreground">
          Keep your ticket link private. Your QR code is your entry pass.
        </p>
      </div>
    </Form>
  );
};
