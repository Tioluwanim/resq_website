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
import { Home, FileText, Building, User, Settings, LogOut, Coins, CheckCircle, Clock, Wallet, Menu, X, Upload, Camera, Bell, Shield, Eye, EyeOff, Trash2 } from "lucide-react";
import resqLogo from "@/assets/resq-logo.jpeg";
import VolunteerProfile from "@/components/dashboard/VolunteerProfile";

const VolunteerDashboard = () => {
  const [activeTab, setActiveTab] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [uploadOpen, setUploadOpen] = useState(false);

  const navItems = [
    { icon: Home, label: "Home", id: "home" },
    { icon: FileText, label: "Issues", id: "issues" },
    { icon: Building, label: "Orgs", id: "orgs" },
    { icon: Wallet, label: "Withdraw", id: "withdraw" },
    { icon: User, label: "Profile", id: "profile" },
    { icon: Settings, label: "Settings", id: "settings" },
  ];

  const stats = [
    { icon: Coins, label: "Tokens Earned", value: "2,450", color: "text-primary" },
    { icon: Clock, label: "Pending", value: "150", color: "text-yellow-500" },
    { icon: CheckCircle, label: "Issues Solved", value: "28", color: "text-green-500" },
    { icon: Building, label: "Joined Orgs", value: "3", color: "text-accent" },
  ];

  const issues = [
    { id: 1, title: "Community Clean-up Drive", org: "Green Earth Org", tokens: 50, urgency: "high", category: "Environment", accepted: true },
    { id: 2, title: "Teaching Basic Literacy", org: "Education First", tokens: 100, urgency: "medium", category: "Education", accepted: false },
    { id: 3, title: "Health Camp Volunteer", org: "Health4All", tokens: 75, urgency: "low", category: "Health", accepted: false },
  ];

  const organizations = [
    { id: 1, name: "Green Earth Org", category: "Environment", members: 156, joined: true },
    { id: 2, name: "Education First", category: "Education", members: 89, joined: true },
    { id: 3, name: "Health4All", category: "Healthcare", members: 234, joined: true },
    { id: 4, name: "Tech for Good", category: "Technology", members: 67, joined: false },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "home":
        return (
          <>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <h1 className="text-xl md:text-2xl font-bold font-display">Welcome back, Volunteer!</h1>
              <Dialog open={uploadOpen} onOpenChange={setUploadOpen}>
                <DialogTrigger asChild>
                  <Button variant="gradient" className="w-full sm:w-auto">
                    <Upload className="h-4 w-4 mr-2" /> Upload Proof
                  </Button>
                </DialogTrigger>
                <DialogContent className="w-[95vw] max-w-md mx-auto">
                  <DialogHeader>
                    <DialogTitle className="text-lg">Upload Proof of Help</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 mt-4">
                    <div className="space-y-2">
                      <Label htmlFor="issue-select">Select Issue</Label>
                      <select id="issue-select" className="w-full h-10 rounded-lg border border-border bg-secondary px-3 text-sm">
                        <option>Community Clean-up Drive</option>
                        <option>Teaching Basic Literacy</option>
                        <option>Health Camp Volunteer</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <Label>Upload Image/Video</Label>
                      <div className="border-2 border-dashed border-border rounded-lg p-4 sm:p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
                        <Camera className="h-8 w-8 sm:h-10 sm:w-10 mx-auto text-muted-foreground mb-2" />
                        <p className="text-xs sm:text-sm text-muted-foreground">Click to upload or drag & drop</p>
                        <p className="text-xs text-muted-foreground mt-1">PNG, JPG, MP4 up to 10MB</p>
                        <Input type="file" accept="image/*,video/*" className="hidden" id="proof-upload" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="notes">Additional Notes</Label>
                      <Textarea id="notes" placeholder="Describe what you did..." className="min-h-[60px] sm:min-h-[80px]" />
                    </div>
                    <Button variant="gradient" className="w-full" onClick={() => setUploadOpen(false)}>
                      Submit Proof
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
                <CardTitle className="text-lg md:text-xl">Available Issues</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 md:space-y-4">
                  {issues.map((issue) => (
                    <div key={issue.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 md:p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors">
                      <div className="flex-1">
                        <h3 className="font-semibold text-sm md:text-base">{issue.title}</h3>
                        <p className="text-xs md:text-sm text-muted-foreground">{issue.org}</p>
                        <div className="flex flex-wrap gap-2 mt-2">
                          <Badge variant="outline" className="text-xs">{issue.category}</Badge>
                          <Badge className={`text-xs ${issue.urgency === "high" ? "bg-destructive" : issue.urgency === "medium" ? "bg-yellow-500" : "bg-green-500"}`}>{issue.urgency}</Badge>
                          {issue.accepted && <Badge className="bg-primary/20 text-primary text-xs">Accepted</Badge>}
                        </div>
                      </div>
                      <div className="flex items-center justify-between sm:flex-col sm:items-end gap-2">
                        <div className="text-base md:text-lg font-bold text-primary">{issue.tokens} Tokens</div>
                        {issue.accepted ? (
                          <Button size="sm" variant="glow" onClick={() => setUploadOpen(true)}>
                            <Upload className="h-3 w-3 mr-1" /> Proof
                          </Button>
                        ) : (
                          <Button size="sm" variant="gradient">Accept</Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </>
        );

      case "issues":
        return (
          <>
            <h1 className="text-xl md:text-2xl font-bold font-display mb-6">My Issues</h1>
            <div className="grid gap-4">
              {issues.map((issue) => (
                <Card key={issue.id}>
                  <CardContent className="p-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <h3 className="font-semibold">{issue.title}</h3>
                        <p className="text-sm text-muted-foreground">{issue.org}</p>
                        <div className="flex flex-wrap gap-2 mt-2">
                          <Badge variant="outline">{issue.category}</Badge>
                          <Badge className={issue.accepted ? "bg-primary/20 text-primary" : "bg-yellow-500/20 text-yellow-500"}>
                            {issue.accepted ? "In Progress" : "Pending"}
                          </Badge>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-primary">{issue.tokens} Tokens</div>
                        {issue.accepted && (
                          <Button size="sm" variant="glow" className="mt-2" onClick={() => setUploadOpen(true)}>
                            <Upload className="h-3 w-3 mr-1" /> Upload Proof
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        );

      case "orgs":
        return (
          <>
            <h1 className="text-xl md:text-2xl font-bold font-display mb-6">Organizations</h1>
            <div className="grid gap-4 sm:grid-cols-2">
              {organizations.map((org) => (
                <Card key={org.id}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                          <Building className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold">{org.name}</h3>
                          <p className="text-sm text-muted-foreground">{org.category}</p>
                          <p className="text-xs text-muted-foreground">{org.members} members</p>
                        </div>
                      </div>
                      <Button variant={org.joined ? "outline" : "gradient"} size="sm">
                        {org.joined ? "Joined" : "Join"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        );

      case "withdraw":
        return (
          <>
            <h1 className="text-xl md:text-2xl font-bold font-display mb-6">Withdraw Tokens</h1>
            <div className="grid gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Token Balance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-bold text-primary mb-4">2,450</div>
                  <p className="text-sm text-muted-foreground mb-4">Available for withdrawal</p>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Withdrawal Amount</Label>
                      <Input type="number" placeholder="Enter amount" />
                    </div>
                    <div className="space-y-2">
                      <Label>Wallet Address</Label>
                      <Input placeholder="Enter your wallet address" />
                    </div>
                    <Button variant="gradient" className="w-full">
                      <Wallet className="h-4 w-4 mr-2" /> Withdraw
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
                      { date: "Dec 10, 2024", amount: 500, status: "Completed" },
                      { date: "Nov 28, 2024", amount: 350, status: "Completed" },
                      { date: "Nov 15, 2024", amount: 200, status: "Completed" },
                    ].map((tx, i) => (
                      <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                        <div>
                          <p className="font-medium">{tx.amount} Tokens</p>
                          <p className="text-xs text-muted-foreground">{tx.date}</p>
                        </div>
                        <Badge className="bg-green-500/20 text-green-500">{tx.status}</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </>
        );

      case "profile":
        return <VolunteerProfile />;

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
                  {["Email Notifications", "Push Notifications", "Issue Updates"].map((item) => (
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
                    <Eye className="h-4 w-4 mr-2" /> Change Password
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Shield className="h-4 w-4 mr-2" /> Two-Factor Authentication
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
                  <Button variant="destructive" className="w-full">Delete Account</Button>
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
    </div>
  );
};

export default VolunteerDashboard;
