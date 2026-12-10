import { HALLS, HallId } from "@/constants/hall";
import { Button } from "@/components/ui/button";
import { useState } from "react";

type ScreenSeatProps = {
  hall: HallId;
  onSelect: (seatId: string) => void;
  selectedSeat: string;
};

export const ScreenSeats = ({
  hall,
  onSelect,
  selectedSeat,
}: ScreenSeatProps) => {
  const hallshow = HALLS[hall];

  return (
    <div>
      <div className="space-y-2 overflow-x-auto border bg-card px-4 py-10">
        <div className="mb-10">
          <div className="h-8 rounded-t-full border-t-2 border-primary/60 bg-linear-to-b from-primary/10 bg-transparent"></div>
          <p className="text-center text-xs tracking-widest">SCREEN THIS WAY</p>
        </div>

        {Array.from({ length: hallshow.rows }, (_, index) => {
          const rowLabel = String.fromCharCode(65 + index);

          return (
            <div key={`row-${index}`} className="flex gap-2 items-center">
              {rowLabel}

              <div className="flex gap-2">
                {Array.from({ length: hallshow.columns }, (_, columnIndex) => {
                  const seatId = rowLabel + (columnIndex + 1);

                  return (
                    <div key={`row-${columnIndex}`}>
                      <Button
                        className="border-b-3 rounded-b rounded-t-lg size-8"
                        variant="outline"
                        onClick={() => {
                          onSelect(seatId);
                        }}
                      >
                        {" "}
                        {columnIndex + 1}
                      </Button>
                    </div>
                  );
                })}
                <div className="flex items-center">{rowLabel}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
