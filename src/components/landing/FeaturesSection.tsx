import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, Coins, Users, Globe, Zap, Lock } from "lucide-react";

const features = [
  { icon: Shield, title: "Identity Verification", description: "Secure KYC process using NIN, Driver's License, or Voter's Card" },
  { icon: Coins, title: "Token Rewards", description: "Earn tokens for completing issues and providing proof of help" },
  { icon: Users, title: "ResQ Stations", description: "Organizations create stations to manage volunteers and issues" },
  { icon: Globe, title: "Decentralized", description: "Built on blockchain for transparency and immutability" },
  { icon: Zap, title: "Instant Payouts", description: "Withdraw tokens directly to your connected wallet" },
  { icon: Lock, title: "Secure & Transparent", description: "All transactions recorded on-chain for full accountability" },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-20 relative">
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="container mx-auto px-4 relative z-10">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">
            Built for <span className="gradient-text">Impact</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">ResQ leverages Web3 technology to create a transparent, rewarding volunteer ecosystem.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div key={feature.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
              <Card variant="glow" className="h-full hover:-translate-y-1 transition-transform">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold font-display mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
