import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Lock, User, Phone, HeartPulse, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/signup")({
  head: () => ({ meta: [{ title: "Sign up — Mediverse AI" }, { name: "description", content: "Create your Mediverse AI account." }] }),
  component: Signup,
});

function Signup() {
  const nav = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
  const upd = (k: string) => (v: string) => setForm((s) => ({ ...s, [k]: v }));

  return (
    <div className="grid min-h-screen place-items-center px-6 py-10">
      <div className="w-full max-w-sm">
        <div className="mb-6 flex flex-col items-center text-center">
          <div className="grid h-14 w-14 place-items-center rounded-2xl gradient-hero shadow-glow">
            <HeartPulse className="h-7 w-7 text-primary-foreground" />
          </div>
          <h1 className="mt-4 font-display text-2xl font-bold">Create your account</h1>
          <p className="mt-1 text-sm text-muted-foreground">Join the future of healthcare</p>
        </div>

        <form
          onSubmit={(e) => { e.preventDefault(); nav({ to: "/dashboard" }); }}
          className="glass-strong rounded-3xl p-6 shadow-card space-y-4"
        >
          <Field icon={User} placeholder="Full name" value={form.name} onChange={upd("name")} />
          <Field icon={Mail} type="email" placeholder="Email" value={form.email} onChange={upd("email")} />
          <Field icon={Phone} placeholder="Phone number" value={form.phone} onChange={upd("phone")} />
          <Field icon={Lock} type="password" placeholder="Password" value={form.password} onChange={upd("password")} />

          <div className="flex flex-wrap gap-2 pt-1">
            {["Patient", "Doctor", "Admin"].map((r, i) => (
              <button key={r} type="button" className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${i === 0 ? "gradient-hero text-primary-foreground shadow-soft" : "glass text-muted-foreground hover:text-foreground"}`}>
                {r}
              </button>
            ))}
          </div>

          <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-2xl gradient-hero py-3 font-medium text-primary-foreground shadow-glow hover:opacity-95 transition">
            Create Account <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Already have an account? <Link to="/login" className="font-medium text-primary">Sign in</Link>
        </p>
      </div>
    </div>
  );
}

function Field({ icon: Icon, ...props }: any) {
  const { value, onChange, ...rest } = props;
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-muted/60 px-4 py-3 ring-1 ring-border/50 focus-within:ring-2 focus-within:ring-primary transition">
      <Icon className="h-4 w-4 text-muted-foreground" />
      <input
        className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        {...rest}
      />
    </div>
  );
}
