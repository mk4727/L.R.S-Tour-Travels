import { Shield, Clock, IndianRupee, HeartHandshake } from "lucide-react";

const features = [
  { icon: Shield, title: "Safe & Secure", desc: "Verified drivers and well-maintained vehicles for your peace of mind." },
  { icon: Clock, title: "Always On Time", desc: "Punctual pickups and efficient routes to get you there faster." },
  { icon: IndianRupee, title: "Fair Pricing", desc: "Transparent per-km pricing with no hidden charges or surge fees." },
  { icon: HeartHandshake, title: "Trusted Service", desc: "Serving thousands of happy customers since 2018 with excellence." },
];

const getStoredAbout = () => {
  return localStorage.getItem("rideswift_about") || null;
};

const AboutSection = () => {
  const customAbout = getStoredAbout();

  return (
    <section id="about" className="py-24 bg-card">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">About Us</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground leading-tight">
              Redefining Urban <span className="text-gradient">Transportation</span>
            </h2>
            {customAbout ? (
              <p className="text-muted-foreground leading-relaxed text-lg whitespace-pre-line">{customAbout}</p>
            ) : (
              <>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  Since 2018, RideSwift has been on a mission to make city travel safe, reliable, and affordable for everyone.
                  With a fleet of 50+ well-maintained vehicles and professional drivers, we cover every corner of the city.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Whether it's a quick office commute, airport transfer, or a family road trip — we've got the perfect ride for you.
                  Our commitment to quality and customer satisfaction sets us apart.
                </p>
              </>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            {features.map((f) => (
              <div key={f.title} className="p-6 rounded-xl bg-secondary/50 border border-border hover:border-primary/30 transition-all group">
                <f.icon className="h-8 w-8 text-primary mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-semibold text-foreground mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
