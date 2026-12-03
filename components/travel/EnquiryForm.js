"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useActionState, useState } from "react";
import { submitEnquiry } from "@/app/plan-your-kora/actions";
import { estimateNights } from "@/utils/itineraries.mjs";

const inputClass = "mt-2 min-h-11 w-full rounded-xl border border-line bg-paper px-3 py-2.5 text-base font-normal text-ink sm:text-sm";

const travelerFields = [
  ["nights", "Nights in Bhutan", 3, 16],
  ["adults", "Adults (12+)", 1, 20],
  ["childrenCount", "Children (6–11)", 0, 20],
];

export function EnquiryForm({ journeys, attemptId }) {
  const query = useSearchParams();
  const linkedTour = journeys.find(({ id }) => id === query.get("tour"));

  return (
    <TripForm
      attemptId={attemptId}
      journeys={journeys}
      key={linkedTour?.id ?? "general"}
      initialFields={{
        name: "",
        email: "",
        tour: linkedTour?.id ?? "",
        nights: estimateNights(linkedTour) ?? 7,
        adults: 2,
        childrenCount: 0,
        message: "",
      }}
    />
  );
}

function TripForm({ initialFields, journeys, attemptId }) {
  const [fields, setFields] = useState(initialFields);
  const [state, action, pending] = useActionState(submitEnquiry.bind(null, attemptId), {});
  const selectedTour = journeys.find(({ id }) => id === fields.tour);
  const suggestedNights = estimateNights(selectedTour);

  function update({ target: { name, value } }) {
    setFields((current) => ({ ...current, [name]: value }));
  }

  return (
    <section className="section site-container" aria-labelledby="enquiry-title">
      <div className="panel mx-auto max-w-3xl p-6 sm:p-9 lg:p-12">
        <h2 id="enquiry-title" className="text-4xl sm:text-5xl">Trip enquiry</h2>
        {state.success ? (
          <div className="mt-5">
            <p role="status" className="rounded-xl bg-teal/10 p-4 font-semibold text-teal">Thank you. Your enquiry has been received. We’ll reply to the email address you provided.</p>
            <Link className="button mt-5" href="/tours">Back to curated tours</Link>
          </div>
        ) : (
          <form action={action} className="mt-6" aria-busy={pending}>
            {selectedTour && (
              <div className="mb-6 rounded-xl border border-line bg-paper px-4 py-3">
                <p className="text-xs font-semibold text-teal">Selected tour</p>
                <p className="mt-1 font-semibold text-ink">{selectedTour.title}</p>
                {suggestedNights !== undefined && <p className="mt-1 text-sm text-muted">Suggested stay: {suggestedNights} nights</p>}
              </div>
            )}
            <fieldset disabled={pending} className="grid min-w-0 gap-7 disabled:opacity-70">
              <fieldset className="grid min-w-0 gap-4">
                <legend className="mb-3 font-serif text-2xl font-semibold">Trip details</legend>
                <label className="text-sm font-semibold">Tour
                  <select className={inputClass} name="tour" value={fields.tour} onChange={update}>
                    <option value="">Help me choose a tour</option>
                    {journeys.map(({ id, title }) => <option key={id} value={id}>{title}</option>)}
                  </select>
                </label>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
                  {travelerFields.map(([name, label, min, max]) => (
                    <label key={name} className="text-sm font-semibold first:col-span-2 sm:first:col-span-1">{label}
                      <input className={inputClass} type="number" name={name} min={min} max={max} required value={fields[name]} onChange={update} />
                    </label>
                  ))}
                </div>
                <label className="text-sm font-semibold">Trip notes <span className="font-normal text-muted">(optional)</span>
                  <textarea className={inputClass} name="message" rows={4} maxLength={1500} value={fields.message} onChange={update} placeholder="Preferred dates, interests, or questions. Mention any children under 6 here." />
                </label>
              </fieldset>
              <fieldset className="min-w-0">
                <legend className="mb-3 font-serif text-2xl font-semibold">Contact details</legend>
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="text-sm font-semibold">Full name
                    <input className={inputClass} name="name" value={fields.name} onChange={update} autoComplete="name" required maxLength={100} />
                  </label>
                  <label className="text-sm font-semibold">Email address
                    <input className={inputClass} type="email" name="email" value={fields.email} onChange={update} autoComplete="email" required maxLength={254} />
                  </label>
                </div>
              </fieldset>
              <div hidden>
                <label>Website <input name="website" type="text" autoComplete="off" tabIndex={-1} /></label>
              </div>
              <p className="text-sm text-muted">We’ll review your trip details and reply by email. Please leave out passport and payment information.</p>
              {state.error && <p role="alert" className="rounded-xl bg-maroon/10 p-3 text-sm font-semibold text-maroon">{state.error}</p>}
              <button className="button justify-self-start" type="submit">{pending ? "Sending enquiry…" : "Send trip enquiry"}</button>
            </fieldset>
          </form>
        )}
      </div>
    </section>
  );
}
