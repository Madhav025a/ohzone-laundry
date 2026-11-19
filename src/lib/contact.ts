import { z } from "zod";

export const inquiryTopics = [
  { value: "commercial", label: "Commercial Ozone / Facility Consultation" },
  { value: "residential", label: "Residential Storm Deluxe Inquiry" },
  { value: "shelter", label: "Animal Shelter Detergent Request or Collection Drive" },
  { value: "general", label: "General Question about Ohzone Laundry" },
] as const;
export function inquiryTopic(value: unknown) {
  return inquiryTopics.find((topic) => topic.value === value)?.value ?? "general";
}
export const contactSchema = z.object({
  fullName: z.string().trim().min(1, "Enter your full name.").max(100),
  email: z.string().trim().email("Enter a valid email address.").max(255).transform((value) => value.toLowerCase()),
  phone: z.string().trim().max(30).regex(/^[+\d\s().-]*$/, "Enter a valid phone number.").optional(),
  topic: z.enum(["commercial", "residential", "shelter", "general"], { errorMap: () => ({ message: "Choose an inquiry topic." }) }),
  facilityType: z.string().trim().max(100).optional(),
  dailyLbs: z.number().finite().positive("Enter a positive daily weight.").max(10000000).optional(),
  message: z.string().trim().min(1, "Enter a message.").max(5000),
});
export const submissionSchema = contactSchema.extend({
  submissionId: z.string().uuid(),
  website: z.string().max(0, "Unable to submit this inquiry."),
});