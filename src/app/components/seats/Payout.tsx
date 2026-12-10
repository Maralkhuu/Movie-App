import { Button } from "@/components/ui/button";
import { HallId } from "@/constants/hall";
import { Sofa } from "lucide-react";

type PayoutProps = {
  selectedSeat: string;
  selectedDate: string;
  hall: HallId;
  time: string;
};

export const Payout = ({
  selectedSeat,
  selectedDate,
  hall,
  time,
}: PayoutProps) => {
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
            {[selectedDate, time, `Hall ${hall}`].join(" · ")}
          </p>
          <p className="flex flex-wrap gap-2">{selectedSeat}</p>
          <div></div>
          <Button className="">Continue</Button>
          <p className="text-[#A1A1A1] text-[10px] ">
            Seats are reserved when you confirm your booking.
          </p>
        </div>
      </div>
    </div>
  );
};
