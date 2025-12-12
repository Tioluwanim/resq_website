import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Home, FileText, Users, BarChart3, Coins, Settings, LogOut, Plus, Wallet, Menu, X, User, Bell, Shield, Trash2, Building } from "lucide-react";
import resqLogo from "@/assets/resq-logo.jpeg";
import OrgProfile from "@/components/dashboard/OrgProfile";

const OrgDashboard = () => {
  const [activeTab, setActiveTab] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [createIssueOpen, setCreateIssueOpen] = useState(false);

  const navItems = [
    { icon: Home, label: "Dashboard", id: "home" },
    { icon: FileText, label: "Issues", id: "issues" },
    { icon: Users, label: "Volunteers", id: "volunteers" },
    { icon: Wallet, label: "Deposit", id: "deposit" },
    { icon: BarChart3, label: "Reports", id: "reports" },
    { icon: User, label: "Profile", id: "profile" },
    { icon: Settings, label: "Settings", id: "settings" },
  ];

  const stats = [
    { icon: Coins, label: "Token Balance", value: "15,000", color: "text-primary" },
    { icon: FileText, label: "Active Issues", value: "12", color: "text-yellow-500" },
    { icon: Users, label: "Volunteers", value: "45", color: "text-green-500" },
    { icon: BarChart3, label: "Issues Resolved", value: "89", color: "text-accent" },
  ];

  const volunteers = [
    { id: 1, name: "John Doe", skills: "Environment, Health", solved: 15, tokens: 750 },
    { id: 2, name: "Jane Smith", skills: "Education, Tech", solved: 22, tokens: 1100 },
    { id: 3, name: "Mike Johnson", skills: "Finance, Admin", solved: 8, tokens: 400 },
  ];

  const issues = [
    { id: 1, title: "Community Clean-up Drive", status: "active", volunteers: 5, tokens: 250 },
    { id: 2, title: "Teaching Basic Literacy", status: "active", volunteers: 3, tokens: 300 },
    { id: 3, title: "Health Camp Setup", status: "completed", volunteers: 8, tokens: 400 },
    { id: 4, title: "Tree Planting Initiative", status: "pending", volunteers: 0, tokens: 150 },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "home":
        return (
          <>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <h1 className="text-xl md:text-2xl font-bold font-display">Organization Dashboard</h1>
              <Dialog open={createIssueOpen} onOpenChange={setCreateIssueOpen}>
                <DialogTrigger asChild>
                  <Button variant="gradient" className="w-full sm:w-auto">
                    <Plus className="h-4 w-4 mr-2" /> Create Issue
                  </Button>
                </DialogTrigger>
                <DialogContent className="w-[95vw] max-w-md mx-auto">
                  <DialogHeader>
                    <DialogTitle className="text-lg">Create New Issue</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 mt-4">
                    <div className="space-y-2">
                      <Label>Issue Title</Label>
                      <Input placeholder="Enter issue title" />
                    </div>
                    <div className="space-y-2">
                      <Label>Category</Label>
                      <select className="w-full h-10 rounded-lg border border-border bg-secondary px-3 text-sm">
                        <option>Environment</option>
                        <option>Education</option>
                        <option>Healthcare</option>
                        <option>Technology</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <Label>Description</Label>
                      <Textarea placeholder="Describe the issue..." className="min-h-[80px]" />
                    </div>
                    <div className="space-y-2">
                      <Label>Token Reward</Label>
                      <Input type="number" placeholder="Enter token amount" />
                    </div>
                    <div className="space-y-2">
                      <Label>Urgency</Label>
                      <select className="w-full h-10 rounded-lg border border-border bg-secondary px-3 text-sm">
                        <option>Low</option>
                        <option>Medium</option>
                        <option>High</option>
                      </select>
                    </div>
                    <Button variant="gradient" className="w-full" onClick={() => setCreateIssueOpen(false)}>
                      Create Issue
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-6 md:mb-8">
              {stats.map((stat) => (
                <Card key={stat.label} variant="glass">
                  <CardContent className="p-3 md:p-4 flex items-center gap-3 md:gap-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                      <stat.icon className={`h-5 w-5 md:h-6 md:w-6 ${stat.color}`} />
                    </div>
                    <div>
                      <div className={`text-lg md:text-2xl font-bold ${stat.color}`}>{stat.value}</div>
                      <div className="text-xs md:text-sm text-muted-foreground">{stat.label}</div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card>
              <CardHeader className="pb-3 md:pb-6">
                <CardTitle className="text-lg md:text-xl">Station Volunteers</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border text-left">
                        <th className="pb-3 text-muted-foreground font-medium text-sm">Name</th>
                        <th className="pb-3 text-muted-foreground font-medium text-sm hidden sm:table-cell">Skills</th>
                        <th className="pb-3 text-muted-foreground font-medium text-sm">Solved</th>
                        <th className="pb-3 text-muted-foreground font-medium text-sm">Tokens</th>
                      </tr>
                    </thead>
                    <tbody>
                      {volunteers.map((v) => (
                        <tr key={v.id} className="border-b border-border/50">
                          <td className="py-3 md:py-4 font-medium text-sm">{v.name}</td>
                          <td className="py-3 md:py-4 hidden sm:table-cell">
                            <Badge variant="outline" className="text-xs">{v.skills}</Badge>
                          </td>
                          <td className="py-3 md:py-4 text-sm">{v.solved}</td>
                          <td className="py-3 md:py-4 text-primary font-medium text-sm">{v.tokens}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </>
        );

      case "issues":
        return (
          <>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <h1 className="text-xl md:text-2xl font-bold font-display">Manage Issues</h1>
              <Button variant="gradient" onClick={() => setCreateIssueOpen(true)} className="w-full sm:w-auto">
                <Plus className="h-4 w-4 mr-2" /> New Issue
              </Button>
            </div>
            <div className="grid gap-4">
              {issues.map((issue) => (
                <Card key={issue.id}>
                  <CardContent className="p-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <h3 className="font-semibold">{issue.title}</h3>
                        <div className="flex flex-wrap gap-2 mt-2">
                          <Badge className={
                            issue.status === "active" ? "bg-green-500/20 text-green-500" :
                            issue.status === "completed" ? "bg-primary/20 text-primary" :
                            "bg-yellow-500/20 text-yellow-500"
                          }>
                            {issue.status}
                          </Badge>
                          <Badge variant="outline">{issue.volunteers} volunteers</Badge>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold text-primary">{issue.tokens} Tokens</span>
                        <Button size="sm" variant="outline">Edit</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        );

      case "volunteers":
        return (
          <>
            <h1 className="text-xl md:text-2xl font-bold font-display mb-6">Volunteers</h1>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {volunteers.map((v) => (
                <Card key={v.id}>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                        <User className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{v.name}</h3>
                        <p className="text-xs text-muted-foreground">{v.skills}</p>
                      </div>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{v.solved} issues solved</span>
                      <span className="text-primary font-medium">{v.tokens} tokens</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        );

      case "deposit":
        return (
          <>
            <h1 className="text-xl md:text-2xl font-bold font-display mb-6">Deposit Tokens</h1>
            <div className="grid gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Current Balance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-bold text-primary mb-4">15,000</div>
                  <p className="text-sm text-muted-foreground mb-4">Available tokens</p>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Deposit Amount</Label>
                      <Input type="number" placeholder="Enter amount" />
                    </div>
                    <div className="space-y-2">
                      <Label>Payment Method</Label>
                      <select className="w-full h-10 rounded-lg border border-border bg-secondary px-3 text-sm">
                        <option>Crypto Wallet</option>
                        <option>Bank Transfer</option>
                        <option>Credit Card</option>
                      </select>
                    </div>
                    <Button variant="gradient" className="w-full">
                      <Wallet className="h-4 w-4 mr-2" /> Deposit
                    </Button>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Transaction History</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { date: "Dec 10, 2024", amount: 5000, type: "Deposit" },
                      { date: "Dec 5, 2024", amount: -250, type: "Reward" },
                      { date: "Nov 28, 2024", amount: 3000, type: "Deposit" },
                    ].map((tx, i) => (
                      <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                        <div>
                          <p className="font-medium">{tx.type}</p>
                          <p className="text-xs text-muted-foreground">{tx.date}</p>
                        </div>
                        <span className={`font-bold ${tx.amount > 0 ? "text-green-500" : "text-primary"}`}>
                          {tx.amount > 0 ? "+" : ""}{tx.amount}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </>
        );

      case "reports":
        return (
          <>
            <h1 className="text-xl md:text-2xl font-bold font-display mb-6">Impact Reports</h1>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
              {[
                { label: "Total Issues", value: "89", color: "text-primary" },
                { label: "Volunteers Engaged", value: "156", color: "text-green-500" },
                { label: "Tokens Distributed", value: "12,500", color: "text-yellow-500" },
                { label: "Hours Contributed", value: "2,400", color: "text-accent" },
              ].map((stat) => (
                <Card key={stat.label}>
                  <CardContent className="p-4 text-center">
                    <div className={`text-2xl md:text-3xl font-bold ${stat.color}`}>{stat.value}</div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
            <Card>
              <CardHeader>
                <CardTitle>Monthly Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-48 flex items-center justify-center text-muted-foreground">
                  <BarChart3 className="h-12 w-12 mr-2" />
                  <span>Chart visualization coming soon</span>
                </div>
              </CardContent>
            </Card>
          </>
        );

      case "profile":
        return <OrgProfile />;

      case "settings":
        return (
          <>
            <h1 className="text-xl md:text-2xl font-bold font-display mb-6">Settings</h1>
            <div className="grid gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Bell className="h-5 w-5" /> Notifications
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {["Email Notifications", "New Volunteer Alerts", "Issue Updates"].map((item) => (
                    <div key={item} className="flex items-center justify-between">
                      <span>{item}</span>
                      <Button variant="outline" size="sm">Toggle</Button>
                    </div>
                  ))}
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5" /> Security
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button variant="outline" className="w-full justify-start">
                    <Shield className="h-4 w-4 mr-2" /> Change Password
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Users className="h-4 w-4 mr-2" /> Manage Team Access
                  </Button>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-destructive">
                    <Trash2 className="h-5 w-5" /> Danger Zone
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Button variant="destructive" className="w-full">Delete Organization</Button>
                </CardContent>
              </Card>
            </div>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      {/* Mobile Header */}
      <header className="md:hidden flex items-center justify-between p-4 bg-card border-b border-border sticky top-0 z-50">
        <Link to="/" className="flex items-center gap-2">
          <img src={resqLogo} alt="ResQ" className="h-8 w-8 rounded-lg" />
          <span className="text-lg font-bold font-display gradient-text">ResQ</span>
        </Link>
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 text-foreground">
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="md:hidden fixed top-16 left-0 right-0 bg-card border-b border-border z-40 p-4">
          <nav className="grid grid-cols-3 gap-2">
            {navItems.map((item) => (
              <button key={item.id} onClick={() => { setActiveTab(item.id); setMobileMenuOpen(false); }} className={`flex flex-col items-center gap-1 p-3 rounded-lg transition-all ${activeTab === item.id ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-secondary"}`}>
                <item.icon className="h-5 w-5" />
                <span className="text-xs">{item.label}</span>
              </button>
            ))}
          </nav>
          <Link to="/" className="mt-4 block">
            <Button variant="ghost" className="w-full justify-center text-muted-foreground">
              <LogOut className="h-4 w-4 mr-2" /> Logout
            </Button>
          </Link>
        </motion.div>
      )}

      {/* Desktop Sidebar */}
      <aside className="w-64 bg-card border-r border-border p-4 hidden md:flex md:flex-col min-h-screen sticky top-0">
        <Link to="/" className="flex items-center gap-2 mb-8">
          <img src={resqLogo} alt="ResQ" className="h-10 w-10 rounded-lg" />
          <span className="text-xl font-bold font-display gradient-text">ResQ</span>
        </Link>
        <nav className="space-y-2 flex-1">
          {navItems.map((item) => (
            <button key={item.id} onClick={() => setActiveTab(item.id)} className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all ${activeTab === item.id ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-secondary"}`}>
              <item.icon className="h-5 w-5" />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
        <Link to="/">
          <Button variant="ghost" className="w-full justify-start text-muted-foreground">
            <LogOut className="h-5 w-5 mr-2" /> Logout
          </Button>
        </Link>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-6 overflow-auto pb-24 md:pb-6">
        <motion.div key={activeTab} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          {renderContent()}
        </motion.div>
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border px-2 py-2 z-50">
        <div className="flex justify-around">
          {navItems.slice(0, 5).map((item) => (
            <button key={item.id} onClick={() => setActiveTab(item.id)} className={`flex flex-col items-center gap-0.5 p-2 rounded-lg transition-all ${activeTab === item.id ? "text-primary" : "text-muted-foreground"}`}>
              <item.icon className="h-5 w-5" />
              <span className="text-[10px]">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>

      {/* Create Issue Dialog (shared) */}
      <Dialog open={createIssueOpen} onOpenChange={setCreateIssueOpen}>
        <DialogContent className="w-[95vw] max-w-md mx-auto">
          <DialogHeader>
            <DialogTitle className="text-lg">Create New Issue</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div className="space-y-2">
              <Label>Issue Title</Label>
              <Input placeholder="Enter issue title" />
            </div>
            <div className="space-y-2">
              <Label>Category</Label>
              <select className="w-full h-10 rounded-lg border border-border bg-secondary px-3 text-sm">
                <option>Environment</option>
                <option>Education</option>
                <option>Healthcare</option>
                <option>Technology</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea placeholder="Describe the issue..." className="min-h-[80px]" />
            </div>
            <div className="space-y-2">
              <Label>Token Reward</Label>
              <Input type="number" placeholder="Enter token amount" />
            </div>
            <Button variant="gradient" className="w-full" onClick={() => setCreateIssueOpen(false)}>
              Create Issue
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default OrgDashboard;
