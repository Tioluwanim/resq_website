import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Building, Mail, Phone, MapPin, Edit2, Save, Globe, Users } from "lucide-react";

const OrgProfile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: "Green Earth Organization",
    email: "contact@greenearth.org",
    phone: "+1 234 567 8901",
    location: "San Francisco, USA",
    website: "https://greenearth.org",
    description: "We are dedicated to environmental conservation and sustainable practices. Our mission is to create a cleaner, greener future for all.",
    foundedYear: "2018",
    totalVolunteers: 156,
  });

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2 className="text-xl md:text-2xl font-bold font-display">Organization Profile</h2>
        <Button
          variant={isEditing ? "gradient" : "outline"}
          onClick={() => setIsEditing(!isEditing)}
          className="w-full sm:w-auto"
        >
          {isEditing ? (
            <>
              <Save className="h-4 w-4 mr-2" /> Save Changes
            </>
          ) : (
            <>
              <Edit2 className="h-4 w-4 mr-2" /> Edit Profile
            </>
          )}
        </Button>
      </div>

      <div className="grid gap-4 md:gap-6 lg:grid-cols-3">
        {/* Profile Info */}
        <Card className="lg:col-span-2">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg">Organization Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pb-4 border-b border-border">
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                <Building className="h-8 w-8 md:h-10 md:w-10 text-primary" />
              </div>
              <div className="flex-1">
                {isEditing ? (
                  <Input
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    className="font-bold text-lg"
                  />
                ) : (
                  <h3 className="text-lg md:text-xl font-bold">{profile.name}</h3>
                )}
                <p className="text-sm text-muted-foreground">Founded in {profile.foundedYear}</p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Mail className="h-4 w-4" /> Email
                </Label>
                {isEditing ? (
                  <Input
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                  />
                ) : (
                  <p className="text-sm md:text-base text-foreground">{profile.email}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Phone className="h-4 w-4" /> Phone
                </Label>
                {isEditing ? (
                  <Input
                    type="tel"
                    value={profile.phone}
                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                  />
                ) : (
                  <p className="text-sm md:text-base text-foreground">{profile.phone}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" /> Location
                </Label>
                {isEditing ? (
                  <Input
                    value={profile.location}
                    onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                  />
                ) : (
                  <p className="text-sm md:text-base text-foreground">{profile.location}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Globe className="h-4 w-4" /> Website
                </Label>
                {isEditing ? (
                  <Input
                    value={profile.website}
                    onChange={(e) => setProfile({ ...profile, website: e.target.value })}
                  />
                ) : (
                  <a href={profile.website} className="text-sm md:text-base text-primary hover:underline">
                    {profile.website}
                  </a>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label>Description</Label>
              {isEditing ? (
                <Textarea
                  value={profile.description}
                  onChange={(e) => setProfile({ ...profile, description: e.target.value })}
                  className="min-h-[100px]"
                />
              ) : (
                <p className="text-sm md:text-base text-muted-foreground">{profile.description}</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-lg">Quick Stats</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                  <Users className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-lg font-bold">{profile.totalVolunteers}</p>
                  <p className="text-xs text-muted-foreground">Total Volunteers</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
                <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center shrink-0">
                  <Building className="h-5 w-5 text-green-500" />
                </div>
                <div>
                  <p className="text-lg font-bold">89</p>
                  <p className="text-xs text-muted-foreground">Issues Resolved</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
                <div className="w-10 h-10 rounded-full bg-yellow-500/20 flex items-center justify-center shrink-0">
                  <Globe className="h-5 w-5 text-yellow-500" />
                </div>
                <div>
                  <p className="text-lg font-bold">12</p>
                  <p className="text-xs text-muted-foreground">Active Campaigns</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Impact Summary */}
      <Card>
        <CardHeader className="pb-4">
          <CardTitle className="text-lg">Impact Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-3 rounded-lg bg-secondary/50">
              <div className="text-2xl md:text-3xl font-bold text-primary">15,000</div>
              <p className="text-xs md:text-sm text-muted-foreground">Tokens Distributed</p>
            </div>
            <div className="text-center p-3 rounded-lg bg-secondary/50">
              <div className="text-2xl md:text-3xl font-bold text-green-500">89</div>
              <p className="text-xs md:text-sm text-muted-foreground">Issues Resolved</p>
            </div>
            <div className="text-center p-3 rounded-lg bg-secondary/50">
              <div className="text-2xl md:text-3xl font-bold text-accent">2,400</div>
              <p className="text-xs md:text-sm text-muted-foreground">Volunteer Hours</p>
            </div>
            <div className="text-center p-3 rounded-lg bg-secondary/50">
              <div className="text-2xl md:text-3xl font-bold text-yellow-500">4.9</div>
              <p className="text-xs md:text-sm text-muted-foreground">Avg Rating</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default OrgProfile;
