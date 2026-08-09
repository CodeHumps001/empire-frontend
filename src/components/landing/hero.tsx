import Link from "next/link";
import { ArrowRight, MapPin, ShieldCheck, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />
      <div className="absolute -top-24 right-0 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute top-40 -left-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />

      <div className="container relative py-20 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold text-primary animate-fade-up">
            <ShieldCheck className="h-3.5 w-3.5" />
            Built for hospitals & clinics
          </div>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl animate-fade-up [animation-delay:100ms]">
            Staff attendance, <span className="text-primary">verified by location</span>, not guesswork
          </h1>

          <p className="mt-6 text-base text-muted-foreground sm:text-lg max-w-2xl mx-auto animate-fade-up [animation-delay:200ms]">
            Divine Netcare gives every hospital its own private workspace to onboard staff, track geofenced
            clock-ins, and export attendance reports — without spreadsheets, without guesswork.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 animate-fade-up [animation-delay:300ms]">
            <Button size="lg" asChild>
              <Link href="/register">
                Get started <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="#how-it-works">See how it works</a>
            </Button>
          </div>
        </div>

        {/* Floating preview card */}
        <div className="relative mx-auto mt-16 max-w-4xl animate-fade-up [animation-delay:400ms]">
          <div className="rounded-3xl border border-border bg-white shadow-2xl shadow-primary/10 p-2 sm:p-4">
            <div className="rounded-2xl bg-gradient-to-br from-orange-50 to-white p-6 sm:p-10">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { icon: MapPin, label: "Geofenced clock-in", desc: "Verified within 150m of site" },
                  { icon: Clock, label: "Live status", desc: "See who's on shift, instantly" },
                  { icon: ShieldCheck, label: "Multi-tenant", desc: "Each hospital, fully isolated" },
                ].map((f) => (
                  <div key={f.label} className="rounded-2xl bg-white border border-border p-4 text-left shadow-sm animate-float">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary mb-3">
                      <f.icon className="h-5 w-5" />
                    </div>
                    <p className="text-sm font-semibold">{f.label}</p>
                    <p className="text-xs text-muted-foreground mt-1">{f.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
