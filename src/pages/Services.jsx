import { Target, MessageSquare, TrendingUp, Award, Users, BookOpen, CheckCircle, ArrowRight } from 'lucide-react';

export default function Services({ onNavigate }) {
  const services = [
    {
      icon: <Target className="w-12 h-12" />,
      title: 'Social Media Strategy & Management',
      description: 'Comprehensive social media planning and execution tailored to your business goals.',
      features: [
        'Custom social media strategy development',
        'Platform selection and optimization',
        'Content calendar planning',
        'Daily account management and monitoring',
        'Community engagement and response management',
        'Performance tracking and reporting',
      ],
    },
    {
      icon: <MessageSquare className="w-12 h-12" />,
      title: 'Content Marketing',
      description: 'Compelling content that tells your brand story and attracts your ideal customers.',
      features: [
        'Professional photography and videography',
        'Engaging social media posts and captions',
        'Blog articles and long-form content',
        'Visual design and graphics',
        'Video editing and production',
        'Content optimization for each platform',
      ],
    },
    {
      icon: <TrendingUp className="w-12 h-12" />,
      title: 'Digital Advertising',
      description: 'Strategic paid campaigns that maximize ROI and drive bookings.',
      features: [
        'Facebook and Instagram ad campaigns',
        'Google Ads for hospitality',
        'Audience targeting and segmentation',
        'Ad creative development',
        'A/B testing and optimization',
        'Campaign performance analysis',
      ],
    },
    {
      icon: <Award className="w-12 h-12" />,
      title: 'Brand Development',
      description: 'Build a strong, memorable brand identity that resonates with your target audience.',
      features: [
        'Brand strategy and positioning',
        'Visual identity development',
        'Brand voice and messaging',
        'Logo and graphic design',
        'Brand guidelines creation',
        'Reputation management',
      ],
    },
    {
      icon: <BookOpen className="w-12 h-12" />,
      title: 'Training & Consulting',
      description: 'Empower your team with the knowledge and skills to excel in social media marketing.',
      features: [
        'Social media workshops for staff',
        'One-on-one coaching sessions',
        'Content creation training',
        'Analytics and insights training',
        'Best practices in hospitality marketing',
        'Customized training programs',
      ],
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: 'Influencer Partnerships',
      description: 'Connect with the right influencers to expand your reach and build credibility.',
      features: [
        'Influencer identification and vetting',
        'Partnership negotiation',
        'Campaign coordination',
        'Content collaboration',
        'Performance measurement',
        'Relationship management',
      ],
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
     <section className="relative py-32 bg-white">
  <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 px-6 items-center">

    {/* Left */}
    <div>
      <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
        Elevate Your  
        <span className="text-blue-700"> Digital Presence</span>
      </h1>

      <p className="text-lg text-gray-600 leading-relaxed mb-8">
        A powerful blend of strategy, creativity, and technology — tailored 
        specifically for hospitality and tourism brands.
      </p>

      <button
        onClick={() => onNavigate('contact')}
        className="bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold hover:bg-blue-800 transition-all"
      >
        Start Your Project
      </button>
    </div>

    {/* Right Visual Accent */}
    <div className="relative">
      <div className="w-full h-72 bg-gradient-to-br from-blue-200 to-blue-500 rounded-3xl blur-xl opacity-40"></div>
    </div>

  </div>
</section>


      {/* Services List */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {services.map((service, index) => (
              <div
                key={index}
                className={`grid md:grid-cols-2 gap-12 items-start ${
                  index % 2 === 1 ? 'md:flex-row-reverse' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'md:order-2' : ''}>
                  <div className="bg-gradient-to-br from-yellow-50 to-white p-8 rounded-2xl border-2 border-yellow-100">
                    <div className="text-yellow-600 mb-6">{service.icon}</div>
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                      {service.title}
                    </h2>
                    <p className="text-lg text-gray-700 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className={index % 2 === 1 ? 'md:order-1' : ''}>
                  <h3 className="text-xl font-semibold text-gray-900 mb-6">What's Included:</h3>
                  <ul className="space-y-4">
                    {service.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-start gap-3">
                        <CheckCircle className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Packages */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white p-8 md:p-12 rounded-2xl shadow-lg border border-gray-200">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
              Custom Packages Available
            </h2>
            <p className="text-lg text-gray-700 text-center mb-8 leading-relaxed">
              Every business is unique. We offer flexible packages that combine multiple services to meet your specific needs and budget. Let's discuss what will work best for your business.
            </p>
            <div className="text-center">
              <button
                onClick={() => onNavigate('contact')}
                className="bg-yellow-600 text-white px-10 py-4 rounded-lg hover:bg-yellow-700 transition-all font-semibold text-lg shadow-md hover:shadow-lg inline-flex items-center gap-2"
              >
                Request A Custom Quote <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
