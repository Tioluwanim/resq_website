import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Globe, Shield, Eye, Wallet } from "lucide-react";

const Web3ImpactSection = () => {
  return (
    <section id="web3-impact" className="py-20 bg-card/30">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">
            Web3 <span className="gradient-text">Impact</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">How blockchain technology revolutionizes volunteering and social impact.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {[
            { icon: Shield, title: "Immutable Records", description: "Every contribution is permanently recorded on the blockchain, creating a verifiable impact history." },
            { icon: Eye, title: "Full Transparency", description: "Track exactly where tokens go and how they're distributed to volunteers." },
            { icon: Wallet, title: "Direct Ownership", description: "Volunteers own their tokens directly in their wallets—no intermediaries." },
            { icon: Globe, title: "Borderless Impact", description: "Connect and contribute globally without geographic restrictions." },
          ].map((item, index) => (
            <motion.div key={item.title} initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
              <Card variant="glass" className="h-full">
                <CardContent className="p-6 flex gap-4">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center shrink-0">
                    <item.icon className="h-7 w-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold font-display mb-2">{item.title}</h3>
                    <p className="text-muted-foreground text-sm">{item.description}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Web3ImpactSection;
