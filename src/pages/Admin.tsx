import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import ImageUpload from "@/components/ImageUpload";
import Footer from "@/components/Footer";
import { Lock, Car, MessageSquare, Info, Save, Plus, Trash2, Star, LogOut, Compass, Settings } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { tours as defaultTours, Tour } from "@/data/tours";
import { getSiteSettings, saveSiteSettings, SiteSettings } from "@/data/siteSettings";

const ADMIN_PASSWORD = "admin123";
const STORAGE_KEY_AUTH = "rideswift_admin_auth";

const AdminLogin = ({ onLogin }: { onLogin: () => void }) => {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      localStorage.setItem(STORAGE_KEY_AUTH, "true");
      onLogin();
    } else {
      setError("Incorrect password. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="w-full max-w-md p-8 rounded-2xl bg-card border border-border shadow-lg">
        <div className="text-center space-y-3 mb-8">
          <div className="mx-auto h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
            <Lock className="h-7 w-7 text-primary" />
          </div>
          <h1 className="text-2xl font-display font-bold text-foreground">Admin Panel</h1>
          <p className="text-sm text-muted-foreground">Enter your password to access the dashboard</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            type="password"
            placeholder="Enter admin password"
            value={password}
            onChange={(e) => { setPassword(e.target.value); setError(""); }}
            className="h-12"
          />
          {error && <p className="text-sm text-destructive">{error}</p>}
          <button type="submit" className="w-full h-12 rounded-lg bg-primary text-primary-foreground font-semibold hover:brightness-110 transition-all">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

type Tab = "cars" | "about" | "testimonials" | "tours" | "settings";

interface CarItem {
  id: string; name: string; type: string; seats: number; 
  fuelType: string; ac: boolean; image: string; description: string; available: boolean;
  categories: string[];
  category?: string; // legacy
}

interface TestimonialItem {
  id: string; name: string; text: string; rating: number; avatar: string;
}

const getStoredCars = (): CarItem[] => {
  const stored = localStorage.getItem("rideswift_cars");
  if (stored) return JSON.parse(stored);
  return [
    { id: "1", name: "Swift Dzire", type: "Sedan", seats: 4, fuelType: "Petrol", ac: true, image: "https://images.unsplash.com/photo-1549924231-f129b911e442?w=600&q=80", description: "A comfortable sedan perfect for city rides and short trips.", available: true, categories: ["rental", "airport"] },
    { id: "2", name: "Toyota Innova", type: "SUV", seats: 7, fuelType: "Diesel", ac: true, image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&q=80", description: "Spacious SUV ideal for family trips and group travel.", available: true, categories: ["tempo", "rental"] },
    { id: "3", name: "Mercedes E-Class", type: "Luxury", seats: 4, fuelType: "Petrol", ac: true, image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&q=80", description: "Experience luxury travel with our premium Mercedes.", available: true, categories: ["luxury", "airport"] },
    { id: "4", name: "Maruti Alto", type: "Hatchback", seats: 4, fuelType: "Petrol", ac: true, image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=600&q=80", description: "Budget-friendly hatchback for quick city commutes.", available: true, categories: ["airport", "rental"] },
    { id: "5", name: "Honda City", type: "Sedan", seats: 4, fuelType: "Petrol", ac: true, image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=600&q=80", description: "Premium sedan with sporty looks and refined interiors.", available: true, categories: ["rental", "luxury"] },
    { id: "6", name: "Mahindra XUV700", type: "SUV", seats: 7,  fuelType: "Diesel", ac: true, image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=600&q=80", description: "Feature-rich SUV with advanced ADAS technology.", available: false, categories: ["luxury", "tempo"] },
  ];
};

const getStoredTestimonials = (): TestimonialItem[] => {
  const stored = localStorage.getItem("rideswift_testimonials");
  if (stored) return JSON.parse(stored);
  return [
    { id: "1", name: "Rahul Sharma", text: "The taxi arrived on time and the driver was very professional.", rating: 5, avatar: "RS" },
    { id: "2", name: "Priya Patel", text: "Excellent service! I use this for my daily office commute.", rating: 5, avatar: "PP" },
    { id: "3", name: "Amit Kumar", text: "Booked the Innova for a family trip and it was perfect.", rating: 4, avatar: "AK" },
    { id: "4", name: "Sneha Reddy", text: "The luxury Mercedes experience was worth every penny.", rating: 5, avatar: "SR" },
  ];
};

const getStoredAbout = (): string => {
  return localStorage.getItem("rideswift_about") || "Our taxi service started in 2018 with the mission to provide reliable, safe, and affordable transportation for everyone. With over 50 vehicles and 5000+ happy riders, we cover major cities across India with 24/7 availability.";
};

const getStoredTours = (): Tour[] => {
  const stored = localStorage.getItem("rideswift_tours");
  if (stored) return JSON.parse(stored);
  return defaultTours;
};

const AdminDashboard = ({ onLogout }: { onLogout: () => void }) => {
  const [tab, setTab] = useState<Tab>("cars");
  const [cars, setCars] = useState<CarItem[]>(getStoredCars);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>(getStoredTestimonials);
  const [aboutText, setAboutText] = useState(getStoredAbout);
  const [tours, setTours] = useState<Tour[]>(getStoredTours);
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(getSiteSettings);
  const { toast } = useToast();

  const saveCars = (updated: CarItem[]) => {
    setCars(updated);
    localStorage.setItem("rideswift_cars", JSON.stringify(updated));
    toast({ title: "Cars updated!", description: "Changes saved successfully." });
  };

  const saveTestimonials = (updated: TestimonialItem[]) => {
    setTestimonials(updated);
    localStorage.setItem("rideswift_testimonials", JSON.stringify(updated));
    toast({ title: "Testimonials updated!", description: "Changes saved successfully." });
  };

  const saveAbout = () => {
    localStorage.setItem("rideswift_about", aboutText);
    toast({ title: "About section updated!", description: "Changes saved successfully." });
  };

  const saveTours = (updated: Tour[]) => {
    setTours(updated);
    localStorage.setItem("rideswift_tours", JSON.stringify(updated));
    toast({ title: "Tours updated!", description: "Changes saved successfully." });
  };

  const handleSaveSiteSettings = () => {
    saveSiteSettings(siteSettings);
    toast({ title: "Site settings updated!", description: "Changes saved. Refresh pages to see updates." });
  };

  const updateSetting = (field: keyof SiteSettings, value: string) => {
    setSiteSettings((prev) => ({ ...prev, [field]: value }));
  };

  const updateCar = (id: string, field: keyof CarItem, value: string | number | boolean | string[]) => {
    setCars((prev) => prev.map((c) => (c.id === id ? { ...c, [field]: value } : c)));
  };

  const addCar = () => {
    const newCar: CarItem = {
      id: Date.now().toString(), name: "New Car", type: "Sedan", seats: 4, 
      fuelType: "Petrol", ac: true, image: "https://images.unsplash.com/photo-1549924231-f129b911e442?w=600&q=80",
      description: "Enter car description here.", available: true, categories: ["rental"],
    };
    setCars((prev) => [...prev, newCar]);
  };

  const deleteCar = (id: string) => saveCars(cars.filter((c) => c.id !== id));

  const updateTestimonial = (id: string, field: keyof TestimonialItem, value: string | number) => {
    setTestimonials((prev) => prev.map((t) => (t.id === id ? { ...t, [field]: value } : t)));
  };

  const addTestimonial = () => {
    const newT: TestimonialItem = { id: Date.now().toString(), name: "New Customer", text: "Enter review here.", rating: 5, avatar: "NC" };
    setTestimonials((prev) => [...prev, newT]);
  };

  const deleteTestimonial = (id: string) => saveTestimonials(testimonials.filter((t) => t.id !== id));

  const updateTour = (id: string, field: keyof Tour, value: string | number) => {
    setTours((prev) => prev.map((t) => (t.id === id ? { ...t, [field]: value } : t)));
  };

  const addTour = () => {
    const newTour: Tour = {
      id: Date.now().toString(), title: "New Tour", destination: "City, State",
      image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&q=80",
      duration: "2 Days / 1 Night", price: 5000, category: "destination", tag: "New",
      description: "Enter tour description here.",
    };
    setTours((prev) => [...prev, newTour]);
  };

  const deleteTour = (id: string) => saveTours(tours.filter((t) => t.id !== id));

  const tabs: { key: Tab; label: string; icon: typeof Car }[] = [
    { key: "cars", label: "Manage Cars", icon: Car },
    { key: "tours", label: "Tour Packages", icon: Compass },
    { key: "about", label: "About Section", icon: Info },
    { key: "testimonials", label: "Testimonials", icon: MessageSquare },
    { key: "settings", label: "Site Settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto pt-28 pb-16">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-display font-bold text-foreground">Admin Dashboard</h1>
          <button onClick={onLogout} className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border text-muted-foreground hover:text-destructive hover:border-destructive transition-all text-sm">
            <LogOut className="h-4 w-4" /> Logout
          </button>
        </div>

        <div className="flex gap-3 mb-8 flex-wrap">
          {tabs.map((t) => (
            <button key={t.key} onClick={() => setTab(t.key)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-semibold text-sm transition-all border ${
                tab === t.key ? "bg-primary text-primary-foreground border-primary" : "bg-card text-muted-foreground border-border hover:border-primary/40"
              }`}>
              <t.icon className="h-4 w-4" /> {t.label}
            </button>
          ))}
        </div>

        {/* Cars Tab */}
        {tab === "cars" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-display font-semibold text-foreground">Vehicles ({cars.length})</h2>
              <div className="flex gap-3">
                <button onClick={addCar} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:brightness-110 transition-all">
                  <Plus className="h-4 w-4" /> Add Car
                </button>
                <button onClick={() => saveCars(cars)} className="flex items-center gap-2 px-4 py-2 rounded-lg border border-primary text-primary text-sm font-semibold hover:bg-primary/10 transition-all">
                  <Save className="h-4 w-4" /> Save All
                </button>
              </div>
            </div>
            {cars.map((car) => (
              <div key={car.id} className="p-6 rounded-xl bg-card border border-border space-y-4">
                <div className="flex items-start gap-4">
                  <img src={car.image} alt={car.name} className="w-24 h-24 rounded-lg object-cover border border-border" />
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div><label className="text-xs text-muted-foreground">Name</label><Input value={car.name} onChange={(e) => updateCar(car.id, "name", e.target.value)} /></div>
                    <div><label className="text-xs text-muted-foreground">Type</label><Input value={car.type} onChange={(e) => updateCar(car.id, "type", e.target.value)} /></div>
                    {/* <div><label className="text-xs text-muted-foreground">Price/km (₹)</label><Input type="number" value={car.pricePerKm} onChange={(e) => updateCar(car.id, "pricePerKm", +e.target.value)} /></div> */}
                    <div><label className="text-xs text-muted-foreground">Seats</label><Input type="number" value={car.seats} onChange={(e) => updateCar(car.id, "seats", +e.target.value)} /></div>
                    <div><label className="text-xs text-muted-foreground">Fuel Type</label><Input value={car.fuelType} onChange={(e) => updateCar(car.id, "fuelType", e.target.value)} /></div>
                    <div><ImageUpload label="Car Image" value={car.image} onChange={(url) => updateCar(car.id, "image", url)} /></div>
                    <div>
                      <label className="text-xs text-muted-foreground">Categories (select multiple)</label>
                      <div className="flex flex-wrap gap-2 mt-1">
                        {[
                          { value: "rental", label: "Rental" },
                          { value: "luxury", label: "Luxury" },
                          { value: "tempo", label: "Tempo" },
                          { value: "airport", label: "Airport & Railway" },
                        ].map((opt) => {
                          const cats = car.categories || (car.category ? [car.category] : ["rental"]);
                          const isSelected = cats.includes(opt.value);
                          return (
                            <button
                              key={opt.value}
                              type="button"
                              onClick={() => {
                                const current = car.categories || (car.category ? [car.category] : ["rental"]);
                                const updated = isSelected
                                  ? current.filter((c: string) => c !== opt.value)
                                  : [...current, opt.value];
                                if (updated.length > 0) updateCar(car.id, "categories", updated as any);
                              }}
                              className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                                isSelected
                                  ? "bg-primary text-primary-foreground border-primary"
                                  : "bg-card text-muted-foreground border-border hover:border-primary/40"
                              }`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
                <div><label className="text-xs text-muted-foreground">Description</label><Textarea value={car.description} onChange={(e) => updateCar(car.id, "description", e.target.value)} rows={2} /></div>
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 text-sm">
                    <input type="checkbox" checked={car.available} onChange={(e) => updateCar(car.id, "available", e.target.checked)} className="accent-primary h-4 w-4" />
                    <span className="text-foreground">Available</span>
                  </label>
                  <button onClick={() => deleteCar(car.id)} className="flex items-center gap-1 text-sm text-destructive hover:underline"><Trash2 className="h-4 w-4" /> Remove</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tours Tab */}
        {tab === "tours" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-display font-semibold text-foreground">Tour Packages ({tours.length})</h2>
              <div className="flex gap-3">
                <button onClick={addTour} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:brightness-110 transition-all">
                  <Plus className="h-4 w-4" /> Add Tour
                </button>
                <button onClick={() => saveTours(tours)} className="flex items-center gap-2 px-4 py-2 rounded-lg border border-primary text-primary text-sm font-semibold hover:bg-primary/10 transition-all">
                  <Save className="h-4 w-4" /> Save All
                </button>
              </div>
            </div>
            {tours.map((tour) => (
              <div key={tour.id} className="p-6 rounded-xl bg-card border border-border space-y-4">
                <div className="flex items-start gap-4">
                  <img src={tour.image} alt={tour.title} className="w-24 h-24 rounded-lg object-cover border border-border" />
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div><label className="text-xs text-muted-foreground">Title</label><Input value={tour.title} onChange={(e) => updateTour(tour.id, "title", e.target.value)} /></div>
                    <div><label className="text-xs text-muted-foreground">Destination</label><Input value={tour.destination} onChange={(e) => updateTour(tour.id, "destination", e.target.value)} /></div>
                    <div><label className="text-xs text-muted-foreground">Tag</label><Input value={tour.tag} onChange={(e) => updateTour(tour.id, "tag", e.target.value)} /></div>
                    <div><label className="text-xs text-muted-foreground">Duration</label><Input value={tour.duration} onChange={(e) => updateTour(tour.id, "duration", e.target.value)} /></div>
                    <div><label className="text-xs text-muted-foreground">Price (₹)</label><Input type="number" value={tour.price} onChange={(e) => updateTour(tour.id, "price", +e.target.value)} /></div>
                    <div>
                      <label className="text-xs text-muted-foreground">Category</label>
                      <select value={tour.category} onChange={(e) => updateTour(tour.id, "category", e.target.value)}
                        className="w-full px-3 py-2 rounded-md border border-input bg-background text-foreground text-sm">
                        <option value="destination">Destination</option>
                        <option value="theme">Theme</option>
                        <option value="activity">Activity</option>
                      </select>
                    </div>
                  </div>
                </div>
                <div><ImageUpload label="Tour Image" value={tour.image} onChange={(url) => updateTour(tour.id, "image", url)} /></div>
                <div><label className="text-xs text-muted-foreground">Description</label><Textarea value={tour.description} onChange={(e) => updateTour(tour.id, "description", e.target.value)} rows={2} /></div>
                <div className="flex justify-end">
                  <button onClick={() => deleteTour(tour.id)} className="flex items-center gap-1 text-sm text-destructive hover:underline"><Trash2 className="h-4 w-4" /> Remove</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* About Tab */}
        {tab === "about" && (
          <div className="space-y-6">
            <h2 className="text-xl font-display font-semibold text-foreground">Edit About Section</h2>
            <div className="p-6 rounded-xl bg-card border border-border space-y-4">
              <Textarea value={aboutText} onChange={(e) => setAboutText(e.target.value)} rows={6} placeholder="Write about your taxi service..." />
              <button onClick={saveAbout} className="flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:brightness-110 transition-all">
                <Save className="h-4 w-4" /> Save Changes
              </button>
            </div>
          </div>
        )}

        {/* Testimonials Tab */}
        {tab === "testimonials" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-display font-semibold text-foreground">Testimonials ({testimonials.length})</h2>
              <div className="flex gap-3">
                <button onClick={addTestimonial} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:brightness-110 transition-all">
                  <Plus className="h-4 w-4" /> Add Testimonial
                </button>
                <button onClick={() => saveTestimonials(testimonials)} className="flex items-center gap-2 px-4 py-2 rounded-lg border border-primary text-primary text-sm font-semibold hover:bg-primary/10 transition-all">
                  <Save className="h-4 w-4" /> Save All
                </button>
              </div>
            </div>
            {testimonials.map((t) => (
              <div key={t.id} className="p-6 rounded-xl bg-card border border-border space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div><label className="text-xs text-muted-foreground">Customer Name</label><Input value={t.name} onChange={(e) => updateTestimonial(t.id, "name", e.target.value)} /></div>
                  <div><label className="text-xs text-muted-foreground">Initials (Avatar)</label><Input value={t.avatar} onChange={(e) => updateTestimonial(t.id, "avatar", e.target.value)} /></div>
                  <div>
                    <label className="text-xs text-muted-foreground">Rating (1-5)</label>
                    <div className="flex items-center gap-1 mt-1">
                      {[1, 2, 3, 4, 5].map((r) => (
                        <button key={r} onClick={() => updateTestimonial(t.id, "rating", r)} className="p-0.5">
                          <Star className={`h-5 w-5 ${r <= t.rating ? "text-primary fill-primary" : "text-muted-foreground"}`} />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <div><label className="text-xs text-muted-foreground">Review Text</label><Textarea value={t.text} onChange={(e) => updateTestimonial(t.id, "text", e.target.value)} rows={2} /></div>
                <div className="flex justify-end">
                  <button onClick={() => deleteTestimonial(t.id)} className="flex items-center gap-1 text-sm text-destructive hover:underline"><Trash2 className="h-4 w-4" /> Remove</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Site Settings Tab */}
        {tab === "settings" && (
          <div className="space-y-6">
            <h2 className="text-xl font-display font-semibold text-foreground">Site-Wide Settings</h2>
            <div className="p-6 rounded-xl bg-card border border-border space-y-6">
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-3">Company Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div><label className="text-xs text-muted-foreground">Company Name</label><Input value={siteSettings.companyName} onChange={(e) => updateSetting("companyName", e.target.value)} /></div>
                  <div><label className="text-xs text-muted-foreground">Phone Number</label><Input value={siteSettings.phone} onChange={(e) => updateSetting("phone", e.target.value)} /></div>
                  <div><label className="text-xs text-muted-foreground">Email</label><Input value={siteSettings.email} onChange={(e) => updateSetting("email", e.target.value)} /></div>
                  <div><label className="text-xs text-muted-foreground">Address</label><Input value={siteSettings.address} onChange={(e) => updateSetting("address", e.target.value)} /></div>
                </div>
                <div className="mt-3">
                  <label className="text-xs text-muted-foreground">Tagline</label>
                  <Textarea value={siteSettings.tagline} onChange={(e) => updateSetting("tagline", e.target.value)} rows={2} />
                </div>
              </div>

              <div className="border-t border-border pt-6">
                <h3 className="text-sm font-semibold text-foreground mb-3">Social Media Links</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div><label className="text-xs text-muted-foreground">WhatsApp URL</label><Input value={siteSettings.whatsapp} onChange={(e) => updateSetting("whatsapp", e.target.value)} placeholder="https://wa.me/91..." /></div>
                  <div><label className="text-xs text-muted-foreground">Instagram URL</label><Input value={siteSettings.instagram} onChange={(e) => updateSetting("instagram", e.target.value)} placeholder="https://instagram.com/..." /></div>
                  <div><label className="text-xs text-muted-foreground">Twitter / X URL</label><Input value={siteSettings.twitter} onChange={(e) => updateSetting("twitter", e.target.value)} placeholder="https://twitter.com/..." /></div>
                  <div><label className="text-xs text-muted-foreground">Facebook URL</label><Input value={siteSettings.facebook} onChange={(e) => updateSetting("facebook", e.target.value)} placeholder="https://facebook.com/..." /></div>
                  <div><label className="text-xs text-muted-foreground">YouTube URL</label><Input value={siteSettings.youtube} onChange={(e) => updateSetting("youtube", e.target.value)} placeholder="https://youtube.com/@..." /></div>
                </div>
              </div>

              <div className="border-t border-border pt-6">
                <h3 className="text-sm font-semibold text-foreground mb-3">Google Map Embed</h3>
                <div><label className="text-xs text-muted-foreground">Map Embed URL</label><Input value={siteSettings.mapEmbedUrl} onChange={(e) => updateSetting("mapEmbedUrl", e.target.value)} placeholder="https://www.google.com/maps/embed?..." /></div>
              </div>

              <button onClick={handleSaveSiteSettings} className="flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:brightness-110 transition-all">
                <Save className="h-4 w-4" /> Save Site Settings
              </button>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

const Admin = () => {
  const [authed, setAuthed] = useState(() => localStorage.getItem(STORAGE_KEY_AUTH) === "true");
  const handleLogout = () => { localStorage.removeItem(STORAGE_KEY_AUTH); setAuthed(false); };
  if (!authed) return <AdminLogin onLogin={() => setAuthed(true)} />;
  return <AdminDashboard onLogout={handleLogout} />;
};

export default Admin;
