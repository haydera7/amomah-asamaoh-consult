import { Target, Eye, Heart, Lightbulb, Award, TrendingUp, Handshake } from 'lucide-react';
import PageHeader from './PageHeader';
export default function About() {
  const values = [
    { icon: Lightbulb, title: 'Creativity', description: 'We bring fresh, innovative ideas to every campaign and content piece.' },
    { icon: Award, title: 'Professionalism', description: 'We maintain the highest standards in every aspect of our work.' },
    { icon: TrendingUp, title: 'Innovation', description: 'We stay ahead of trends and embrace new technologies.' },
    { icon: Handshake, title: 'Collaboration', description: 'We work closely with our clients as partners in success.' },
    { icon: Target, title: 'Results-Driven', description: 'We focus on measurable outcomes that impact your bottom line.' },
  ];

  const reasons = [
    { title: 'Industry Expertise', description: 'Deep understanding of hospitality and tourism sector dynamics.' },
    { title: 'Proven Track Record', description: 'Successfully helped 50+ businesses grow their online presence.' },
    { title: 'Local Knowledge', description: "Expert understanding of Ghana's market and cultural nuances." },
    { title: 'Creative Excellence', description: 'Award-winning content that captures attention and drives engagement.' },
    { title: 'Data-Driven Approach', description: 'Strategic decisions backed by analytics and performance metrics.' },
    { title: 'Dedicated Support', description: 'Personalized attention and responsive communication at every step.' },
  ];

  return (
    <div className="pt-20">

 {/* ABOUT HERO SECTION */}

 <PageHeader title="About Us" subtitle="Learn more about our journey and mission." />

<section className="relative bg-[#0F172A] text-white py-32 overflow-hidden">

  {/* Background Image */}
  <div 
    className="absolute inset-0 bg-cover bg-center opacity-30"
    style={{ backgroundImage: "url('/socialMediaStrategy.png')" }}
  ></div>

  {/* Overlay */}
  <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/30"></div>

  <div className="relative z-10 max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

    {/* Left Content */}
    <div data-aos="fade-right">
      <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6">
        Your Trusted Partner in  
        <span className="text-yellow-500 block">Hospitality & Tourism Growth</span>
      </h1>

      <p className="text-lg text-gray-300 leading-relaxed mb-10 max-w-xl">
        We help hospitality brands elevate their online presence through
        innovative digital strategies, captivating content, and data-driven 
        social media management.
      </p>

      <button 
        onClick={() => onNavigate('contact')}
        className="bg-yellow-500 hover:bg-yellow-600 px-10 py-4 rounded-xl font-semibold text-lg shadow-lg transition flex items-center gap-3"
      >
        Get Started
      </button>
    </div>

    {/* Right Side Image Card */}
    <div 
      data-aos="fade-left"
      className="hidden md:block"
    >
      <div className="rounded-3xl overflow-hidden shadow-2xl border border-white/10">
        <img 
          src="/whoweare.png" 
          alt="Our Team" 
          className="w-full h-[420px] object-cover"
        />
      </div>
    </div>

  </div>
</section>


      {/* Who We Are */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

          {/* Text */}
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Who We Are</h2>
            <p className="text-lg text-gray-700 mb-4 leading-relaxed">
              Amomah-Asamoah Consult is a social media management and consulting firm based in Kumasi, Ghana—specializing in hospitality and tourism.
            </p>
            <p className="text-lg text-gray-700 mb-4 leading-relaxed">
              Our team blends digital expertise with a deep understanding of hospitality, allowing us to create meaningful, data-driven strategies.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              From content creation to brand storytelling, we deliver results that elevate brands and grow revenue.
            </p>
          </div>

          {/* Mission + Vision */}
          <div className="space-y-6">
            <div className="p-8 rounded-2xl shadow-sm border border-gray-100 bg-white">
              <div className="flex gap-4 items-start">
                <div className="bg-yellow-500 p-3 rounded-xl">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">Our Mission</h3>
                  <p className="text-gray-600 mt-2">
                    To empower hospitality and tourism businesses with innovative strategies that enhance visibility and drive growth.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-8 rounded-2xl shadow-sm border border-gray-100 bg-white">
              <div className="flex gap-4 items-start">
                <div className="bg-gray-900 p-3 rounded-xl">
                  <Eye className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">Our Vision</h3>
                  <p className="text-gray-600 mt-2">
                    To become Ghana’s leading social media management agency for the hospitality and tourism industry.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <span className="text-yellow-600 font-semibold tracking-widest uppercase text-sm">Our Core Values</span>
          <h2 className="text-4xl font-bold text-gray-900 mt-3">What Drives Us</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {values.map((v, idx) => (
              <div key={idx} className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-left hover:shadow-md transition">
                <v.icon className="w-10 h-10 text-yellow-500 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{v.title}</h3>
                <p className="text-gray-600 leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-gray-900">Why Choose Us</h2>
          <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">
            We combine industry expertise with creative excellence to help your brand thrive.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {reasons.map((r, i) => (
              <div key={i} className="p-6 bg-gray-50 rounded-xl border-l-4 border-yellow-500 text-left hover:bg-white transition">
                <h3 className="text-lg font-semibold text-gray-900">{r.title}</h3>
                <p className="text-gray-600 mt-2">{r.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-[#0F172A] text-white text-center getstart ">
        <Heart className="w-14 h-14 text-yellow-500 mx-auto mb-6" />
        <h2 className="text-4xl font-bold mb-4">Let’s Build Something Great Together</h2>
        <p className="text-lg text-gray-300 max-w-xl mx-auto">
          Partner with us to elevate your hospitality brand and achieve your digital goals.
        </p>
      </section>

    </div>
  );
}
