import SectionKicker from "./SectionKicker";

const fields = [
  { id: "name", label: "Name", type: "text", placeholder: "Jane Founder" },
  { id: "company", label: "Company", type: "text", placeholder: "Company, Inc." },
  { id: "email", label: "Work Email", type: "email", placeholder: "jane@company.com" },
];

export default function Contact() {
  return (
    <section id="contact">
      <div className="mx-auto max-w-content px-6 py-24 md:py-32">
        <SectionKicker n="06" label="Start a Conversation" />

        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <h2 className="font-display text-3xl leading-tight text-bone md:text-4xl">
              Let&apos;s see if there&apos;s a fit.
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-mute">
              A founding partner replies personally, usually within two business days.
            </p>
            <div className="mt-10 space-y-3 border-t border-line pt-8 text-sm text-mute">
              <p>
                <span className="text-bone">Email</span> — hello@meridiansecurity.example
              </p>
              <p>
                <span className="text-bone">Based in</span> — Remote-first, global clients
              </p>
              <p>
                <span className="text-bone">Confidentiality</span> — Every engagement begins
                under NDA
              </p>
            </div>
          </div>

          <form className="md:col-span-6 md:col-start-7 space-y-8">
            {fields.map((field) => (
              <div key={field.id}>
                <label
                  htmlFor={field.id}
                  className="mb-2 block text-xs uppercase tracking-wider text-mute"
                >
                  {field.label}
                </label>
                <input
                  id={field.id}
                  name={field.id}
                  type={field.type}
                  required
                  className="w-full border-b border-line bg-transparent py-3 text-sm text-bone outline-none transition focus:border-signal"
                  placeholder={field.placeholder}
                />
              </div>
            ))}
            <div>
              <label
                htmlFor="message"
                className="mb-2 block text-xs uppercase tracking-wider text-mute"
              >
                What are you trying to solve?
              </label>
              <textarea
                id="message"
                name="message"
                rows={3}
                required
                className="w-full border-b border-line bg-transparent py-3 text-sm text-bone outline-none transition focus:border-signal"
                placeholder="A word on your stage, your product, and what's prompting this."
              />
            </div>
            <button
              type="submit"
              className="border border-signal bg-signal px-8 py-3 text-sm font-medium tracking-wide text-ink transition hover:bg-transparent hover:text-signal"
            >
              Send
            </button>
            <p className="text-xs text-mute/50">
              This form is static — wire it to your email provider or a service like
              Formspree before launch.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
