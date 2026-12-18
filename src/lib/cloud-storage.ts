"use server";

import { RegistrationPayLoad } from "@/constants/hall";
import { get, put } from "@vercel/blob";
import { randomUUID } from "node:crypto";

type TakenSeatsProps = Pick<
  RegistrationPayLoad,
  "movieId" | "selectedDate" | "selectedSeat" | "time" | "hall"
>;

const getSeatsPath = (data: TakenSeatsProps) =>
  `seats/${data.movieId}-${data.selectedDate}-${data.time}-${data.hall}.json`;

export const saveValue = async (values: RegistrationPayLoad) => {
  const seatData: TakenSeatsProps = {
    movieId: values.movieId,
    selectedDate: values.selectedDate,
    selectedSeat: values.selectedSeat,
    time: values.time,
    hall: values.hall,
  };

  // Одоогийн захиалагдсан суудлуудыг шалгах
  const existingSeats = await SavedSeats(seatData);

  // Давхар захиалгаас хамгаалах
  const alreadyTaken = values.selectedSeat.some((seat) =>
    existingSeats.includes(seat),
  );

  if (alreadyTaken) {
    throw new Error("Some seats are already booked. Please select again.");
  }

  // Захиалгыг хадгалах
  const newData = {
    id: randomUUID(),
    ...values,
    createdAt: new Date().toISOString(),
  };

  await put(`users/${newData.id}.json`, JSON.stringify(newData), {
    access: "private",
    contentType: "application/json",
  });

  // Суудлуудыг хадгалах
  await put(
    getSeatsPath(seatData),
    JSON.stringify({
      ...seatData,
      selectedSeat: [...existingSeats, ...values.selectedSeat],
    }),
    {
      access: "private",
      allowOverwrite: true,
      contentType: "application/json",
    },
  );

  return newData.id;
};

export const getBooking = async (bookingId: string) => {
  const result = await get(`users/${bookingId}.json`, {
    access: "private",
  });

  if (!result || result.statusCode !== 200) {
    return null;
  }

  const response = new Response(result.stream);
  return await response.json();
};

export const SavedSeats = async (
  seatData: Pick<TakenSeatsProps, "movieId" | "selectedDate" | "time" | "hall">,
): Promise<string[]> => {
  const storedSeats = await get(
    getSeatsPath({
      ...seatData,
      selectedSeat: [],
    }),
    {
      access: "private",
    },
  );

  if (!storedSeats || storedSeats.statusCode !== 200) {
    return [];
  }

  const response = await new Response(storedSeats.stream).text();
  const parsedResponse = JSON.parse(response);

  return parsedResponse.selectedSeat ?? [];
};
