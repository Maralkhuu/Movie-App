import { Button } from "@base-ui/react";

type ShowtimesProps = {
  times: string[];
  selectedDate: string;
};

export const Showtimes = ({ times, selectedDate }: ShowtimesProps) => {
  const now = new Date();

  return (
    <div className="flex gap-3">
      {times.map((time) => {

        const showtime = new Date(`${selectedDate}T${time}:00`);

        const isStarted = selectedDate !== "" && now >= showtime

        return (
          <Button
            key={time}
            disabled={selectedDate !== "" || isStarted}
            className="rounded-lg border px-5 py-3 hover:bg-gray-300"
          >
            {isStarted ? "10:00 Started" : time}
          </Button>
        );
      })}
    </div>
  );
};
