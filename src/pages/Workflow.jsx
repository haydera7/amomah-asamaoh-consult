import { UserPlus, Calendar, Rocket, BarChart, MessageCircle, ArrowRight } from 'lucide-react';

export default function Workflow({ onNavigate }) {
  const steps = [
    {
      number: '01',
      icon: <UserPlus className="w-12 h-12" />,
      title: 'Client Onboarding',
      description: 'We begin by understanding your business, goals, target audience, and unique value proposition.',
      details: [
        'Initial consultation and discovery call',
        'Business and brand analysis',
        'Competitor research',
        'Goal setting and KPI definition',
        'Platform audit and recommendations',
      ],
    },
    {
      number: '02',
      icon: <Calendar className="w-12 h-12" />,
      title: 'Content Planning',
      description: 'We develop a comprehensive content strategy aligned with your business objectives.',
      details: [
        'Monthly content calendar creation',
        'Content theme and pillar development',
        'Visual style guide establishment',
        'Posting schedule optimization',
        'Campaign planning and coordination',
      ],
    },
    {
      number: '03',
      icon: <Rocket className="w-12 h-12" />,
      title: 'Execution',
      description: 'Our team brings your strategy to life with creative, engaging content.',
      details: [
        'Professional content creation',
        'Scheduled posting across platforms',
        'Real-time engagement and responses',
        'Community management',
        'Campaign launch and monitoring',
      ],
    },
    {
      number: '04',
      icon: <BarChart className="w-12 h-12" />,
      title: 'Monitoring & Analytics',
      description: 'We track performance metrics and continuously optimize for better results.',
      details: [
        'Daily performance monitoring',
        'Weekly analytics review',
        'Monthly comprehensive reports',
        'ROI analysis and insights',
        'Strategy adjustment recommendations',
      ],
    },
    {
      number: '05',
      icon: <MessageCircle className="w-12 h-12" />,
      title: 'Client Engagement',
      description: 'We maintain transparent communication and collaborate closely with you throughout.',
      details: [
        'Regular check-in meetings',
        'Performance review sessions',
        'Strategy refinement discussions',
        'Feedback incorporation',
        'Continuous improvement initiatives',
      ],
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-28 bg-white">
  <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 px-6 items-center">

    {/* Left side */}
    <div>
      <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
        Our Workflow  
        <span className="text-blue-800"> Simplified</span>
      </h1>
      <p className="text-lg text-gray-600 leading-relaxed mb-8">
        A structured yet flexible process designed to deliver consistency, clarity, 
        and long-term success.
      </p>

      <button
        onClick={() => onNavigate('contact')}
        className="bg-blue-900 text-white px-8 py-4 rounded-xl font-semibold hover:bg-blue-800 transition-all"
      >
        Start With Us
      </button>
    </div>

    {/* Right accent */}
    <div className="relative">
      <div className="w-full h-72 bg-gradient-to-br from-blue-300 to-blue-600 rounded-3xl blur-xl opacity-40"></div>
    </div>

  </div>
</section>


      {/* Workflow Steps */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute left-16 top-32 bottom-0 w-0.5 bg-gradient-to-b from-yellow-600 to-transparent"></div>
                )}

                <div className="grid md:grid-cols-12 gap-8 items-start">
                  <div className="md:col-span-3 flex flex-col items-center md:items-start">
                    <div className="bg-gradient-to-br from-yellow-600 to-yellow-700 text-white w-32 h-32 rounded-2xl flex items-center justify-center shadow-lg mb-4">
                      {step.icon}
                    </div>
                    <div className="text-6xl font-bold text-gray-200">{step.number}</div>
                  </div>

                  <div className="md:col-span-9">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">{step.title}</h2>
                    <p className="text-lg text-gray-700 mb-6 leading-relaxed">{step.description}</p>

                    <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                      <h3 className="font-semibold text-gray-900 mb-4">Key Activities:</h3>
                      <ul className="space-y-2">
                        {step.details.map((detail, dIndex) => (
                          <li key={dIndex} className="flex items-start gap-3">
                            <div className="w-2 h-2 bg-yellow-600 rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-gray-700">{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commitment Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
            Our Commitment To You
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">
              <div className="bg-yellow-100 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">🎯</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Transparent Process</h3>
              <p className="text-gray-600 leading-relaxed">
                You'll always know what we're working on and why. We believe in open communication and regular updates.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">
              <div className="bg-yellow-100 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">⚡</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Flexible Approach</h3>
              <p className="text-gray-600 leading-relaxed">
                We adapt our process to fit your unique needs and business requirements. No rigid formulas here.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">
              <div className="bg-yellow-100 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">📊</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Measurable Results</h3>
              <p className="text-gray-600 leading-relaxed">
                Every action is tracked and measured. We focus on metrics that matter to your business success.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r  text-white getstart">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Experience Our Process?
          </h2>
          <p className="text-xl text-gray-200 mb-8">
            Let's start with a free consultation to discuss your needs and goals
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="bg-yellow-600 text-white px-10 py-4 rounded-lg hover:bg-yellow-700 transition-all font-semibold text-lg shadow-lg hover:shadow-xl inline-flex items-center gap-2 startbtn"
          >
            Book Your Free Consultation <ArrowRight size={20} />
          </button>
        </div>
      </section>
    </div>
  );
}
