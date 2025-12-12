import { ArrowRight, TrendingUp, Users, Target, Award, MessageSquare, BarChart3 } from 'lucide-react';
import { useState, useEffect } from 'react';
import FAQ from '../components/FAQ';

export default function Home({ onNavigate }) {
  const [stats, setStats] = useState({ followers: 0, engagement: 0, clients: 0 });

  useEffect(() => {
    const animateStats = () => {
      const duration = 2000;
      const steps = 60;
      const increment = duration / steps;

      const targets = { followers: 500000, engagement: 85, clients: 50 };
      let currentStep = 0;

      const timer = setInterval(() => {
        currentStep++;
        const progress = currentStep / steps;

        setStats({
          followers: Math.floor(targets.followers * progress),
          engagement: Math.floor(targets.engagement * progress),
          clients: Math.floor(targets.clients * progress),
        });

        if (currentStep >= steps) {
          clearInterval(timer);
          setStats(targets);
        }
      }, increment);

      return () => clearInterval(timer);
    };

    const timer = setTimeout(animateStats, 500);
    return () => clearTimeout(timer);
  }, []);

  const services = [
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Social Media Strategy',
      description: 'Custom strategies designed to elevate your hospitality brand online.',
    },
    {
      icon: <MessageSquare className="w-8 h-8" />,
      title: 'Content Marketing',
      description: 'Engaging content that captures your brand story and attracts customers.',
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Digital Advertising',
      description: 'Targeted ad campaigns that drive bookings and increase revenue.',
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Brand Development',
      description: 'Build a memorable brand identity that stands out in the market.',
    },
  ];

  const testimonials = [
    {
      name: 'Kwame Mensah',
      role: 'Hotel Manager, Golden Tulip',
      text: 'Amomah-Asamoah Consult transformed our social media presence. Our bookings increased by 40% in just three months!',
    },
    {
      name: 'Abena Osei',
      role: 'Owner, Afrikiko Restaurant',
      text: 'Professional, creative, and results-driven. They truly understand the hospitality industry.',
    },
    {
      name: 'Samuel Boateng',
      role: 'Director, Kumasi Tours',
      text: 'The team helped us reach international audiences. Our tour bookings have never been better!',
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section 
      <section className="relative  text-white py-24 md:py-32 overflow-hidden bgimage ">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div >
             <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
                Empowering Hospitality & Tourism Brands  
               <span className="text-yellow-400"> Through Innovation</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-200 mb-8 leading-relaxed">
                Empowering hotels, restaurants, and tourism businesses with creative content and strategic digital marketing that drives real results.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => onNavigate('contact')}
                  className="bg-yellow-600 text-white px-8 py-4 rounded-lg hover:bg-yellow-700 transition-all font-semibold flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
                >
                  Book A Consultation <ArrowRight size={20} />
                </button>
                <button
                  onClick={() => onNavigate('portfolio')}
                  className="border-2 border-white text-white px-8 py-4 rounded-lg hover:bg-white hover:text-blue-900 transition-all font-semibold"
                >
                  View Our Work
                </button>
              </div>
            </div>

          
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20">
                <BarChart3 className="w-12 h-12 text-yellow-500 mb-3" />
                <div className="text-3xl font-bold mb-1">{stats.followers.toLocaleString()}+</div>
                <div className="text-gray-200 text-sm">Followers Generated</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20">
                <TrendingUp className="w-12 h-12 text-yellow-500 mb-3" />
                <div className="text-3xl font-bold mb-1">{stats.engagement}%</div>
                <div className="text-gray-200 text-sm">Avg. Engagement Rate</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20 col-span-2">
                <Users className="w-12 h-12 text-yellow-500 mb-3" />
                <div className="text-3xl font-bold mb-1">{stats.clients}+</div>
                <div className="text-gray-200 text-sm">Satisfied Clients Across Ghana</div>
              </div>
            </div>
          </div>
        </div>
      </section>*/}

