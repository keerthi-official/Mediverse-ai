import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Lock, HeartPulse, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Login — Mediverse AI" }, { name: "description", content: "Sign in to your Mediverse AI account." }] }),
  component: Login,
});

function Login() {
  const nav = useNavigate();
  const [email, setEmail] = useState("patient@mediverse.ai");
  const [pwd, setPwd] = useState("demo1234");

  return (
    <div className="grid min-h-screen place-items-center px-6 py-10">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="grid h-14 w-14 place-items-center rounded-2xl gradient-hero shadow-glow">
            <HeartPulse className="h-7 w-7 text-primary-foreground" />
          </div>
          <h1 className="mt-4 font-display text-2xl font-bold">Welcome back</h1>
          <p className="mt-1 text-sm text-muted-foreground">Sign in to continue your care journey</p>
        </div>

        <form
          onSubmit={(e) => { e.preventDefault(); nav({ to: "/dashboard" }); }}
          className="glass-strong rounded-3xl p-6 shadow-card space-y-4"
        >
          <Field icon={Mail} type="email" placeholder="Email address" value={email} onChange={setEmail} />
          <Field icon={Lock} type="password" placeholder="Password" value={pwd} onChange={setPwd} />

          <div className="flex items-center justify-between text-xs">
            <label className="flex items-center gap-2 text-muted-foreground">
              <input type="checkbox" className="h-3.5 w-3.5 accent-[var(--primary)]" /> Remember me
            </label>
            <a className="text-primary font-medium" href="#">Forgot password?</a>
          </div>

          <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-2xl gradient-hero py-3 font-medium text-primary-foreground shadow-glow hover:opacity-95 transition">
            Sign In <ArrowRight className="h-4 w-4" />
          </button>

          <div className="relative my-2 text-center text-xs text-muted-foreground">
            <span className="bg-card px-2 relative z-10">or continue with</span>
            <span className="absolute left-0 right-0 top-1/2 -z-0 h-px bg-border" />
          </div>

          <div className="grid grid-cols-3 gap-2">
            {["Google", "Apple", "Phone"].map((p) => (
              <button key={p} type="button" className="rounded-2xl glass py-2.5 text-xs font-medium hover:bg-accent transition">{p}</button>
            ))}
          </div>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          New here? <Link to="/signup" className="font-medium text-primary">Create an account</Link>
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
