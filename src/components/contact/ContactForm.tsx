"use client";

import { useState, type FormEvent } from "react";
import { LuSend } from "react-icons/lu";
import { buttonClass } from "@/components/ui/links";

type Props = {
  email: string;
  labels: {
    name: string;
    reply: string;
    message: string;
    send: string;
    hint: string;
    opened: string;
    /** Contains {name}. */
    subject: string;
  };
};

const fieldClass =
  "mt-1 block w-full rounded-md border border-gold bg-white px-3.5 py-3 text-ink";

/**
 * The site has no mail service, so this writes the message in the visitor's
 * own email app, addressed to the office. To send it directly instead,
 * replace openEmailApp with a Server Action that calls a mail service.
 */
export function ContactForm({ email, labels }: Props) {
  const [opened, setOpened] = useState(false);

  function openEmailApp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const read = (field: string) => String(data.get(field) ?? "").trim();
    const subject = labels.subject.replace("{name}", () => read("name"));
    const body = [
      read("message"),
      "",
      `${labels.name}: ${read("name")}`,
      `${labels.reply}: ${read("reply")}`,
    ].join("\r\n");
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  return (
    <form onSubmit={openEmailApp} className="mt-4 grid gap-3">
      <label>
        {labels.name}
        <input name="name" required autoComplete="name" className={fieldClass} />
      </label>
      <label>
        {labels.reply}
        <input name="reply" required className={fieldClass} />
      </label>
      <label>
        {labels.message}
        {/* Email apps cut off very long links, hence the limit. */}
        <textarea
          name="message"
          required
          rows={4}
          maxLength={1000}
          className={fieldClass}
        />
      </label>
      <div className="mt-2">
        <button type="submit" className={buttonClass("crimson")}>
          <LuSend aria-hidden className="size-4" />
          {labels.send}
        </button>
        <p role="status" className="mt-2 text-sm text-ink/85">
          {opened ? labels.opened : labels.hint}
        </p>
      </div>
    </form>
  );
}
