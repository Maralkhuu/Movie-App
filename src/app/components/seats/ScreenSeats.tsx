import { Button } from "@/components/ui/button";
import { HALLS } from "@/constants/hall";

export const ScreenSeats = () => {
  const hall = HALLS.A;

  return (
    <div className="overflow-x-auto rounded-2xl border bg-card px-4 py-10">
      <div className="mx-auto mb-10">
        <div className="mx-auto mb-10 w-4/5">
          <div className="h-8 rounded-t-full border-t-2 border-primary/60 bg-linear-to-b from-primary/10 bg-transparent"></div>
          <p className="text-center text-xs tracking-widest">SCREEN THIS WAY</p>
        </div>
        <div className="space-y-3">
          {Array.from({ length: hall.rows }, (_, index) => {
            const rowLabel = String.fromCharCode(65 + index);

            const seats = Array.from(
              { length: hall.columns },
              (_, columnIndex) => columnIndex + 1,
            );

            const isVip = hall.vipRows.includes(rowLabel);

            const leftSeats = seats.slice(0, 6);
            const rightSeats = seats.slice(6);

            return (
              <div
                className="mb-4 flex items-center gap-3"
                key={`row-${index}`}
              >
                <div className="w-6 text-center">{rowLabel}</div>

                <div className="flex items-center justify-center gap-3">
                  <div className="flex gap-2">
                    {leftSeats.map((seat) => (
                      <Button
                        className="border-b-3 rounded-b rounded-t-lg size-8"
                        key={seat}
                        variant="outline"
                      >
                        {seat}
                      </Button>
                    ))}
                  </div>

                  <div className="w-10" />

                  <div className="flex gap-2">
                    {rightSeats.map((seat) => (
                      <Button
                        className="border-b-3 rounded-b rounded-t-lg size-8"
                        key={seat}
                        variant="outline"
                      >
                        {seat}
                      </Button>
                    ))}
                  </div>
                </div>
                <div className="w-6 text-center">{rowLabel}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
