"use server";

import { RegistrationPayLoad } from "@/constants/hall";
import { get, put } from "@vercel/blob";
import { randomUUID } from "node:crypto";
import { STATUS_CODES } from "node:http";

export const saveValue = async (values: RegistrationPayLoad) => {
  const newData = {
    id: randomUUID(),
    ...values,
    createdAt: new Date().toISOString(),
  };

  await put(`users/${newData.id}.json`, JSON.stringify(newData), {
    access: "private",
    contentType: "application/json",
  });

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

  const booking = await response.json();
  return booking;
};
