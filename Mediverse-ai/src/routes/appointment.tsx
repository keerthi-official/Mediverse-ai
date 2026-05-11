import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { AppLayout } from "@/components/AppLayout";
import { doctors, timeSlots } from "@/data/mock";
import { ArrowLeft, Calendar, CheckCircle2, Clock, QrCode, Sparkles, Ticket } from "lucide-react";
import { toast } from "sonner";

type Search = { doctorId?: string };

export const Route = createFileRoute("/appointment")({
  head: () => ({ meta: [{ title: "Book Appointment — Mediverse AI" }, { name: "description", content: "Smart calendar booking with AI waiting time prediction." }] }),
  validateSearch: (s: Record<string, unknown>): Search => ({ doctorId: typeof s.doctorId === "string" ? s.doctorId : undefined }),
  component: Appointment,
});

function days() {
  const out: { d: Date; label: string; day: string }[] = [];
  const base = new Date();
  for (let i = 0; i < 10; i++) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    out.push({
      d,
      label: i === 0 ? "Today" : i === 1 ? "Tom" : d.toLocaleDateString("en", { weekday: "short" }),
      day: d.getDate().toString(),
    });
  }
  return out;
}

function Appointment() {
  const nav = useNavigate();
  const { doctorId } = Route.useSearch();
  const doctor = doctors.find((d) => d.id === doctorId) ?? doctors[0];
  const dayList = days();
  const [dayIdx, setDayIdx] = useState(0);
  const [slot, setSlot] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  if (confirmed) {
    return (
      <AppLayout hideHeader>
        <div className="grid min-h-[80vh] place-items-center">
          <div className="w-full max-w-sm text-center">
            <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-emerald-100">
              <CheckCircle2 className="h-10 w-10 text-emerald-600" />
            </div>
            <h1 className="mt-4 font-display text-2xl font-bold">Booking Confirmed</h1>
            <p className="mt-1 text-sm text-muted-foreground">Your digital token has been issued.</p>

            <div className="mt-6 glass-strong rounded-3xl p-6 shadow-glow">
              <div className="grid place-items-center rounded-2xl bg-foreground/95 p-4">
                <QrCode className="h-32 w-32 text-background" />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 text-left">
                <Info label="Token" value="#A14" />
                <Info label="Queue" value="3rd" />
                <Info label="Doctor" value={doctor.name} />
                <Info label="Time" value={`${dayList[dayIdx].label} • ${slot}`} />
              </div>
              <div className="mt-4 rounded-2xl bg-primary/10 p-3 text-xs text-primary">
                <Sparkles className="mr-1 inline h-3 w-3" /> AI predicted wait: ~12 min
              </div>
            </div>
            <button onClick={() => nav({ to: "/dashboard" })} className="mt-6 w-full rounded-2xl gradient-hero py-3 font-medium text-primary-foreground shadow-glow">
              Back to Dashboard
            </button>
          </div>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout hideHeader>
      <div className="mb-4 flex items-center gap-3">
        <button onClick={() => history.back()} className="grid h-10 w-10 place-items-center rounded-2xl glass">
          <ArrowLeft className="h-4 w-4" />
        </button>
        <div>
          <h1 className="font-display text-lg font-bold">Book Appointment</h1>
          <p className="text-xs text-muted-foreground">{doctor.name} • {doctor.specialization}</p>
        </div>
      </div>

      <div className="glass-strong rounded-3xl p-4 shadow-card">
        <div className="mb-2 flex items-center gap-2 text-sm font-semibold"><Calendar className="h-4 w-4 text-primary" /> Select Date</div>
        <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
          {dayList.map((d, i) => (
            <button
              key={i}
              onClick={() => setDayIdx(i)}
              className={`min-w-[60px] shrink-0 rounded-2xl px-3 py-2.5 text-center transition ${
                i === dayIdx ? "gradient-hero text-primary-foreground shadow-soft" : "bg-muted/60 hover:bg-muted"
              }`}
            >
              <div className="text-[10px] font-medium opacity-90">{d.label}</div>
              <div className="font-display text-lg font-bold">{d.day}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 glass-strong rounded-3xl p-4 shadow-card">
        <div className="mb-3 flex items-center gap-2 text-sm font-semibold"><Clock className="h-4 w-4 text-primary" /> Select Time</div>
        <div className="grid grid-cols-3 gap-2">
          {timeSlots.map((t, i) => {
            const disabled = i % 4 === 3;
            const active = slot === t;
            return (
              <button
                key={t}
                disabled={disabled}
                onClick={() => setSlot(t)}
                className={`rounded-2xl px-2 py-2.5 text-xs font-medium transition ${
                  disabled ? "bg-muted/40 text-muted-foreground/50 line-through"
                  : active ? "gradient-hero text-primary-foreground shadow-soft"
                  : "bg-muted/60 hover:bg-accent"
                }`}
              >
                {t}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-4 glass-strong rounded-3xl p-4 shadow-card">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-2xl gradient-hero text-primary-foreground">
            <Sparkles className="h-4 w-4" />
          </div>
          <div className="text-xs">
            <div className="font-semibold">AI Wait Prediction</div>
            <div className="text-muted-foreground">~12 min based on live queue & doctor pace</div>
          </div>
        </div>
      </div>

      <label className="mt-4 flex items-center gap-3 rounded-2xl bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
        <input type="checkbox" className="accent-rose-500" /> Request emergency priority token
      </label>

      <div className="sticky bottom-24 mt-6 z-30 flex items-center justify-between glass-strong rounded-3xl p-3 shadow-glow">
        <div className="flex items-center gap-2 px-2">
          <Ticket className="h-4 w-4 text-primary" />
          <div>
            <div className="text-[10px] text-muted-foreground">Total</div>
            <div className="font-display font-bold">₹{doctor.fee}</div>
          </div>
        </div>
        <button
          onClick={() => {
            if (!slot) return toast.error("Please pick a time slot");
            setConfirmed(true);
          }}
          className="flex-1 ml-3 rounded-2xl gradient-hero py-3 font-medium text-primary-foreground shadow-glow"
        >
          Confirm Booking
        </button>
      </div>
    </AppLayout>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-muted/60 p-2">
      <div className="text-[10px] text-muted-foreground">{label}</div>
      <div className="text-sm font-semibold truncate">{value}</div>
    </div>
  );
}
