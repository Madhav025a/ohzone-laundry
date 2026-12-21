import { absoluteAssetUrl } from "@/lib/asset-origin";
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, MapPin, Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { business } from "@/lib/ohzone";
import { OpenNow, BackToTop } from "@/components/visit-tools";
import logoAsset from "@/assets/ohzone-logo-transparent.png.asset.json";
const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Ohzone" },
  { to: "/why-ozone", label: "Why Ozone?" },
  { to: "/equipment", label: "Our Equipment" },
  { to: "/residential-ozone", label: "Home & Business" },
  { to: "/animal-shelter-initiative", label: "Community" },
  { to: "/location", label: "Location" },
  { to: "/contact", label: "Contact" },
] as const;
export function Wordmark() {
  return (
    <Link to="/" className="wordmark" aria-label="Ohzone Laundry home">
      <img className="site-logo" src={absoluteAssetUrl(logoAsset.url)} width={1042} height={374} alt="Ohzone Laundry — Fresh Thinking. Better Laundry." />
    </Link>
  );
}
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="topbar">
        <div className="site-container">
          <span>
            <MapPin size={12} /> Erie, Pennsylvania · Your neighborhood laundromat
          </span>
          <div className="topbar-message"><OpenNow /></div>
        </div>
      </div>
      <header className="site-header">
        <div className="site-container header-inner">
          <Wordmark />
          <nav className="desktop-nav" aria-label="Main navigation">
            {nav.map((item) =>
              item.to === "/residential-ozone" ? (
                <div className="nav-dropdown" key={item.to}>
                  <Link className="nav-link inline-flex items-center gap-1" to={item.to}>
                    {item.label}
                    <ChevronDown size={10} />
                  </Link>
                  <div className="dropdown-links">
                    <Link to="/residential-ozone">Residential ozone laundering</Link>
                    <Link to="/commercial-ozone">Commercial ozone laundering</Link>
                    <Link to="/storm-systems">Water Energy Storm systems</Link>
                    <Link to="/ozone-news">Dave’s OZONE NEWS article</Link>
                    <Link to="/residential-ozone-strategy">Could ozone be the next microwave?</Link>
                    <Link to="/15-reasons-to-ohzone">15 more reasons to consider Ohzone</Link>
                  </div>
                </div>
              ) : (
                <Link className="nav-link" key={item.to} to={item.to}>
                  {item.label}
                </Link>
              ),
            )}
          </nav>
          <Button asChild className="desktop-visit" size="sm">
            <Link to="/location">
              Plan your visit <ArrowUpRight />
            </Link>
          </Button>
          <Button
            className="mobile-toggle"
            variant="ghost"
            size="icon"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
        {open && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {nav.map((item) => (
              <Link key={item.to} to={item.to} onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
            <Link to="/commercial-ozone" onClick={() => setOpen(false)}>
              Commercial ozone
            </Link>
            <Link to="/storm-systems" onClick={() => setOpen(false)}>
              Water Energy Storm systems
            </Link>
            <Link to="/ozone-news" onClick={() => setOpen(false)}>
              Dave’s OZONE NEWS article
            </Link>
            <Link to="/residential-ozone-strategy" onClick={() => setOpen(false)}>
              Ozone: the next microwave?
            </Link>
            <Link to="/15-reasons-to-ohzone" onClick={() => setOpen(false)}>
              15 more reasons to consider Ohzone
            </Link>
          </nav>
        )}
      </header>
    </>
  );
}
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <BackToTop />
      <div className="site-container">
        <div className="footer-grid">
          <div>
            <Wordmark />
            <p className="mt-5">
              Greener & Cleaner.
              <br />A fresh approach to laundry.
              <br />A lasting commitment to Erie.
            </p>
          </div>
          <div>
            <h3>EXPLORE OHZONE</h3>
            <div className="footer-links">
              <Link to="/about">About Ohzone</Link>
              <Link to="/why-ozone">Why ozone?</Link>
              <Link to="/equipment">Our equipment</Link>
              <Link to="/location">Plan your visit</Link>
              <Link to="/contact">Contact form</Link>
            </div>
          </div>
          <div>
            <h3>BEYOND THE LAUNDROMAT</h3>
            <div className="footer-links">
              <Link to="/residential-ozone">Residential ozone</Link>
              <Link to="/commercial-ozone">Commercial ozone</Link>
              <Link to="/animal-shelter-initiative">Animal shelter initiative</Link>
              <Link to="/ozone-news">Dave’s OZONE NEWS article</Link>
              <Link to="/residential-ozone-strategy">The next microwave?</Link>
              <Link to="/15-reasons-to-ohzone">15 more reasons to consider Ohzone</Link>
            </div>
          </div>
          <div>
            <h3>FIND US IN ERIE</h3>
            <p>
              {business.street}
              <br />
              {business.city}, {business.region} {business.postalCode}
            </p>
            <p>Open every day · {business.hours.display}</p>
            <div className="footer-links mb-4">
              {business.phones.map((phone) => (
                <a key={phone.href} href={phone.href}>
                  {phone.display}
                </a>
              ))}
              <a href={`mailto:${business.email}`}>{business.email}</a>
            </div>
            <div className="footer-links">
              <a href="https://pro-o3.com/" target="_blank" rel="noreferrer">
                Pro-O3 ↗
              </a>
              <a href="https://waterenergy.com/" target="_blank" rel="noreferrer">
                Water Energy ↗
              </a>
              <a href="https://www.dexterpay.com/" target="_blank" rel="noreferrer">
                DexterPay ↗
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Ohzone Laundry. All rights reserved.</span>
          <span>Made for our community. Mindful of our planet.</span>
          <Link to="/privacy">Privacy policy</Link>
        </div>
      </div>
    </footer>
  );
}
