"use client";
import { useState } from "react";
import { DateInput } from "./DateInput";
import { Showtimes } from "./ShowTime";



export const BookingSection = () => {
  const [selectedDate, setSelectedDate] = useState("");
  return (
    <div>
      <DateInput selectedDate={selectedDate} onDateChange={setSelectedDate} />
      <Showtimes selectedDate={selectedDate} times={["10:00"]} />
    </div>
  );
};
