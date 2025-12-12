import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Coins, TrendingUp, Lock, Users } from "lucide-react";

const TokenomicsSection = () => {
  return (
    <section id="tokenomics" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 hex-pattern opacity-20" />
      <div className="container mx-auto px-4 relative z-10">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">
            <span className="gradient-text-accent">Tokenomics</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">Our token economy incentivizes genuine impact and rewards volunteers fairly.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            { icon: Coins, value: "100M", label: "Total Supply", color: "text-primary" },
            { icon: TrendingUp, value: "40%", label: "Volunteer Rewards", color: "text-web3-green" },
            { icon: Lock, value: "20%", label: "Locked Treasury", color: "text-accent" },
            { icon: Users, value: "15%", label: "Team & Advisors", color: "text-web3-blue" },
          ].map((item, index) => (
            <motion.div key={item.label} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
              <Card variant="glass" className="text-center h-full">
                <CardContent className="p-6">
                  <item.icon className={`h-8 w-8 mx-auto mb-3 ${item.color}`} />
                  <div className={`text-3xl font-bold font-display ${item.color}`}>{item.value}</div>
                  <div className="text-muted-foreground text-sm">{item.label}</div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-3xl mx-auto">
          <Card variant="glow">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold font-display mb-4 text-center">Token Utility</h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div className="flex gap-3"><span className="text-primary">•</span><span>Reward volunteers for completed tasks</span></div>
                <div className="flex gap-3"><span className="text-primary">•</span><span>Organizations deposit tokens for issues</span></div>
                <div className="flex gap-3"><span className="text-primary">•</span><span>Governance voting rights</span></div>
                <div className="flex gap-3"><span className="text-primary">•</span><span>Premium features access</span></div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default TokenomicsSection;
