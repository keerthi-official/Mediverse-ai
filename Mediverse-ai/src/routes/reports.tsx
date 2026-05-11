import { createFileRoute } from "@tanstack/react-router";
import { AppLayout } from "@/components/AppLayout";
import { reports } from "@/data/mock";
import { FileText, Sparkles, Upload, Download, Brain } from "lucide-react";

export const Route = createFileRoute("/reports")({
  head: () => ({ meta: [{ title: "Medical Reports — Mediverse AI" }, { name: "description", content: "AI-summarized medical reports and history." }] }),
  component: ReportsPage,
});

const toneStyle = {
  normal: "bg-emerald-100 text-emerald-700",
  attention: "bg-amber-100 text-amber-700",
  critical: "bg-rose-100 text-rose-700",
} as const;

function ReportsPage() {
  return (
    <AppLayout title="Medical Reports">
      <h1 className="mb-1 font-display text-2xl font-bold">Your <span className="text-gradient">Health Records</span></h1>
      <p className="mb-5 text-sm text-muted-foreground">AI-summarized in English & Tamil</p>

      <label className="mb-5 flex cursor-pointer items-center justify-between rounded-3xl border-2 border-dashed border-primary/40 bg-primary/5 p-5 hover:bg-primary/10 transition">
        <div className="flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-2xl gradient-hero text-primary-foreground shadow-glow">
            <Upload className="h-5 w-5" />
          </div>
          <div>
            <div className="font-semibold">Upload Report</div>
            <div className="text-xs text-muted-foreground">PDF or image • AI will summarize instantly</div>
          </div>
        </div>
        <input type="file" className="hidden" accept=".pdf,image/*" />
      </label>

      <div className="mb-5 grid grid-cols-3 gap-3">
        <Stat label="Reports" value={reports.length.toString()} />
        <Stat label="This year" value="3" />
        <Stat label="Doctors" value="4" />
      </div>

      <h2 className="mb-3 font-display text-base font-bold">History Timeline</h2>
      <div className="space-y-3">
        {reports.map((r) => (
          <div key={r.id} className="glass-strong rounded-3xl p-4 shadow-card">
            <div className="flex items-start gap-3">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-emerald-100 text-emerald-600">
                <FileText className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="font-semibold truncate">{r.name}</div>
                    <div className="text-[11px] text-muted-foreground">{r.type} • {r.date}</div>
                  </div>
                  <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium ${toneStyle[r.status]}`}>
                    {r.status}
                  </span>
                </div>
                <div className="mt-3 rounded-2xl bg-primary/5 p-3">
                  <div className="mb-1 flex items-center gap-1.5 text-[10px] font-semibold text-primary">
                    <Brain className="h-3 w-3" /> AI SUMMARY
                  </div>
                  <p className="text-xs leading-relaxed text-foreground/80">{r.summary}</p>
                </div>
                <div className="mt-2 flex items-center justify-between text-[11px] text-muted-foreground">
                  <span>By {r.doctor}</span>
                  <button className="flex items-center gap-1 font-medium text-primary"><Download className="h-3 w-3" /> Download</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 glass-strong rounded-3xl p-4 shadow-card">
        <div className="flex items-center gap-2 text-sm font-semibold"><Sparkles className="h-4 w-4 text-primary" /> Ask MedAI</div>
        <p className="mt-1 text-xs text-muted-foreground">Have a question about your reports? Chat with our AI assistant.</p>
        <button className="mt-3 w-full rounded-2xl gradient-hero py-2.5 text-sm font-medium text-primary-foreground shadow-glow">Open Chat</button>
      </div>
    </AppLayout>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="glass-strong rounded-2xl p-3 text-center shadow-card">
      <div className="font-display text-xl font-bold text-gradient">{value}</div>
      <div className="text-[10px] text-muted-foreground">{label}</div>
    </div>
  );
}
