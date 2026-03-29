export interface SiteSettings {
  companyName: string;
  tagline: string;
  phone: string;
  email: string;
  address: string;
  whatsapp: string;
  instagram: string;
  twitter: string;
  facebook: string;
  youtube: string;
  mapEmbedUrl: string;
}

const STORAGE_KEY = "rideswift_site_settings";

export const defaultSiteSettings: SiteSettings = {
  companyName: "L.R.S. Tours & Travels",
  tagline: "Your trusted partner for safe and affordable city travel since 2018.",
  phone: "+91 9899408449 , +91 8800915347",
  email: "info@lrstoursandtravels.in",
  address: "New Delhi, India",
  whatsapp: "https://wa.me/919899408449",
  instagram: "https://www.instagram.com/l.r.s.toursandtravels342?utm_source=qr&igsh=MmJ4YW82eGFrOWRr",
  twitter: "https://x.com/lrscabs342",
  facebook: "https://www.facebook.com/share/18canhRzu3/",
  youtube: "https://youtube.com/@rakeshsingh-hr8xe?si=BXehcR28JBbRy0Fg",
  mapEmbedUrl: "https://maps.app.goo.gl/L8mXmi21gpvhG9Ja9",
};

export const getSiteSettings = (): SiteSettings => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) return { ...defaultSiteSettings, ...JSON.parse(stored) };
  return defaultSiteSettings;
};

export const saveSiteSettings = (settings: SiteSettings) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
};
