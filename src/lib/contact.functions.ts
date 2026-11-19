import { createServerFn } from "@tanstack/react-start";
import { submissionSchema } from "@/lib/contact";

// Public write-only action: validate before loading the privileged client.
export const submitInquiry = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => submissionSchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_submissions").insert({
      id: data.submissionId,
      full_name: data.fullName,
      email: data.email,
      phone: data.phone || null,
      topic: data.topic,
      facility_type: data.topic === "commercial" ? data.facilityType || null : null,
      daily_lbs: data.topic === "commercial" ? data.dailyLbs ?? null : null,
      message: data.message,
    });
    if (error) {
      if (error.message.includes("contact_rate_limit")) {
        return { success: false, message: "Please wait 15 minutes before sending another inquiry, or call us directly." };
      }
      return { success: false, message: "Your inquiry could not be saved. Please try again or use the contact details alongside the form." };
    }
    return { success: true, message: "Your inquiry has been received by Ohzone Laundry." };
  });