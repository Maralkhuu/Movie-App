"use client";
import { useState } from "react";
import { DateInput } from "./DateInput";
import { Showtimes } from "./ShowTime";
import { ScreenSeats } from "../seats/ScreenSeats";
import { ChooseYourShowTime } from "../seats/ChooseYourShowTime";
import { Payout } from "../seats/Payout";
import { price, vipPrice, HALLS, HallId } from "@/constants/hall";
import { BookingForm } from "../seats/BookingForm";

type MovieHeroProps = {
  hall: HallId;
  scheduledMovie: Movie;
  time: string;
};

export const BookingSection = ({
  scheduledMovie,
  time,
  hall,
}: MovieHeroProps) => {
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedSeat, setSelecetedSeat] = useState<string[]>([]);

  const handleDateChange = (date: string) => {
    setSelectedDate(date);
    setSelectedTime("");
  };

  const onSelect = (seatId: string) => {
    setSelecetedSeat((previousSeat) => {
      const result = previousSeat.includes(seatId);

      if (result === true) {
        return previousSeat.filter((seat) => seat !== seatId);
      }

      return [...previousSeat, seatId];
    });
  };

  let totalPrice = 0;

  const hallConfig = hall ? HALLS[hall] : undefined;

  if (hallConfig) {
    totalPrice = selectedSeat.reduce((sum, seatId) => {
      const rowLabel = seatId[0];
      const isVip = hallConfig.vipRows.includes(rowLabel);
      const seatPrice = isVip ? vipPrice : price;

      return sum + seatPrice;
    }, 0);
  }

  return (
    <div className="">
      <DateInput selectedDate={selectedDate} onDateChange={handleDateChange} />
      <Showtimes
        selectedDate={selectedDate}
        times={["10:00"]}
        selectedTime={selectedTime}
        onTimeChange={setSelectedTime}
      />
      <div className="flex items-center justify-between mt-6 mb-6 px-5 sm:px-8">
        <div className="flex items-center gap-3">
          <div className="rounded-full size-8 flex items-center justify-center bg-[#E5E5E51A]">
            02
          </div>
          <p className="font-semibold text-xl">Find your favorite seat</p>
        </div>
        <p className="text-muted-foreground text-xs">{`HALL ${scheduledMovie.hall}`}</p>
      </div>
      <div className="flex gap-10">
        {selectedTime ? (
          <ScreenSeats
            selectedSeat={selectedSeat}
            onSelect={onSelect}
            hall={scheduledMovie.hall}
          />
        ) : (
          <ChooseYourShowTime />
        )}
        <Payout
          selectedDate={selectedDate}
          selectedSeat={selectedSeat}
          time={time}
          totalPrice={totalPrice}
          hall={scheduledMovie.hall}
          hallConfig={hallConfig}
        />
        {/* <BookingForm
          scheduledMovie={scheduledMovie}
          selectedDate={selectedDate}
          selectedSeat={selectedSeat}
          time={time}
          totalPrice={totalPrice}
          hall={scheduledMovie.hall}
        /> */}
      </div>
    </div>
  );
};
