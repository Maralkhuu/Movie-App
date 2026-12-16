import {z} from "zod"

const name = z
  .string()
  .trim()
  .min(2, "Enter at least 2 letters.")
  .regex(/^[\p{L} ]+$/u, "Use letters and spaces only.");



export const bookingSchema = z.object({
    fullName: name,


    phoneNumber: z.string().regex(/^\d{8}$/, "Enter exactly 8 digits."),

});