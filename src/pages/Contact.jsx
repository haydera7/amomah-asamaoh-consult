import { useState } from 'react';
import { Mail, Phone, MapPin, Send, Facebook, Instagram, Twitter, Linkedin, MessageCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    businessType: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', businessType: '', message: '' });
    }, 3000);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      {/* Hero Section */}
<section
  className="relative text-white overflow-hidden py-28"
  style={{ backgroundImage: "url('/contact.png')", backgroundSize: "cover", backgroundPosition: "center" }}
>
  {/* Dark overlay */}
  <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>

  {/* Gradient glow */}
  <div className="absolute inset-0 bg-gradient-to-b from-blue-900/60 via-blue-800/40 to-transparent"></div>

  {/* Content */}
  <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">

    <span className="px-4 py-1.5 rounded-full bg-yellow-500/20 text-yellow-300 text-sm font-semibold tracking-wide">
      Contact Us
    </span>

    <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mt-6 drop-shadow-lg">
      Let’s Build Something Great Together
    </h1>

    <p className="mt-6 text-lg md:text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
      Ready to transform your hospitality brand with premium digital strategy and content?
      Reach out and let's discuss how we can help your business grow.
    </p>

    {/* CTA Buttons */}
    <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
      <button
        className="bg-yellow-500 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-yellow-600 transition-all shadow-lg hover:shadow-xl flex items-center gap-2"
      >
        Send a Message <Send size={20} />
      </button>

      <button
        className="border border-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-white hover:text-gray-900 transition-all"
      >
        Schedule a Call
      </button>
    </div>
  </div>
</section>


      {/* Contact Form & Info */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12">
          {/* Form */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Send Us A Message</h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Fill out the form below and we'll get back to you within 24 hours. For urgent inquiries, please call or WhatsApp us directly.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-gray-900 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-yellow-600 focus:outline-none transition-colors"
                  placeholder="Your name"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-900 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-yellow-600 focus:outline-none transition-colors"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-gray-900 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-yellow-600 focus:outline-none transition-colors"
                    placeholder="+233 XX XXX XXXX"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="businessType" className="block text-sm font-semibold text-gray-900 mb-2">
                  Business Type *
                </label>
                <select
                  id="businessType"
                  name="businessType"
                  value={formData.businessType}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-yellow-600 focus:outline-none transition-colors"
                >
                  <option value="">Select your business type</option>
                  <option value="hotel">Hotel</option>
                  <option value="restaurant">Restaurant</option>
                  <option value="tourism">Tourism/Tour Company</option>
                  <option value="resort">Resort</option>
                  <option value="other">Other Hospitality Business</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-gray-900 mb-2">
                  Tell Us About Your Needs *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-yellow-600 focus:outline-none transition-colors resize-none"
                  placeholder="Tell us about your business and what you're looking to achieve..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-yellow-600 text-white px-8 py-4 rounded-lg hover:bg-yellow-700 transition-all font-semibold text-lg shadow-md hover:shadow-lg flex items-center justify-center gap-2"
              >
                {submitted ? (
                  "Message Sent! We'll be in touch soon."
                ) : (
                  <>
                    Send Message <Send size={20} />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            {/* Info Cards */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Contact Information</h2>
              <div className="space-y-6">
                <InfoItem icon={<MapPin className="w-6 h-6 text-yellow-600" />} title="Location" text="Kumasi, Ghana" />
                <InfoItem icon={<Phone className="w-6 h-6 text-yellow-600" />} title="Phone" text="+233 XX XXX XXXX" />
                <InfoItem icon={<Mail className="w-6 h-6 text-yellow-600" />} title="Email" text="info@amomah-asamoah.com" />
                <InfoItem icon={<MessageCircle className="w-6 h-6 text-green-600" />} title="WhatsApp" link="https://wa.me/233XXXXXXXXX" linkText="Chat with us on WhatsApp" />
              </div>
            </div>

            {/* Social Media */}
            <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border-2 border-blue-100">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Follow Us</h3>
              <p className="text-gray-600 mb-6">
                Stay connected and see our latest work on social media
              </p>
              <div className="flex gap-4">
                <SocialIcon icon={<Facebook className="w-6 h-6 text-blue-600" />} />
                <SocialIcon icon={<Instagram className="w-6 h-6 text-pink-600" />} />
                <SocialIcon icon={<Twitter className="w-6 h-6 text-blue-400" />} />
                <SocialIcon icon={<Linkedin className="w-6 h-6 text-blue-700" />} />
              </div>
            </div>

            {/* Office Hours */}
            <div className="bg-gradient-to-br from-yellow-50 to-white p-8 rounded-2xl border-2 border-yellow-100">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Office Hours</h3>
              <div className="space-y-2 text-gray-700">
                <p className="flex justify-between">
                  <span className="font-medium">Monday - Friday:</span>
                  <span>9:00 AM - 6:00 PM</span>
                </p>
                <p className="flex justify-between">
                  <span className="font-medium">Saturday:</span>
                  <span>10:00 AM - 2:00 PM</span>
                </p>
                <p className="flex justify-between">
                  <span className="font-medium">Sunday:</span>
                  <span>Closed</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Prefer To Schedule A Call?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Book a free 30-minute consultation to discuss your social media needs
          </p>
          <button className="bg-blue-900 text-white px-10 py-4 rounded-lg hover:bg-blue-800 transition-all font-semibold text-lg shadow-md hover:shadow-lg">
            Schedule A Call
          </button>
        </div>
      </section>
    </div>
  );
}

// Reusable Info Item Component
function InfoItem({ icon, title, text, link, linkText }) {
  return (
    <div className="flex items-start gap-4">
      <div className="bg-yellow-100 p-3 rounded-lg">{icon}</div>
      <div>
        <h3 className="font-semibold text-gray-900 mb-1">{title}</h3>
        {link ? (
          <a href={link} target="_blank" rel="noopener noreferrer" className="text-green-600 hover:text-green-700 font-medium">
            {linkText}
          </a>
        ) : (
          <p className="text-gray-600">{text}</p>
        )}
      </div>
    </div>
  );
}

// Social Icon Wrapper
function SocialIcon({ icon }) {
  return (
    <a href="#" className="bg-white p-3 rounded-lg border-2 border-gray-200 hover:border-yellow-600 transition-colors">
      {icon}
    </a>
  );
}
