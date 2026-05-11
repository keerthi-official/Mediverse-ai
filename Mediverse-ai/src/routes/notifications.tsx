import { createFileRoute, Link } from "@tanstack/react-router";
import { AppLayout } from "@/components/AppLayout";
import { notifications } from "@/data/mock";
import { ArrowLeft, Calendar, Droplet, FileText, Stethoscope } from "lucide-react";

export const Route = createFileRoute("/notifications")({
  head: () => ({ meta: [{ title: "Notifications — Mediverse AI" }, { name: "description", content: "All your healthcare notifications in one place." }] }),
  component: NotificationsPage,
});

const iconMap = {
  appointment: { icon: Stethoscope, bg: "bg-teal-100", color: "text-teal-600" },
  report: { icon: FileText, bg: "bg-emerald-100", color: "text-emerald-600" },
  blood: { icon: Droplet, bg: "bg-rose-100", color: "text-rose-600" },
  event: { icon: Calendar, bg: "bg-violet-100", color: "text-violet-600" },
} as const;

function NotificationsPage() {
  return (
    <AppLayout hideHeader>
      <div className="mb-5 flex items-center gap-3">
        <Link to="/dashboard" className="grid h-10 w-10 place-items-center rounded-2xl glass">
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <h1 className="font-display text-xl font-bold">Notifications</h1>
      </div>

      <div className="space-y-3">
        {notifications.map((n) => {
          const m = iconMap[n.type];
          const Icon = m.icon;
          return (
            <div key={n.id} className="flex items-start gap-3 glass-strong rounded-3xl p-4 shadow-card">
              <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-2xl ${m.bg} ${m.color}`}>
                <Icon className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2">
                  <div className="font-semibold text-sm">{n.title}</div>
                  <div className="text-[10px] text-muted-foreground">{n.time}</div>
                </div>
                <p className="mt-0.5 text-xs text-muted-foreground">{n.body}</p>
              </div>
            </div>
          );
        })}
      </div>
    </AppLayout>
  );
}
