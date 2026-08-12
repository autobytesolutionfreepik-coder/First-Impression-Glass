import { z } from "zod";

export const contactSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  phone: z
    .string()
    .min(10, "Please enter a valid 10-digit phone number.")
    .regex(/^[\d\s()+-]+$/, "Invalid phone number format."),
  projectType: z.string().min(1, "Please select a project type."),
  preferredDate: z.string().optional(),
  message: z
    .string()
    .min(10, "Please describe your project in at least 10 characters."),
  files: z
    .array(
      z.object({
        name: z.string(),
        size: z.number(),
        type: z.string(),
      })
    )
    .optional(),
});

export type ContactFormData = z.infer<typeof contactSchema>;

export const estimateSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  phone: z
    .string()
    .min(10, "Please enter a valid 10-digit phone number.")
    .regex(/^[\d\s()+-]+$/, "Invalid phone number format."),
  zipcode: z
    .string()
    .min(5, "ZIP code must be 5 digits.")
    .max(10, "Invalid ZIP code format."),
  projectCategory: z.string().min(1, "Please select a category."),
  glassStyle: z.string().default("Wave Clear"),
  blockSize: z.string().default("8x8"),
  widthInches: z.coerce.number().min(1, "Width is required"),
  heightInches: z.coerce.number().min(1, "Height is required"),
  estimatedBlocks: z.number().optional(),
  approximateCost: z.number().optional(),
  timeline: z.string().min(1, "Please select an estimated timeline."),
  notes: z.string().optional(),
});

export type EstimateFormData = z.infer<typeof estimateSchema>;
