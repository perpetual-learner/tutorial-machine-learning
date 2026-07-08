"use client";

import { useId, useState } from "react";
import Button from "@/components/ui/Button";
import { contactPage } from "@/lib/copy";

const inputCls =
  "w-full rounded-[2px] border border-steel bg-graphite px-4 py-3 text-[15px] text-paper placeholder:text-ash focus:border-ash";
const labelCls = "mb-2 block text-[13.5px] font-medium text-titanium";

function Field({
  label,
  children,
  optional,
}: {
  label: string;
  children: (id: string) => React.ReactNode;
  optional?: boolean;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className={labelCls}>
        {label}
        {optional && <span className="ml-2 font-mono text-[11px] text-ash">optional</span>}
      </label>
      {children(id)}
    </div>
  );
}

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  // NOTE: no submission backend exists yet — [[CONFIRM: form endpoint or
  // destination email]]. The UI is complete; on submit we acknowledge and
  // hold the data client-side only.
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="border border-steel bg-graphite p-8">
        <p className="font-display text-xl font-semibold tracking-tight text-paper">
          Details received.
        </p>
        <p className="mt-3 text-[15px] leading-relaxed text-titanium">
          Submission delivery is being configured — for now, please also reach
          us directly and we&apos;ll pick up your MD savings review from there.
        </p>
        <p className="mt-3 font-mono text-[12px] text-ash">
          [[CONFIRM: destination email / endpoint for form submissions]]
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-6 sm:grid-cols-2" noValidate={false}>
      <Field label="Name">
        {(id) => <input id={id} name="name" required className={inputCls} autoComplete="name" />}
      </Field>
      <Field label="Company name">
        {(id) => <input id={id} name="company" required className={inputCls} autoComplete="organization" />}
      </Field>
      <Field label="Email">
        {(id) => <input id={id} type="email" name="email" required className={inputCls} autoComplete="email" />}
      </Field>
      <Field label="Phone number">
        {(id) => <input id={id} type="tel" name="phone" required className={inputCls} autoComplete="tel" />}
      </Field>
      <Field label="State">
        {(id) => (
          <select id={id} name="state" required className={inputCls} defaultValue="">
            <option value="" disabled>
              Select state
            </option>
            {contactPage.states.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        )}
      </Field>
      <Field label="Industry">
        {(id) => (
          <select id={id} name="industry" required className={inputCls} defaultValue="">
            <option value="" disabled>
              Select industry
            </option>
            {contactPage.industries.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        )}
      </Field>
      <Field label="Monthly TNB bill range">
        {(id) => (
          <select id={id} name="billRange" className={inputCls} defaultValue="">
            <option value="" disabled>
              Select range
            </option>
            {contactPage.billRanges.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        )}
      </Field>
      <Field label="Maximum demand (kW)" optional>
        {(id) => <input id={id} name="md" inputMode="numeric" className={inputCls} placeholder="e.g. 800" />}
      </Field>
      <Field label="Tariff category" optional>
        {(id) => <input id={id} name="tariff" className={inputCls} placeholder="e.g. Medium Voltage General" />}
      </Field>
      <Field label="Upload TNB bill" optional>
        {(id) => (
          <input
            id={id}
            type="file"
            name="bill"
            accept=".pdf,.png,.jpg,.jpeg"
            className="w-full rounded-[2px] border border-steel bg-graphite px-4 py-2.5 text-[13.5px] text-ash file:mr-4 file:rounded-[2px] file:border-0 file:bg-steel file:px-3 file:py-1.5 file:text-[13px] file:text-titanium"
          />
        )}
      </Field>
      <div className="sm:col-span-2">
        <Field label="Message / project details" optional>
          {(id) => <textarea id={id} name="message" rows={5} className={inputCls} />}
        </Field>
      </div>
      <div className="sm:col-span-2">
        <Button type="submit" className="w-full sm:w-auto">
          {contactPage.cta}
        </Button>
      </div>
    </form>
  );
}
