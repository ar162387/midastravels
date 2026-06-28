"use client";

import { useState } from "react";
import { Send, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { siteConfig, whatsappLink } from "@/lib/site";

const SERVICES = [
  "Hajj Package",
  "Umrah Package",
  "Dubai Tour",
  "Thailand Tour",
  "Azerbaijan Tour",
  "Turkey Tour",
  "Other / General Enquiry",
];

export function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: SERVICES[0],
    message: "",
  });
  const [touched, setTouched] = useState(false);

  const nameValid = form.name.trim().length > 1;
  const phoneValid = form.phone.trim().length >= 7;
  const valid = nameValid && phoneValid;

  function composeMessage() {
    return [
      `Assalam-o-Alaikum! I'd like to enquire.`,
      ``,
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      form.email ? `Email: ${form.email}` : null,
      `Interested in: ${form.service}`,
      form.message ? `Message: ${form.message}` : null,
    ]
      .filter(Boolean)
      .join("\n");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (!valid) return;
    window.open(whatsappLink(composeMessage()), "_blank", "noopener,noreferrer");
  }

  function update<K extends keyof typeof form>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  const fieldClass =
    "h-11 rounded-xl border-input bg-background focus-visible:ring-emerald-600/40";

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="name">
            Full name <span className="text-destructive">*</span>
          </Label>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            placeholder="e.g. Ahmed Khan"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            aria-invalid={touched && !nameValid}
            className={fieldClass}
            required
          />
          {touched && !nameValid && (
            <p className="text-xs text-destructive">Please enter your name.</p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="phone">
            Phone / WhatsApp <span className="text-destructive">*</span>
          </Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="e.g. 0300 1234567"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            aria-invalid={touched && !phoneValid}
            className={fieldClass}
            required
          />
          {touched && !phoneValid && (
            <p className="text-xs text-destructive">Please enter a valid phone number.</p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="email">Email (optional)</Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            className={fieldClass}
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="service">I&apos;m interested in</Label>
          <select
            id="service"
            name="service"
            value={form.service}
            onChange={(e) => update("service", e.target.value)}
            className="h-11 w-full rounded-xl border border-input bg-background px-3 text-sm text-foreground outline-none transition-[color,box-shadow] focus-visible:border-emerald-600 focus-visible:ring-3 focus-visible:ring-emerald-600/40"
          >
            {SERVICES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="message">Your message (optional)</Label>
        <Textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Tell us your travel dates, number of travellers and any questions…"
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
          className="rounded-xl border-input bg-background focus-visible:ring-emerald-600/40"
        />
      </div>

      <Button
        type="submit"
        size="lg"
        className="cursor-pointer rounded-full bg-gold-500 text-emerald-950 shadow-gold hover:bg-gold-400"
      >
        <MessageCircle className="h-5 w-5" />
        Send via WhatsApp
      </Button>

      <p className="flex items-center justify-center gap-1.5 text-center text-xs text-muted-foreground">
        <Send className="h-3.5 w-3.5" />
        Prefer email? Write to{" "}
        <a href={`mailto:${siteConfig.contact.email}`} className="font-medium text-emerald-700 underline-offset-2 hover:underline">
          {siteConfig.contact.email}
        </a>
      </p>
    </form>
  );
}
