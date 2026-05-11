import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { AppLayout } from "@/components/AppLayout";
import { doctors } from "@/data/mock";
import { Search, Star, MapPin } from "lucide-react";

export const Route = createFileRoute("/doctors/")({
  head: () => ({ meta: [{ title: "Doctors — Mediverse AI" }, { name: "description", content: "Find and book top doctors near you." }] }),
  component: DoctorsPage,
});

const specs = ["All", "Cardiologist", "Neurologist", "Orthopedic", "Dermatologist", "General Physician"];

function DoctorsPage() {
  const [q, setQ] = useState("");
  const [spec, setSpec] = useState("All");
  const list = useMemo(
    () => doctors.filter((d) =>
      (spec === "All" || d.specialization === spec) &&
      (q === "" || d.name.toLowerCase().includes(q.toLowerCase()) || d.hospital.toLowerCase().includes(q.toLowerCase()))
    ),
    [q, spec],
  );

  return (
    <AppLayout title="Find Doctors">
      <h1 className="mb-4 font-display text-2xl font-bold">Find your <span className="text-gradient">specialist</span></h1>

      <div className="mb-4 flex items-center gap-3 rounded-2xl glass-strong px-4 py-3 shadow-card">
        <Search className="h-4 w-4 text-muted-foreground" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search by name, hospital…"
          className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        />
      </div>

      <div className="-mx-5 mb-5 flex gap-2 overflow-x-auto px-5 pb-1">
        {specs.map((s) => (
          <button
            key={s}
            onClick={() => setSpec(s)}
            className={`shrink-0 rounded-full px-4 py-2 text-xs font-medium transition ${
              spec === s ? "gradient-hero text-primary-foreground shadow-soft" : "glass text-muted-foreground hover:text-foreground"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {list.map((d) => (
          <Link key={d.id} to="/doctors/$id" params={{ id: d.id }} className="block glass-strong rounded-3xl p-4 shadow-card hover:scale-[1.01] transition">
            <div className="flex items-start gap-4">
              <div className={`grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${d.color} text-white font-display text-xl font-bold`}>
                {d.initials}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="font-semibold truncate">{d.name}</div>
                    <div className="text-xs text-primary">{d.specialization}</div>
                  </div>
                  <span className={`shrink-0 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium ${
                    d.available ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"
                  }`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${d.available ? "bg-emerald-500" : "bg-rose-500"}`} />
                    {d.available ? "Available" : "Not Available"}
                  </span>
                </div>
                <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                  <MapPin className="h-3 w-3" /> <span className="truncate">{d.hospital}</span>
                </div>
                <div className="mt-2 flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1 text-amber-500"><Star className="h-3 w-3 fill-current" /><span className="font-semibold text-foreground">{d.rating}</span></span>
                  <span className="text-muted-foreground">{d.experience} yrs exp</span>
                  <span className="font-semibold text-foreground">₹{d.fee}</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
        {list.length === 0 && <p className="py-12 text-center text-sm text-muted-foreground">No doctors match your search.</p>}
      </div>
    </AppLayout>
  );
}
