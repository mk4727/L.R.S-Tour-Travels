import { MapPin } from "lucide-react";
import { getSiteSettings } from "@/data/siteSettings";

const MapSection = () => {
  const settings = getSiteSettings();
  return (
    <section className="py-24">
      <div className="container mx-auto">
        <div className="text-center mb-10 space-y-3">
          <span className="text-sm font-semibold text-primary uppercase tracking-wider flex items-center justify-center gap-2">
            <MapPin className="h-4 w-4" /> Our Location
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground">
            Find <span className="text-gradient">Us Here</span>
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Visit our office or reach out to us for any queries about rides and tour packages.
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden border border-border shadow-lg" style={{ height: "400px" }}>
          {/* <iframe
            src={settings.mapEmbedUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="RideSwift Location"
          /> */}
           <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13541.305553934058!2d77.06284025353527!3d28.571273561168343!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1b0e04dc8f4f%3A0x8da957744e23024c!2sSector%208%20Dwarka%2C%20Dwarka%2C%20Delhi%2C%20110077!5e1!3m2!1sen!2sin!4v1774704161835!5m2!1sen!2sin"
            width="100%"
             height="100%"
             style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="L.R.S TOURS & Travels"/>
        </div>
      </div>
    </section>
  );
};

export default MapSection;
