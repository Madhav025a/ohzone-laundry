import { useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema, inquiryTopics, inquiryTopic } from "@/lib/contact";
import { submitInquiry } from "@/lib/contact.functions";

type Topic = ReturnType<typeof inquiryTopic>;
export function ContactForm({ initialTopic }: { initialTopic: Topic }) {
  const send = useServerFn(submitInquiry);
  const [topic, setTopic] = useState<Topic>(initialTopic);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [notice, setNotice] = useState("");
  const [submissionId, setSubmissionId] = useState<string>();
  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const element = event.currentTarget;
    const form = new FormData(element);
    const text = (name: string) => String(form.get(name) ?? "").trim();
    const lbs = text("dailyLbs");
    const parsed = contactSchema.safeParse({ fullName: text("fullName"), email: text("email"), phone: text("phone") || undefined, topic, facilityType: text("facilityType") || undefined, dailyLbs: lbs ? Number(lbs) : undefined, message: text("message") });
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) next[String(issue.path[0])] ??= issue.message;
      setErrors(next); setNotice("Please correct the highlighted fields.");
      element.querySelector<HTMLElement>(`[name="${parsed.error.issues[0]?.path[0]}"]`)?.focus();
      return;
    }
    setErrors({}); setStatus("sending"); setNotice("");
    const id = submissionId ?? crypto.randomUUID();
    setSubmissionId(id);
    try {
      const result = await send({ data: { ...parsed.data, submissionId: id, website: text("website") } });
      setStatus(result.success ? "sent" : "idle"); setNotice(result.message);
    } catch { setStatus("idle"); setNotice("Your inquiry could not be sent. Please try again or call us directly."); }
  }
  if (status === "sent") return <div className="contact-success" role="status"><CheckCircle2 /><h2>Thank you for contacting Ohzone</h2><p>{notice}</p><Button variant="outline" onClick={() => {setSubmissionId(undefined);setStatus("idle");setNotice("");}}>Send another inquiry</Button></div>;
  const field = (name: string) => ({ "aria-invalid": Boolean(errors[name]), "aria-describedby": errors[name] ? `${name}-error` : undefined });
  const error = (name: string) => errors[name] && <span className="field-error" id={`${name}-error`}>{errors[name]}</span>;
  return <form className="contact-form" noValidate onSubmit={onSubmit}>
    <div className="form-grid">
      <div className="form-field"><Label htmlFor="fullName">Full name *</Label><Input id="fullName" name="fullName" autoComplete="name" required maxLength={100} {...field("fullName")} />{error("fullName")}</div>
      <div className="form-field"><Label htmlFor="email">Email address *</Label><Input id="email" name="email" type="email" autoComplete="email" required maxLength={255} {...field("email")} />{error("email")}</div>
      <div className="form-field"><Label htmlFor="phone">Phone number</Label><Input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={30} {...field("phone")} />{error("phone")}</div>
      <div className="form-field"><Label htmlFor="topic">Inquiry topic *</Label><select id="topic" name="topic" className="form-select" required value={topic} onChange={(e) => setTopic(inquiryTopic(e.target.value))} {...field("topic")}>{inquiryTopics.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}</select>{error("topic")}</div>
    </div>
    {topic === "commercial" && <fieldset className="commercial-fields"><legend>Optional facility details</legend><div className="form-grid"><div className="form-field"><Label htmlFor="facilityType">Facility type</Label><Input id="facilityType" name="facilityType" placeholder="Hotel, care home, laundromat…" maxLength={100} /></div><div className="form-field"><Label htmlFor="dailyLbs">Estimated daily pounds</Label><Input id="dailyLbs" name="dailyLbs" type="number" min="1" step="any" inputMode="decimal" {...field("dailyLbs")} />{error("dailyLbs")}</div></div></fieldset>}
    <div className="form-field"><Label htmlFor="message">Message or notes *</Label><Textarea id="message" name="message" rows={7} required maxLength={5000} {...field("message")} />{error("message")}</div>
    <div className="form-trap" aria-hidden="true"><label htmlFor="website">Website</label><input id="website" name="website" tabIndex={-1} autoComplete="off" /></div>
    {notice && <p className="form-notice" role="alert">{notice}</p>}
    <Button type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send inquiry"} <Send /></Button>
    <p className="small-note">Your inquiry is stored securely for Ohzone Laundry to review.</p>
  </form>;
}
