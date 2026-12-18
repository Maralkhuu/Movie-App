"use client";

import { useEffect, useState } from "react";
import { DateInput } from "./DateInput";
import { Showtimes } from "./ShowTime";
import { ScreenSeats } from "../seats/ScreenSeats";
import { ChooseYourShowTime } from "../seats/ChooseYourShowTime";
import { Payout } from "../seats/Payout";
import { price, vipPrice, HALLS, HallId } from "@/constants/hall";
import { BookingForm } from "../seats/BookingForm";
import { SavedSeats } from "@/lib/cloud-storage";

type BookingSectionProps = {
  hall: HallId;
  scheduledMovie: Movie;
  time: string;
};

export const BookingSection = ({
  scheduledMovie,
  hall,
  time,
}: BookingSectionProps) => {
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedSeat, setSelectedSeat] = useState<string[]>([]);
  const [takenSeats, setTakenSeats] = useState<string[]>([]);

  const [loadingSeats, setLoadingSeats] = useState(false);

  const handleDateChange = (date: string) => {
    setSelectedDate(date);
    setSelectedTime("");
    setSelectedSeat([]);
    setTakenSeats([]);
  };

  const onSelect = (seatId: string) => {
    if (takenSeats.includes(seatId)) return;

    setSelectedSeat((previousSeat) => {
      if (previousSeat.includes(seatId)) {
        return previousSeat.filter((seat) => seat !== seatId);
      }

      return [...previousSeat, seatId];
    });
  };

  useEffect(() => {
    if (!selectedDate || !selectedTime) {
      setTakenSeats([]);
      return;
    }

    let active = true;

    const fetchTakenSeats = async () => {
      setLoadingSeats(true);

      try {
        const seats = await SavedSeats({
          movieId: scheduledMovie.id,
          selectedDate,
          time: selectedTime,
          hall,
        });

        if (active) {
          setTakenSeats(seats);
          setSelectedSeat([]);
        }
      } catch (error) {
        console.error("Failed to fetch taken seats:", error);
      } finally {
        if (active) {
          setLoadingSeats(false);
        }
      }
    };

    fetchTakenSeats();

    return () => {
      active = false;
    };
  }, [scheduledMovie.id, selectedDate, selectedTime, hall]);

  const hallConfig = HALLS[hall];

  const totalPrice = selectedSeat.reduce((sum, seatId) => {
    const rowLabel = seatId[0];
    const isVip = hallConfig.vipRows.includes(rowLabel);

    return sum + (isVip ? vipPrice : price);
  }, 0);

  const bookingForm = (
    <BookingForm
      title={scheduledMovie.title}
      movieId={scheduledMovie.id}
      selectedDate={selectedDate}
      selectedSeat={selectedSeat}
      time={selectedTime}
      totalPrice={totalPrice}
      hall={hall}
    />
  );

  return (
    <div>
      <DateInput selectedDate={selectedDate} onDateChange={handleDateChange} />

      <Showtimes
        selectedDate={selectedDate}
        times={[time]}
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

        <p className="text-muted-foreground text-xs">{`HALL ${hall}`}</p>
      </div>

      {loadingSeats ? (
        <p className="py-10 text-center text-muted-foreground">
          Loading seats...
        </p>
      ) : (
        <div className="flex gap-10">
          {selectedTime ? (
            <ScreenSeats
              selectedSeat={selectedSeat}
              onSelect={onSelect}
              hall={hall}
              takenSeat={takenSeats}
            />
          ) : (
            <ChooseYourShowTime />
          )}

          <Payout
            selectedDate={selectedDate}
            selectedSeat={selectedSeat}
            time={selectedTime}
            totalPrice={totalPrice}
            hall={hall}
            bookingForm={bookingForm}
          />
        </div>
      )}
    </div>
  );
};
