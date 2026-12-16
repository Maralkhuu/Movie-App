"use server";

export const checkpin = async (pin: string) => {
  const staff_pin = process.env.STAFF_PIN;

  if (!staff_pin) {
    return false;
  }

  return pin === staff_pin;
};
