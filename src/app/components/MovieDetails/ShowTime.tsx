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

  return (
    <div className="flex gap-3 px-5 sm:px-8">
      {times.map((time) => {
        const showtime = new Date(`${selectedDate}T${time}:00`);

        const isStarted = selectedDate !== "" && now >= showtime;

        return (
          <Button
            key={time}
            disabled={selectedDate === "" || isStarted}
            onClick={() => onTimeChange(time)}
            className="rounded-2lg border px-5 py-3 hover:bg-gray-300 disabled:cursor-not-allowed"
          >
            {isStarted ? "10:00 Started" : time}
          </Button>
        );
      })}
    </div>
  );
};