<section className="relative text-white py-32 bg-cover bg-center bgimage overflow-hidden"
 style={{ backgroundImage: "url('/visit_ghana.png')" }}>
  
  {/* overlay */}
  <div className="absolute inset-0 bg-black/60 "></div>

  <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

    {/* left content */}
    <div data-aos="fade-right">
     
      
      <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
        Empowering Hospitality & Tourism Brands  
        <span className="text-yellow-400"> Through Innovation</span>
      </h1>

      <p className="text-lg text-gray-200 mb-8 max-w-xl">
        We help hotels, restaurants, and tourism companies grow through
        strategic social media management, powerful content creation, 
        and data-driven digital marketing.
      </p>

      <div className="flex flex-col sm:flex-row gap-4">
        <button
         onClick={() => onNavigate('contact')}
         className="bg-yellow-500 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-yellow-600 flex items-center gap-2">
          Book a Consultation <ArrowRight size={20} />
        </button>

        <button 
         onClick={() => onNavigate('portfolio')}
        className="border border-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-white hover:text-gray-900">
          View Portfolio
        </button>
      </div>
    </div>

    {/* right image collage */}
    <div className="grid grid-cols-2 gap-4 overflow-hidden" data-aos="zoom-in">
      <img src="/hotel.png" className="rounded-2xl shadow-lg w-full h-64 object-cover " />
      <img src="/restraunt.png" className="rounded-2xl shadow-lg w-full h-64 object-cover mt-8" />
      <img src="/tourism.png" className="rounded-2xl shadow-lg w-full h-64 object-cover col-span-2 mt-4" />
    </div>

  </div>
</section>




   <section className="py-20 bg-white">
  <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

    {/* Left – Text */}
    <div data-aos="fade-right">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
        Who We Are
      </h2>

      <p className="text-lg text-gray-600 leading-relaxed mb-6">
        Amomah-Asamoah Consult is a premier digital marketing and 
        social media management agency helping hospitality and tourism 
        brands grow with clarity, creativity, and strategy.
      </p>

      <p className="text-lg text-gray-600 leading-relaxed">
        We partner with hotels, restaurants, and tourism companies to 
        build strong online identities, create engaging content, and 
        execute data-driven marketing campaigns that produce real results.
      </p>
    </div>

    {/* Right – Image */}
    <div className="w-full" data-aos="fade-left">
      <img 
        src="/team.png" 
        alt="About our agency" 
        className="w-3xl h-80 object-cover rounded-2xl shadow-lg"
      />
    </div>

  </div>
</section>




      {/* Services */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Services
            </h2>
            <p className="text-lg text-gray-600">
              Comprehensive social media solutions tailored for hospitality businesses
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8" >
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100"
             >
                <div className="text-yellow-600 mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => onNavigate('services')}
              className="bg-blue-900 text-white px-8 py-3 rounded-lg hover:bg-blue-800 transition-colors font-semibold inline-flex items-center gap-2"
            >
              View All Services <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Our Clients Say
            </h2>
            <p className="text-lg text-gray-600">Real results from real businesses</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-50 p-8 rounded-xl border border-gray-200">
                <div className="text-yellow-500 text-4xl mb-4">"</div>
                <p className="text-gray-700 mb-6 leading-relaxed">{testimonial.text}</p>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FAQ />

      {/* CTA */}
      <section className="py-20  text-white getstart">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-2xl font-bold mb-6">
            Ready to Transform Your Social Media Presence?
          </h2>
          <p className="text-xl text-gray-200 mb-8">
            Let's discuss how we can help your hospitality business thrive online
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className=" text-white px-10 py-4 rounded-lg transition-all font-semibold text-lg shadow-lg hover:shadow-xl inline-flex items-center gap-2 startbtn"
          >
            Get Started Today <ArrowRight size={20} />
          </button>
        </div>
      </section>
    </div>
  );
}
