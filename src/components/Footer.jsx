import { Facebook, Instagram, Linkedin, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer({ onNavigate }) {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Logo + Description */}
          <div>
          <img src="/logo.png" alt="Amomah-Asamoah Consult"  className="w-20 h-20 object-contain rounded-full mr-3" width={48} height={48} loading="lazy" style={{ imageRendering: 'auto' }} />
            <h3 className="text-xl font-extrabold mb-4">
              Amomah-Asamoah <span className="text-yellow-500">Consult</span>
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Transforming hospitality & tourism brands through social media excellence.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold uppercase mb-4 tracking-wide text-gray-200">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'About Us', 'Services', 'Portfolio', 'Contact'].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => onNavigate(item.toLowerCase().replace(' ', ''))}
                    className="text-gray-300 hover:text-yellow-500 transition-colors duration-300 font-medium"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold uppercase mb-4 tracking-wide text-gray-200">Contact Info</h4>
            <ul className="space-y-3 text-gray-300 text-sm">
              <li className="flex items-center gap-2">
                <MapPin size={18} className="text-yellow-500" />
                Kumasi, Ghana
              </li>
              <li className="flex items-center gap-2">
                <Phone size={18} className="text-yellow-500" />
                +233 XX XXX XXXX
              </li>
              <li className="flex items-center gap-2">
                <Mail size={18} className="text-yellow-500" />
                info@amomah-asamoah.com
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="font-semibold uppercase mb-4 tracking-wide text-gray-200">Follow Us</h4>
            <div className="flex gap-4 mt-1">
              {[Facebook, Instagram, Twitter, Linkedin].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="text-gray-300 hover:text-yellow-500 transition-all duration-300 transform hover:scale-110"
                >
                  <Icon size={22} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider + Copyright */}
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Amomah-Asamoah Consult. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
