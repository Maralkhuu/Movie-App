import { HALLS, HallId, price, vipPrice } from "@/constants/hall";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

type ScreenSeatProps = {
  hall: HallId;
  onSelect: (seatId: string) => void;
  selectedSeat: string[];
  takenSeat: string[];
};

export const ScreenSeats = ({
  hall,
  onSelect,
  selectedSeat,
  takenSeat,
}: ScreenSeatProps) => {
  const hallshow = HALLS[hall];

  const removedSeats: string[] = hallshow.removed;
  const aislePositions: number[] = hallshow.aislesAfter;

  const totalSeats = hallshow.rows * hallshow.columns - removedSeats.length;

  return (
    <div className="w-full overflow-x-auto">
      <div className="min-w-max rounded-2xl border border-neutral-800 bg-[#171717] px-6 py-10">
        {/* Screen */}
        <div className="mb-12 px-20">
          <div className="h-10 rounded-t-full border-t-2 border-red-400 shadow-[0_-8px_20px_rgba(248,113,113,0.08)]" />

          <p className="text-center text-sm tracking-widest text-muted-foreground">
            SCREEN THIS WAY
          </p>
        </div>

        {/* Seats */}
        <div className="space-y-3">
          {Array.from({ length: hallshow.rows }, (_, index) => {
            const rowLabel = String.fromCharCode(65 + index);
            const isVip = hallshow.vipRows.includes(rowLabel);

            return (
              <div
                key={rowLabel}
                className={`flex items-center gap-5 rounded-xl px-3 py-2 ${
                  isVip ? "bg-yellow-500/10" : ""
                }`}
              >
                {/* Left row label */}
                <div className="flex w-8 shrink-0 flex-col items-center">
                  <span className="text-sm text-muted-foreground">
                    {rowLabel}
                  </span>

                  {isVip && (
                    <span className="text-xs font-bold text-yellow-400">
                      VIP
                    </span>
                  )}
                </div>

                {/* Seats */}
                <div className="flex flex-1 items-center justify-center gap-2">
                  {Array.from(
                    { length: hallshow.columns },
                    (_, columnIndex) => {
                      const seatId = rowLabel + (columnIndex + 1);

                      const isTaken = takenSeat.includes(seatId);
                      const isRemoved = removedSeats.includes(seatId);
                      const isSelected = selectedSeat.includes(seatId);

                      return (
                        <div
                          key={seatId}
                          className="flex shrink-0 items-center gap-2"
                        >
                          {isRemoved ? (
                            <div className="size-8 shrink-0" />
                          ) : (
                            <Button
                              disabled={isTaken}
                              onClick={() => onSelect(seatId)}
                              className={`
                                size-9 rounded-t-lg rounded-b border-b-4
                                transition-colors
                                ${
                                  isTaken
                                    ? "border-neutral-800 bg-neutral-700 text-white opacity-60"
                                    : isSelected
                                      ? "border-white bg-white text-black ring-2 ring-primary hover:bg-white"
                                      : isVip
                                        ? "border-yellow-600 bg-yellow-500 text-black hover:bg-yellow-400"
                                        : "border-neutral-700 bg-neutral-800 text-white hover:bg-neutral-700"
                                }
                              `}
                            >
                              {isTaken ? (
                                <X className="size-4" />
                              ) : (
                                columnIndex + 1
                              )}
                            </Button>
                          )}

                          {/* Aisle */}
                          {aislePositions.includes(columnIndex + 1) && (
                            <div className="w-6 shrink-0" />
                          )}
                        </div>
                      );
                    },
                  )}
                </div>

                {/* Right row label */}
                <div className="w-8 shrink-0 text-center text-sm text-muted-foreground">
                  {rowLabel}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Seat Legend */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <span className="size-3 rounded bg-neutral-800" />
          Available
        </div>

        <div className="flex items-center gap-2">
          <span className="size-3 rounded bg-white" />
          Selected
        </div>

        <div className="flex items-center gap-2">
          <span className="size-3 rounded bg-neutral-700" />
          Taken
        </div>

        <div className="flex items-center gap-2">
          <span className="size-3 rounded border border-yellow-600 bg-yellow-500/20" />
          VIP · ₮ {vipPrice.toLocaleString()}
        </div>
      </div>

      {/* Seat Information */}
      <p className="mt-5 text-center text-sm text-muted-foreground">
        {totalSeats} seats
        {" · "}
        Standard ₮ {price.toLocaleString()}
        {" · "}
        Select up to 8{" · "}
        Use arrow keys to move between seats
      </p>
    </div>
  );
};
