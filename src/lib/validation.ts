import { z } from "zod";
import { siteConfig } from "@/config/site";

const allowedServices = new Set(siteConfig.serviceDropdownOptions);

const allowedBudgets = new Set(
  siteConfig.budgetOptions.flatMap((group) => group.options)
);

export const contactFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Full name must be under 100 characters."),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Please enter a valid email address.")
    .max(150, "Email address must be under 150 characters."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .max(25, "Phone number must be under 25 characters.")
    .regex(/^[+\d\s\-()]+$/, "Phone number may only contain digits, spaces, +, -, and parentheses."),
  companyName: z
    .string()
    .trim()
    .max(120, "Company name must be under 120 characters.")
    .optional()
    .or(z.literal("")),
  service: z
    .string()
    .trim()
    .min(1, "Please select a service.")
    .refine((value) => allowedServices.has(value), {
      message: "Please choose a valid service option.",
    }),
  budget: z
    .string()
    .trim()
    .optional()
    .or(z.literal(""))
    .refine((value) => !value || allowedBudgets.has(value), {
      message: "Please choose a valid budget option.",
    }),
  message: z
    .string()
    .trim()
    .min(15, "Please share a few details about your project (at least 15 characters).")
    .max(3000, "Message must be under 3,000 characters."),
  // Honeypot field — must stay empty for real users
  website: z.string().max(200).optional().or(z.literal("")),
});

export type ValidatedContactInput = z.infer<typeof contactFormSchema>;
