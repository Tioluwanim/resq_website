import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Mail, Lock, User, Building, ArrowRight } from "lucide-react";
import resqLogo from "@/assets/resq-logo.jpeg";

const Signup = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const defaultRole = searchParams.get("role") === "org" ? "organization" : "volunteer";
  
  const [role, setRole] = useState(defaultRole);
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(role === "volunteer" ? "/volunteer" : "/org");
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 hex-pattern opacity-20" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-[100px]" />

      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-4">
            <img src={resqLogo} alt="ResQ" className="h-12 w-12 rounded-lg" />
            <span className="text-2xl font-bold font-display gradient-text">ResQ</span>
          </Link>
          <h1 className="text-2xl font-bold font-display">Create Account</h1>
          <p className="text-muted-foreground">Join the decentralized volunteer network</p>
        </div>

        <Card variant="glass">
          <CardContent className="p-6">
            <form onSubmit={handleSignup} className="space-y-4">
              <div className="space-y-3">
                <Label>I want to join as</Label>
                <RadioGroup value={role} onValueChange={setRole} className="grid grid-cols-2 gap-4">
                  <Label htmlFor="volunteer" className={`flex flex-col items-center gap-2 p-4 rounded-lg border cursor-pointer transition-all ${role === "volunteer" ? "border-primary bg-primary/10" : "border-border hover:border-primary/50"}`}>
                    <RadioGroupItem value="volunteer" id="volunteer" className="sr-only" />
                    <User className={`h-6 w-6 ${role === "volunteer" ? "text-primary" : "text-muted-foreground"}`} />
                    <span className="text-sm font-medium">Volunteer</span>
                  </Label>
                  <Label htmlFor="organization" className={`flex flex-col items-center gap-2 p-4 rounded-lg border cursor-pointer transition-all ${role === "organization" ? "border-primary bg-primary/10" : "border-border hover:border-primary/50"}`}>
                    <RadioGroupItem value="organization" id="organization" className="sr-only" />
                    <Building className={`h-6 w-6 ${role === "organization" ? "text-primary" : "text-muted-foreground"}`} />
                    <span className="text-sm font-medium">Organization</span>
                  </Label>
                </RadioGroup>
              </div>

              <div className="space-y-2">
                <Label htmlFor="name">{role === "organization" ? "Organization Name" : "Full Name"}</Label>
                <div className="relative">
                  {role === "organization" ? <Building className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" /> : <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />}
                  <Input id="name" placeholder={role === "organization" ? "Your Organization" : "John Doe"} value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="pl-10" required />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="email" type="email" placeholder="you@example.com" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="pl-10" required />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="password" type="password" placeholder="••••••••" value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} className="pl-10" required />
                </div>
              </div>

              <Button type="submit" variant="gradient" className="w-full">
                Create Account <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </form>

            <div className="mt-6 text-center text-sm">
              <span className="text-muted-foreground">Already have an account? </span>
              <Link to="/login" className="text-primary hover:underline">Sign in</Link>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default Signup;
