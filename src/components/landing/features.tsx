import { MapPin, Users, FileSpreadsheet, ShieldCheck, KeyRound, Building2 } from "lucide-react";

const features = [
  {
    icon: MapPin,
    title: "Haversine geofencing",
    desc: "Staff can only clock in when they're physically within your hospital's radius — calculated with the Haversine formula, verified server-side.",
  },
  {
    icon: Users,
    title: "Admin-managed staff",
    desc: "No open sign-ups. Admins add staff from the dashboard; each new hire gets a temporary password by email.",
  },
  {
    icon: FileSpreadsheet,
    title: "Flexible exports",
    desc: "Pull attendance reports by day, week, month, or year — or set a fully custom date range — as clean CSV files.",
  },
  {
    icon: Building2,
    title: "Multi-tenant by design",
    desc: "One platform, many hospitals. Every workspace is fully isolated with its own staff, location, and records.",
  },
  {
    icon: KeyRound,
    title: "Secure by default",
    desc: "Hashed passwords, single-use reset links, and forced password changes on first login keep every account safe.",
  },
  {
    icon: ShieldCheck,
    title: "Built to grow",
    desc: "A clean, modular backend and frontend architecture make it easy to add shifts, payroll, or leave management later.",
  },
];

export function Features() {
  return (
    <section id="features" className="bg-white py-20 sm:py-28">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">Everything you need</span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl text-balance">
            One dashboard for staff and attendance
          </h2>
          <p className="mt-4 text-muted-foreground">
            Purpose-built for hospitals that need accurate, location-verified attendance without extra hardware.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="group rounded-2xl border border-border p-6 transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform group-hover:scale-110">
                <f.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-base font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
