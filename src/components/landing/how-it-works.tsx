import { UserPlus, MapPin, BarChart3 } from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    title: "Admin adds staff",
    desc: "From the dashboard, admins add a new staff member. They instantly receive an email with login details and a temporary password.",
  },
  {
    icon: MapPin,
    title: "Staff clock in on-site",
    desc: "On arrival, staff tap Clock In. Their device location is checked against the hospital's coordinates using the Haversine formula.",
  },
  {
    icon: BarChart3,
    title: "Admin reviews & exports",
    desc: "Admins see live attendance, filter by staff or date, and export CSV reports for payroll or compliance in seconds.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-orange-50/60 py-20 sm:py-28">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">Simple by design</span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl text-balance">How it works</h2>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-6">
          {steps.map((s, i) => (
            <div key={s.title} className="relative text-center md:text-left">
              <div className="mx-auto md:mx-0 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/30">
                <s.icon className="h-7 w-7" />
              </div>
              <span className="mt-4 block text-xs font-bold text-primary">STEP {i + 1}</span>
              <h3 className="mt-1 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
