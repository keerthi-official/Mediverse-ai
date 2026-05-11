import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { AppLayout } from "@/components/AppLayout";
import { doctors } from "@/data/mock";
import { ArrowLeft, MapPin, Star, Award, Clock, Languages, Stethoscope } from "lucide-react";

export const Route = createFileRoute("/doctors/$id")({
  head: () => ({ meta: [{ title: "Doctor profile — Mediverse AI" }, { name: "description", content: "View doctor profile and book an appointment." }] }),
  component: DoctorDetail,
  notFoundComponent: () => <div className="grid min-h-screen place-items-center">Doctor not found</div>,
});

function DoctorDetail() {
  const { id } = useParams({ from: "/doctors/$id" });
  const d = doctors.find((x) => x.id === id);
  if (!d) return <AppLayout><p>Not found</p></AppLayout>;

  return (
    <AppLayout hideHeader>
      <div className="-mx-5 -mt-5">
        <div className="relative h-56 overflow-hidden rounded-b-[2.5rem] gradient-hero shadow-glow">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/15 blur-3xl" />
          <Link to="/doctors" className="absolute left-5 top-5 grid h-10 w-10 place-items-center rounded-2xl bg-white/20 text-white backdrop-blur">
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div className="absolute inset-x-0 bottom-6 flex flex-col items-center text-center text-primary-foreground">
            <div className={`grid h-20 w-20 place-items-center rounded-3xl bg-gradient-to-br ${d.color} text-white font-display text-2xl font-bold ring-4 ring-white/40 shadow-glow`}>
              {d.initials}
            </div>
            <h1 className="mt-3 font-display text-xl font-bold">{d.name}</h1>
            <p className="text-sm opacity-90">{d.specialization}</p>
          </div>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-3">
        <Mini icon={Star} label="Rating" value={d.rating.toString()} />
        <Mini icon={Award} label="Experience" value={`${d.experience} yrs`} />
        <Mini icon={Stethoscope} label="Patients" value="2.4k+" />
      </div>

      <Section title="About">
        <p className="text-sm leading-relaxed text-muted-foreground">{d.about}</p>
      </Section>

      <Section title="Hospital">
        <div className="flex items-center gap-3 rounded-2xl bg-muted/60 px-4 py-3">
          <MapPin className="h-4 w-4 text-primary" />
          <div className="flex-1 text-sm font-medium">{d.hospital}</div>
          <span className="text-xs text-muted-foreground">2.1 km</span>
        </div>
      </Section>

      <Section title="Details">
        <div className="grid grid-cols-2 gap-3">
          <Detail icon={Clock} label="Consultation" value="₹" sub={`₹${d.fee} / visit`} />
          <Detail icon={Languages} label="Speaks" value="EN" sub="English, Tamil" />
        </div>
      </Section>

      <div className="sticky bottom-24 mt-6 z-30 -mx-5 px-5">
        <Link
          to="/appointment"
          search={{ doctorId: d.id } as never}
          className={`flex items-center justify-between rounded-3xl p-4 shadow-glow ${
            d.available ? "gradient-hero text-primary-foreground" : "bg-muted text-muted-foreground pointer-events-none"
          }`}
        >
          <div>
            <div className="text-[11px] opacity-90">{d.available ? "Next slot today" : "Currently unavailable"}</div>
            <div className="font-display font-semibold">Book Appointment</div>
          </div>
          <span className="rounded-2xl bg-white/20 px-4 py-2 text-sm font-bold">₹{d.fee}</span>
        </Link>
      </div>
    </AppLayout>
  );
}

function Mini({ icon: Icon, label, value }: any) {
  return (
    <div className="glass-strong rounded-2xl p-3 text-center shadow-card">
      <Icon className="mx-auto h-4 w-4 text-primary" />
      <div className="mt-1 font-display text-base font-bold">{value}</div>
      <div className="text-[10px] text-muted-foreground">{label}</div>
    </div>
  );
}
function Section({ title, children }: any) {
  return (
    <section className="mt-5">
      <h2 className="mb-2 font-display text-sm font-bold">{title}</h2>
      {children}
    </section>
  );
}
function Detail({ icon: Icon, label, sub }: any) {
  return (
    <div className="rounded-2xl bg-muted/60 p-3">
      <div className="flex items-center gap-2 text-xs text-muted-foreground"><Icon className="h-3.5 w-3.5" /> {label}</div>
      <div className="mt-1 text-sm font-semibold">{sub}</div>
    </div>
  );
}
