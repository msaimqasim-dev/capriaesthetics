import { useEffect, useState, type FormEvent } from "react";
import { Eyebrow, TextLink } from "../components/ui";
import { INQUIRY_EVENT } from "../lib/booking";
import { contact, inquiryOptions, provider, site } from "../data/site";

type FormState = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  interest: string;
  eventDate: string;
  groupSize: string;
  eventLocation: string;
  message: string;
  website: string; // honeypot — must remain empty
};

const empty: FormState = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  interest: "",
  eventDate: "",
  groupSize: "",
  eventLocation: "",
  message: "",
  website: "",
};

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const phoneRe = /^[0-9+()\-.\s]{7,20}$/;

function validate(v: FormState) {
  const e: Partial<Record<keyof FormState, string>> = {};
  if (!v.firstName.trim()) e.firstName = "Please enter your first name.";
  if (!v.lastName.trim()) e.lastName = "Please enter your last name.";
  if (!v.email.trim()) e.email = "Please enter your email address.";
  else if (!emailRe.test(v.email.trim())) {
    e.email = "Please enter a valid email address, such as name@example.com.";
  }
  if (v.phone.trim() && !phoneRe.test(v.phone.trim())) {
    e.phone = "Please enter a valid phone number, or leave this field blank.";
  }
  if (!v.interest) e.interest = "Please choose what you are interested in.";
  if (!v.message.trim()) e.message = "Please share a short message about your inquiry.";
  else if (v.message.trim().length < 10) {
    e.message = "Please add a little more detail (at least 10 characters).";
  }
  return e;
}

/**
 * Section 12 — Let's Connect & Integrated Instagram
 * 40/60 dark-and-light editorial split turning a conventional form into
 * an elevated personal invitation, eliminating the separate empty Instagram block.
 */
