import { motion } from "framer-motion";
import { UserPlus, FileCheck, HandHelping, Coins } from "lucide-react";

const steps = [
  { icon: UserPlus, step: "01", title: "Sign Up & Verify", description: "Create an account and complete identity verification" },
  { icon: FileCheck, step: "02", title: "Browse Issues", description: "Find issues that match your skills and location" },
  { icon: HandHelping, step: "03", title: "Complete & Submit Proof", description: "Help solve issues and upload proof of completion" },
  { icon: Coins, step: "04", title: "Earn Tokens", description: "Receive tokens once your proof is verified" },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-20 bg-card/30">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">
            How <span className="gradient-text">ResQ</span> Works
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">Simple steps to start making an impact and earning tokens.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div key={step.step} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.15 }} className="relative">
              <div className="text-center">
                <div className="relative inline-block mb-6">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center border border-primary/30 animate-pulse-glow">
                    <step.icon className="h-8 w-8 text-primary" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center">{step.step}</span>
                </div>
                <h3 className="text-lg font-semibold font-display mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-sm">{step.description}</p>
              </div>
              {index < steps.length - 1 && <div className="hidden lg:block absolute top-10 left-full w-full h-0.5 bg-gradient-to-r from-primary/50 to-transparent" style={{ width: "calc(100% - 5rem)" }} />}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
