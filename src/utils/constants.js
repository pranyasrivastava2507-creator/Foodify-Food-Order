const fallbackLogo = new URL("../logo.jpg", import.meta.url).href;

// Parcel 2 inlines static process.env.* references at build time.
// Override via a root .env file or Vercel Environment Variables.
export const RESTAURANT_API_URL =
  process.env.RESTAURANT_API_URL ||
  "https://www.swiggy.com/dapi/restaurants/list/v5?lat=26.83730&lng=80.91650&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING";
export const MENU_API_URL = process.env.MENU_API_URL || "";
export const CDN_URL =
  process.env.CDN_URL ||
  "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/";
export const LOGO_URL = process.env.LOGO_URL || fallbackLogo;
export const FALLBACK_LOGO = fallbackLogo;

export const CONTACT_EMAIL = process.env.CONTACT_EMAIL || "";
export const CONTACT_PHONE = process.env.CONTACT_PHONE || "";
export const CONTACT_ADDRESS = process.env.CONTACT_ADDRESS || "";