export function Contact() {
  const [values, setValues] = useState<FormState>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<{
    kind: "idle" | "unavailable" | "sending" | "sent" | "error";
    msg: string;
  }>({ kind: "idle", msg: "" });

  useEffect(() => {
    const onInquiry = (e: Event) => {
      const option = (e as CustomEvent<string>).detail;
      setValues((v) => ({ ...v, interest: option }));
      setErrors((x) => ({ ...x, interest: undefined }));
      setStatus({ kind: "idle", msg: "" });
    };
    window.addEventListener(INQUIRY_EVENT, onInquiry);
    return () => window.removeEventListener(INQUIRY_EVENT, onInquiry);
  }, []);

  const showEvent = values.interest === "Private events";
  const set = (k: keyof FormState) => (e: { target: { value: string } }) => {
    const val = e.target.value;
    setValues((v) => ({ ...v, [k]: val }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }));
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (values.website) return; // honeypot tripped
    const errs = validate(values);
    setErrors(errs);
    const firstKey = Object.keys(errs)[0] as keyof FormState | undefined;
    if (firstKey) {
      document.getElementById(`f-${firstKey}`)?.focus();
      setStatus({ kind: "error", msg: "Please review the highlighted fields above." });
      return;
    }

    if (!contact.formEndpoint) {
      // Design preview: nothing is submitted, persisted, or transmitted to analytics.
      setStatus({
        kind: "unavailable",
        msg: "Form submission is not connected in this design preview, so your inquiry was not sent and no details were stored. Please connect via Instagram @injectorcapri until the secure inquiry backend is activated.",
      });
      return;
    }

    setStatus({ kind: "sending", msg: "Sending your inquiry…" });
    try {
      const { website, ...payload } = values;
      void website;
      const res = await fetch(contact.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(String(res.status));
      setValues(empty);
      setStatus({
        kind: "sent",
        msg: "Thank you. Your inquiry has been received, and Capri will follow up.",
      });
    } catch {
      setStatus({
        kind: "error",
        msg: "Something went wrong and your inquiry was not sent. Please try again later.",
      });
    }
  }

  const err = (k: keyof FormState) =>
    errors[k] ? (
      <p className="field__error" id={`e-${k}`} role="alert">
        {errors[k]}
      </p>
    ) : null;
  const describedBy = (k: keyof FormState) => (errors[k] ? `e-${k}` : undefined);

  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-title">
      <div className="contact-split">
        {/* Left 40% dark espresso/olive personal invitation + integrated Instagram */}
        <div className="contact-invite">
          <div className="contact-invite__inner" data-reveal>
            <Eyebrow tone="champagne">Let&apos;s Connect</Eyebrow>
            <h2 id="contact-title" className="display display--lg">
              Let&apos;s begin
              <br />
              <em className="display__italic">with you.</em>
            </h2>
            <p className="contact-invite__desc">
              Have questions about aesthetic treatments, appointments, private events, or
              collaborations? I&apos;d love to hear from you.
            </p>

            <dl className="contact-invite__meta">
              <div>
                <dt>Provider</dt>
                <dd>
                  {provider.name}, {provider.credentials}
                </dd>
              </div>
              <div>
                <dt>Service Area</dt>
                <dd>Scottsdale &amp; Phoenix, Arizona</dd>
              </div>
              <div>
                <dt>Instagram</dt>
                <dd>
                  <a href={site.instagram.url} target="_blank" rel="noopener noreferrer">
                    {site.instagram.handle}
                  </a>
                </dd>
              </div>
              {contact.email && (
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href={`mailto:${contact.email}`}>{contact.email}</a>
                  </dd>
                </div>
              )}
              {contact.phone && (
                <div>
                  <dt>Phone</dt>
                  <dd>
                    <a href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`}>{contact.phone}</a>
                  </dd>
                </div>
              )}
            </dl>

            {/* Integrated authentic Instagram feature (replaces standalone empty gallery) */}
            <div id="instagram" className="contact-social">
              {provider.portraitMobile && (
                <div className="contact-social__avatar">
                  <img
                    src={provider.portraitMobile}
                    alt="Portrait of Capri Wagenti, BSN, RN"
                    width={640}
                    height={793}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              )}
              <div className="contact-social__body">
                <h3 className="contact-social__title">A little closer to my world.</h3>
                <p>
                  Follow along for aesthetic education, skincare insights, and a closer look at my
                  approach to beauty and wellness.
                </p>
                <TextLink href={site.instagram.url} tone="champagne" external arrow="↗">
                  Follow Capri on Instagram
                </TextLink>
              </div>
            </div>
          </div>
        </div>

        {/* Right 60% seamless editorial ivory inquiry form */}
        <div className="contact-form-wrap">
          <form
            className="form"
            data-reveal
            onSubmit={onSubmit}
            noValidate
            aria-describedby="form-privacy"
          >
            <div className="form__row">
              <div className="field">
                <label htmlFor="f-firstName">
                  First Name <span aria-hidden="true">*</span>
                </label>
                <input
                  id="f-firstName"
                  name="firstName"
                  autoComplete="given-name"
                  required
                  value={values.firstName}
                  onChange={set("firstName")}
                  aria-invalid={!!errors.firstName}
                  aria-describedby={describedBy("firstName")}
                />
                {err("firstName")}
              </div>
              <div className="field">
                <label htmlFor="f-lastName">
                  Last Name <span aria-hidden="true">*</span>
                </label>
                <input
                  id="f-lastName"
                  name="lastName"
                  autoComplete="family-name"
                  required
                  value={values.lastName}
                  onChange={set("lastName")}
                  aria-invalid={!!errors.lastName}
                  aria-describedby={describedBy("lastName")}
                />
                {err("lastName")}
              </div>
            </div>

            <div className="form__row">
              <div className="field">
                <label htmlFor="f-email">
                  Email Address <span aria-hidden="true">*</span>
                </label>
                <input
                  id="f-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={values.email}
                  onChange={set("email")}
                  aria-invalid={!!errors.email}
                  aria-describedby={describedBy("email")}
                />
                {err("email")}
              </div>
              <div className="field">
                <label htmlFor="f-phone">
                  Phone Number <span className="field__opt">(optional)</span>
                </label>
                <input
                  id="f-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  value={values.phone}
                  onChange={set("phone")}
                  aria-invalid={!!errors.phone}
                  aria-describedby={describedBy("phone")}
                />
                {err("phone")}
              </div>
            </div>

            <div className="field">
              <label htmlFor="f-interest">
                I&apos;m Interested In <span aria-hidden="true">*</span>
              </label>
              <select
                id="f-interest"
                name="interest"
                required
                value={values.interest}
                onChange={set("interest")}
                aria-invalid={!!errors.interest}
                aria-describedby={describedBy("interest")}
              >
                <option value="">Select an option</option>
                {inquiryOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              {err("interest")}
            </div>

            {showEvent && (
              <fieldset className="form__event">
                <legend>
                  Private Event Details <span className="field__opt">(optional)</span>
                </legend>
                <div className="form__row">
                  <div className="field">
                    <label htmlFor="f-eventDate">Preferred Date</label>
                    <input
                      id="f-eventDate"
                      name="eventDate"
                      type="text"
                      placeholder="Month or preferred weekend"
                      value={values.eventDate}
                      onChange={set("eventDate")}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="f-groupSize">Approximate Group Size</label>
                    <input
                      id="f-groupSize"
                      name="groupSize"
                      type="text"
                      inputMode="numeric"
                      placeholder="For example, 6"
                      value={values.groupSize}
                      onChange={set("groupSize")}
                    />
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="f-eventLocation">Event Location</label>
                  <input
                    id="f-eventLocation"
                    name="eventLocation"
                    type="text"
                    placeholder="City or neighborhood in the Valley"
                    value={values.eventLocation}
                    onChange={set("eventLocation")}
                  />
                </div>
              </fieldset>
            )}

            <div className="field">
              <label htmlFor="f-message">
                Message <span aria-hidden="true">*</span>
              </label>
              <textarea
                id="f-message"
                name="message"
                rows={4}
                required
                value={values.message}
                onChange={set("message")}
                aria-invalid={!!errors.message}
                aria-describedby={describedBy("message")}
              />
              {err("message")}
            </div>

            {/* Honeypot field: hidden from visitors and assistive tech */}
            <div className="hp" aria-hidden="true">
              <label htmlFor="f-website">Website</label>
              <input
                id="f-website"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={values.website}
                onChange={set("website")}
              />
            </div>

            <p id="form-privacy" className="form__privacy">
              Please do not include sensitive medical information, medical histories, or clinical
              photographs in this form. Medical information should be shared through the appropriate
              secure clinical platform.
            </p>

            <div className="form__actions">
              <button
                type="submit"
                className="btn btn--light"
                disabled={status.kind === "sending"}
              >
                <span>{status.kind === "sending" ? "Sending" : "Send Inquiry"}</span>
                <span className="btn__arrow" aria-hidden="true">
                  →
                </span>
              </button>
              {!contact.formEndpoint && (
                <span className="form__preview-hint">Design preview — backend pending</span>
              )}
            </div>

            {status.msg && (
              <p
                className={`form__status form__status--${status.kind}`}
                role="status"
                aria-live="polite"
              >
                {status.msg}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
