import { Button } from "@/components/ui/button";
import { addDays, format } from "date-fns";

type DateInputProps = {
  selectedDate: string;
  onDateChange: (date: string) => void;
};

const today = new Date();

const dates = Array.from({ length: 7 }, (_, index) => addDays(today, index));

export const DateInput = ({ selectedDate, onDateChange }: DateInputProps) => {
  return (
    <div className="max-w-7xl mx-auto pt-12 px-5 sm:px-8">
      <div className="flex justify-between">
        <div className="flex gap-3 items-center mb-5">
          <div className="rounded-full size-8 flex items-center justify-center bg-[#E5E5E51A]">
            01
          </div>

          <p className="text-black dark:text-white font-semibold text-[20px]">
            Pick your moment
          </p>
        </div>

        <p className="text-[#A1A1A1] text-lg">Asia/Ulaanbaatar</p>
      </div>

      <div className="mb-5 flex gap-2 overflow-x-auto pb-2">
        <div className="flex gap-3">
          {dates.map((date) => {
            const formattedDate = format(date, "yyyy-MM-dd");

            return (
              <Button
                key={formattedDate}
                onClick={() => onDateChange(formattedDate)}
                className={`flex flex-col w-20 h-14 border border-[#525252] text-black dark:text-white ${
                  selectedDate === formattedDate
                    ? "bg-[#E5E5E5]"
                    : "bg-[#FFFFFF0B]"
                }`}
              >
                <span>{format(date, "MMM dd")}</span>
                <span>{format(date, "EEE")}</span>
              </Button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
