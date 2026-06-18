import Link from "next/link";
import { Globe, MessageCircle, Camera, Play, Mail, Phone, MapPin } from "lucide-react";

const footerLinks = {
  customerCare: {
    title: "Customer Care",
    links: [
      { label: "Help Centre", href: "/help" },
      { label: "How to Buy", href: "/how-to-buy" },
      { label: "Track My Order", href: "/track-order" },
      { label: "Returns & Refunds", href: "/returns" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  aboutUs: {
    title: "About NexShop",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "NexShop Blog", href: "/blog" },
      { label: "Press Room", href: "/press" },
      { label: "Affiliate Program", href: "/affiliate" },
    ],
  },
  makeMoneyWithUs: {
    title: "Make Money With Us",
    links: [
      { label: "Sell on NexShop", href: "/sell" },
      { label: "Become an Affiliate", href: "/affiliate" },
      { label: "Advertise Your Products", href: "/advertise" },
      { label: "Seller Portal", href: "/seller" },
      { label: "Fulfillment Program", href: "/fulfillment" },
    ],
  },
};

const socialLinks = [
  { Icon: Globe, href: "#", label: "Facebook" },
  { Icon: MessageCircle, href: "#", label: "Twitter" },
  { Icon: Camera, href: "#", label: "Instagram" },
  { Icon: Play, href: "#", label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      {/* Top Bar */}
      <div className="bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center sm:text-left">
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <div className="w-10 h-10 bg-orange-500/20 rounded-full flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-orange-400" />
              </div>
              <div>
                <p className="text-xs text-gray-400">Call Us 24/7</p>
                <p className="font-semibold text-white">+92 300 1234567</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <div className="w-10 h-10 bg-orange-500/20 rounded-full flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-orange-400" />
              </div>
              <div>
                <p className="text-xs text-gray-400">Email Support</p>
                <p className="font-semibold text-white">support@nexshop.pk</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <div className="w-10 h-10 bg-orange-500/20 rounded-full flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-orange-400" />
              </div>
              <div>
                <p className="text-xs text-gray-400">Head Office</p>
                <p className="font-semibold text-white">Karachi, Pakistan</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand Column */}
          <div>
            <Link href="/" className="inline-block mb-4">
              <span className="text-3xl font-black tracking-tight text-white">
                Nex<span className="text-orange-500">Shop</span>
              </span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              Pakistan&apos;s leading online marketplace. Shop millions of products across electronics, fashion, home, and more — delivered to your door.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 bg-slate-700 hover:bg-orange-500 rounded-full flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4 text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 pb-2 border-b border-slate-700">
              {footerLinks.customerCare.title}
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.customerCare.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-orange-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 pb-2 border-b border-slate-700">
              {footerLinks.aboutUs.title}
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.aboutUs.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-orange-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Make Money */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 pb-2 border-b border-slate-700">
              {footerLinks.makeMoneyWithUs.title}
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.makeMoneyWithUs.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-orange-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} NexShop. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">
              Terms of Service
            </Link>
            <Link href="/cookies" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">
              Cookie Policy
            </Link>
          </div>
          {/* Payment Icons */}
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <span className="bg-slate-700 px-2 py-0.5 rounded text-gray-300 font-mono">VISA</span>
            <span className="bg-slate-700 px-2 py-0.5 rounded text-gray-300 font-mono">MC</span>
            <span className="bg-slate-700 px-2 py-0.5 rounded text-gray-300 font-mono">JazzCash</span>
            <span className="bg-slate-700 px-2 py-0.5 rounded text-gray-300 font-mono">EasyPaisa</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
