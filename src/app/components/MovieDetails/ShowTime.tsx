import { Button } from "@base-ui/react";

type ShowtimesProps = {
  times: string[];
  selectedDate: string;
  selectedTime: string;
  onTimeChange: (time: string) => void;
};

export const Showtimes = ({
  times,
  selectedDate,
  selectedTime,
  onTimeChange,
}: ShowtimesProps) => {
  const now = new Date();

  const isStarted = (time: string) => {
    if (!selectedDate) return false;

    const [year, month, day] = selectedDate.split("-").map(Number);
    const [hours, minutes] = time.split(":").map(Number);

    const showtime = new Date(year, month - 1, day, hours, minutes, 0);

    return now >= showtime;
  };

  return (
    <div className="flex flex-wrap gap-3 px-5 sm:px-8">
      {times.map((time) => {
        const started = isStarted(time);
        const isSelected = selectedTime === time;

        return (
          <Button
            key={time}
            disabled={!selectedDate || started}
            onClick={() => onTimeChange(time)}
            className={`rounded-lg border px-5 py-3 ${
              started
                ? "cursor-not-allowed opacity-40"
                : isSelected
                  ? "border-[#9F0712] bg-[#9F0712] text-white"
                  : "border-border bg-card hover:bg-gray-300 hover:text-black"
            }`}
          >
            {time}
            {started && " Started"}
          </Button>
        );
      })}
    </div>
  );
};
