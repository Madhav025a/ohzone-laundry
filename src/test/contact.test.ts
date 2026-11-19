import { describe, it, expect } from "vitest";
import { contactSchema, inquiryTopic, submissionSchema } from "../lib/contact";

const valid = { fullName: "Test Visitor", email: "visitor@example.com", topic: "general", message: "A question about laundry." };
describe("contact inquiries", () => {
  it("requires full name", () => expect(contactSchema.safeParse({ ...valid, fullName: " " }).success).toBe(false));
  it("requires a valid email", () => expect(contactSchema.safeParse({ ...valid, email: "invalid" }).success).toBe(false));
  it("requires message notes", () => expect(contactSchema.safeParse({ ...valid, message: " " }).success).toBe(false));
  it("requires one of the four inquiry topics", () => {
    for (const topic of ["commercial", "residential", "shelter", "general"]) expect(contactSchema.parse({ ...valid, topic }).topic).toBe(topic);
    expect(contactSchema.safeParse({ ...valid, topic: "sales" }).success).toBe(false);
  });
  it("allows phone and commercial context to be omitted", () => expect(contactSchema.parse(valid).phone).toBeUndefined());
  it("accepts daily pounds and facility type", () => expect(contactSchema.parse({ ...valid, topic: "commercial", facilityType: "Hotel", dailyLbs: 2000 }).dailyLbs).toBe(2000));
  it("rejects invalid weight and phone", () => {
    expect(contactSchema.safeParse({ ...valid, dailyLbs: -2 }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, phone: "not a phone" }).success).toBe(false);
  });
  it("maps each inquiry link to its topic", () => {
    expect(inquiryTopic("commercial")).toBe("commercial");
    expect(inquiryTopic("residential")).toBe("residential");
    expect(inquiryTopic("shelter")).toBe("shelter");
    expect(inquiryTopic("unknown")).toBe("general");
  });
  it("rejects the spam trap before writing", () => expect(submissionSchema.safeParse({ ...valid, submissionId: "842c5dfb-30da-4720-95a0-c678f1047fc1", website: "spam" }).success).toBe(false));
});