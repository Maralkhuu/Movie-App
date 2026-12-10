"use client";
import { useState } from "react";
import { DateInput } from "./DateInput";
import { Showtimes } from "./ShowTime";
import { ScreenSeats } from "../seats/ScreenSeats";
import { ChooseYourShowTime } from "../seats/ChooseYourShowTime";
import { Payout } from "../seats/Payout";

type MovieHeroProps = {
  scheduledMovie: Movie;
  time: string
};

export const BookingSection = ({ scheduledMovie,time }: MovieHeroProps) => {
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const handleDateChange = (date: string) => {
    setSelectedDate(date);
    setSelectedTime("");
  };

  const [selectedSeat, setSelecetedSeat] = useState("");
  const onSelect = (seatId: string) => {
    setSelecetedSeat(seatId);
  };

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
        <p>{`HALL ${scheduledMovie.hall}`}</p>
      </div>
      <div className="flex gap-10">
        {selectedTime ? (
          <ScreenSeats selectedSeat={selectedSeat} onSelect={onSelect} hall={scheduledMovie.hall} />
        ) : (
          <ChooseYourShowTime />
        )}
        <Payout selectedDate={selectedDate} selectedSeat={selectedSeat} time={time} hall={scheduledMovie.hall}/>
      </div>
    </div>
  );
};
