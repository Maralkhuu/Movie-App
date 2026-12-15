
import { HallId, HALLS, price, vipPrice } from "@/constants/hall";
import { Sofa, ArrowRight } from "lucide-react";

import {
  Dialog,
  DialogTrigger,
  DialogContent,

} from "@/components/ui/dialog";
import { ReactNode } from "react";

type PayoutProps = {
  selectedSeat: string[];
  selectedDate: string;
  hall: HallId;
  time: string;
  totalPrice: number;
  bookingForm: ReactNode;
};

export const Payout = ({
  selectedSeat,
  selectedDate,
  hall,
  time,
  totalPrice,
  bookingForm,
}: PayoutProps) => {
  const hallConfig = hall ? HALLS[hall] : hall;

  const seatPrices = selectedSeat.map((seatId) => {
    const rowLabel = seatId[0];

    const isVip = hallConfig.vipRows.includes(rowLabel);

    const seatPrice = isVip ? vipPrice : price;

    return {
      seatId,
      seatPrice,
    };
  });

  return (
    <div className="lg:block lg:w-75 lg:shrink-0">
      <div className="sticky top-28 rounded-2xl border bg-card p-6">
        <div className="space-y-5">
          <div className="flex items-center">
            <Sofa />
            <p className="flex text-[#FAFAFA] items-center gap-2 text-sm font-semibold">
              Your selection
            </p>
          </div>
          <p className="text-sm text-muted-foreground">
            {[selectedDate, time ? time : "Choose a showtime.", `Hall ${hall}`]
              .filter(Boolean)
              .join(" · ")}
          </p>
          <div className="flex flex-wrap gap-2 text-muted-foreground">
            {selectedSeat.length === 0
              ? "Your perfect seats are waiting."
              : seatPrices.map((seat) => (
                  <div
                    className="rounded-lg w-27 border px-3 py-2 text-xs border-primary/30  text-primary dark:text-stone-200"
                    key={seat.seatId}
                  >
                    {seat.seatId} · {seat.seatPrice.toLocaleString()} ₮
                  </div>
                ))}
          </div>
          <div className="flex justify-between items-center">
            <p className="text-2xs text-muted-foreground ">
              {selectedSeat.length} seats
            </p>
            <div className="text-2xl">₮ {totalPrice}</div>
          </div>
          <Dialog>
            <DialogTrigger className="w-full h-12 flex items-center justify-center gap-2 rounded-md bg-primary text-primary-foreground hover:bg-primary/90">
              Continue
              <ArrowRight />
            </DialogTrigger>

            <DialogContent className="max-w-lg">
           
              {bookingForm}
            </DialogContent>
          </Dialog>
          <p className="text-[#A1A1A1] text-[10px] ">
            Seats are reserved when you confirm your booking.
          </p>
        </div>
      </div>
    </div>
  );
};
