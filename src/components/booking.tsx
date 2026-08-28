import { useMemo, useState, type FormEvent } from "react";
import { Check, MessageCircle } from "lucide-react";
import { toast } from "sonner";
import {
  DISCLAIMER,
  PACKAGES,
  WHATSAPP_DISPLAY,
  formatBookingMessage,
  isValidPhone,
  normalizePhone,
  whatsappUrl,
} from "@/lib/copy";
import { useBookingStore } from "@/lib/booking-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Reveal } from "@/components/reveal";
import { SectionHead } from "@/components/section-head";
import { cn } from "@/lib/utils";

type FieldErrors = {
  name?: string;
  phone?: string;
  laptop?: string;
};

export function Booking() {
  const packageId = useBookingStore((s) => s.packageId);
  const setPackageId = useBookingStore((s) => s.setPackageId);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [laptop, setLaptop] = useState("");
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [shake, setShake] = useState(false);

  const message = useMemo(
    () =>
      formatBookingMessage({
        name,
        phone: phone.trim() ? normalizePhone(phone) : phone,
        laptop,
        packageId,
        note,
      }),
    [name, phone, laptop, packageId, note],
  );

  function validate(): FieldErrors {
    const next: FieldErrors = {};
    if (!name.trim()) next.name = "Nama wajib diisi.";
    if (!phone.trim()) next.phone = "Nomor HP wajib diisi.";
    else if (!isValidPhone(phone))
      next.phone = "Nomor tidak valid. Contoh: 081234567890.";
    if (!laptop.trim()) next.laptop = "Tipe laptop wajib diisi.";
    return next;
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) {
      setShake(true);
      window.setTimeout(() => setShake(false), 420);
      toast.error("Lengkapi data dulu sebelum kirim.");
      const first = next.name
        ? "booking-name"
        : next.phone
          ? "booking-phone"
          : "booking-laptop";
      document.getElementById(first)?.focus();
      return;
    }

    const payload = formatBookingMessage({
      name: name.trim(),
      phone: normalizePhone(phone),
      laptop: laptop.trim(),
      packageId,
      note: note.trim(),
    });
    const url = whatsappUrl(payload);
    const opened = window.open(url, "_blank", "noopener,noreferrer");
    if (opened == null) {
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
    }
    toast.success("Membuka WhatsApp…");
  }

  return (
    <section id="booking" className="scroll-mt-14 border-b border-border">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <Reveal>
          <SectionHead
            kicker="Booking"
            title="Isi data, kirim WA"
            body={`Lengkapi nama, nomor, laptop, dan paket. Submit membuka chat WhatsApp ke ${WHATSAPP_DISPLAY}.`}
          />
        </Reveal>

        <Reveal>
          <form
            onSubmit={onSubmit}
            className="grid gap-6 rounded-2xl bg-surface p-5 shadow-border sm:p-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8 lg:p-7"
            noValidate
          >
            <div className="flex flex-col gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  id="booking-name"
                  label="Nama"
                  error={errors.name}
                  shake={shake}
                  value={name}
                  onChange={(v) => {
                    setName(v);
                    if (errors.name) setErrors((e) => ({ ...e, name: undefined }));
                  }}
                  placeholder="Nama pemesan"
                  autoComplete="name"
                />
                <Field
                  id="booking-phone"
                  label="Nomor HP"
                  error={errors.phone}
                  shake={shake}
                  value={phone}
                  onChange={(v) => {
                    setPhone(v);
                    if (errors.phone)
                      setErrors((e) => ({ ...e, phone: undefined }));
                  }}
                  placeholder="08xxxxxxxxxx"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  id="booking-laptop"
                  label="Tipe laptop"
                  error={errors.laptop}
                  shake={shake}
                  value={laptop}
                  onChange={(v) => {
                    setLaptop(v);
                    if (errors.laptop)
                      setErrors((e) => ({ ...e, laptop: undefined }));
                  }}
                  placeholder="Contoh: Asus TUF F15"
                />
                <Field
                  id="booking-note"
                  label="Keluhan (opsional)"
                  value={note}
                  onChange={setNote}
                  placeholder="Panas, fan berisik…"
                />
              </div>
              <fieldset>
                <legend className="mb-2.5 text-sm font-medium text-fg">
                  Paket
                </legend>
                <div className="grid gap-2">
                  {PACKAGES.map((pkg) => {
                    const selected = packageId === pkg.id;
                    return (
                      <label
                        key={pkg.id}
                        className={cn(
                          "flex min-h-12 cursor-pointer items-center justify-between gap-3 rounded-lg px-3.5 py-2.5 text-sm transition-[background-color,box-shadow,color] duration-fast ease-smooth-out",
                          selected
                            ? "bg-primary/10 text-fg shadow-[0_0_0_1px_var(--color-primary)]"
                            : "text-muted shadow-border hover:bg-elevated",
                        )}
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className={cn(
                              "grid size-4 shrink-0 place-items-center rounded-full transition-[background-color,box-shadow] duration-fast ease-out",
                              selected
                                ? "bg-primary"
                                : "shadow-[inset_0_0_0_1px_var(--color-border)]",
                            )}
                          >
                            <Check
                              className={cn(
                                "size-2.5 text-primary-fg transition-[opacity,transform,filter] duration-fast ease-smooth-out",
                                selected
                                  ? "scale-100 opacity-100 blur-none"
                                  : "scale-[0.25] opacity-0 blur-[4px]",
                              )}
                              strokeWidth={3}
                            />
                          </span>
                          <input
                            type="radio"
                            name="paket"
                            value={pkg.id}
                            checked={selected}
                            onChange={() => setPackageId(pkg.id)}
                            className="sr-only"
                            suppressHydrationWarning
                          />
                          {pkg.name}
                        </span>
                        <span className="tabular-nums text-fg">
                          {pkg.priceLabel}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            </div>

            <div className="flex flex-col">
              <p className="text-sm font-medium text-fg">Pratinjau pesan</p>
              <pre className="mt-2 min-h-40 flex-1 whitespace-pre-wrap rounded-lg bg-bg px-4 py-3 font-sans text-sm leading-relaxed text-muted shadow-border">
                {message}
              </pre>
              <Button type="submit" size="lg" className="mt-4 w-full">
                <MessageCircle className="size-4" strokeWidth={2} />
                Kirim ke WhatsApp
              </Button>
              <p className="mt-3 text-xs leading-relaxed text-subtle">
                Chat langsung ke {WHATSAPP_DISPLAY}. {DISCLAIMER}
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  placeholder,
  error,
  shake,
  type = "text",
  inputMode,
  autoComplete,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  error?: string;
  shake?: boolean;
  type?: string;
  inputMode?: "tel" | "text";
  autoComplete?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-1.5", error && shake && "field-shake")}>
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        type={type}
        inputMode={inputMode}
        autoComplete={autoComplete}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      {error ? (
        <p id={`${id}-error`} className="text-xs text-warn">
          {error}
        </p>
      ) : null}
    </div>
  );
}
