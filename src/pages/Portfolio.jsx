import { TrendingUp, Users, Heart, ArrowRight } from 'lucide-react';

export default function Portfolio({ onNavigate }) {
  const caseStudies = [
    {
      title: 'Luxury Hotel Rebrand',
      client: 'Golden Palm Resort, Kumasi',
      category: 'Hotel',
      description: 'Complete social media transformation for a 5-star hotel looking to attract international guests.',
      results: [
        { label: 'Followers Growth', value: '+250%', icon: <Users /> },
        { label: 'Engagement Rate', value: '12.5%', icon: <Heart /> },
        { label: 'Bookings Increase', value: '+65%', icon: <TrendingUp /> },
      ],
      highlights: [
        'Created premium visual content showcasing hotel amenities',
        'Developed influencer partnership campaign',
        'Launched targeted Facebook and Instagram ads',
        'Achieved 3.2M reach in 6 months',
      ],
    },
    {
      title: 'Restaurant Social Media Launch',
      client: 'Afrikiko Restaurant & Lounge',
      category: 'Restaurant',
      description: 'Built social media presence from scratch for a new upscale restaurant in Kumasi.',
      results: [
        { label: 'Followers in 3 Months', value: '15,000+', icon: <Users /> },
        { label: 'Avg. Engagement', value: '8.2%', icon: <Heart /> },
        { label: 'Daily Reservations', value: '+120%', icon: <TrendingUp /> },
      ],
      highlights: [
        'Professional food photography and videography',
        'Created viral video content featuring signature dishes',
        'Engaged local food bloggers and influencers',
        'Built strong community through user-generated content',
      ],
    },
    {
      title: 'Tourism Campaign Success',
      client: 'Ashanti Cultural Tours',
      category: 'Tourism',
      description: 'Digital marketing campaign to promote cultural tourism experiences in the Ashanti Region.',
      results: [
        { label: 'International Reach', value: '2.5M+', icon: <Users /> },
        { label: 'Tour Bookings', value: '+180%', icon: <TrendingUp /> },
        { label: 'Engagement Rate', value: '15.3%', icon: <Heart /> },
      ],
      highlights: [
        'Created stunning visual content of cultural sites',
        'Developed partnerships with travel influencers',
        'Ran successful Google and Facebook ad campaigns',
        'Generated significant media coverage',
      ],
    },
  ];

  const stats = [
    { number: '500K+', label: 'Total Followers Generated' },
    { number: '85%', label: 'Average Engagement Rate' },
    { number: '50+', label: 'Successful Campaigns' },
    { number: '10M+', label: 'Content Impressions' },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      {/* Hero Section */}
<section className="relative  text-white overflow-hidden"
style={{ backgroundImage: "url('/visit_ghana.png')"}}>
  {/* Background gradient + overlay */}
 <div className="absolute inset-0 bg-black/60 "></div>

  <div className="max-w-7xl mx-auto px-6 lg:px-8 py-28 relative z-10 grid lg:grid-cols-2 gap-16 items-center">
    
    {/* Left Content */}
    <div>
      <span className="text-yellow-400 font-semibold tracking-wide text-sm uppercase">
        Portfolio Showcase
      </span>

      <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mt-4">
        Transforming Hospitality Brands  
        <span className="text-yellow-400"> Through Digital Excellence</span>
      </h1>

      <p className="mt-6 text-lg text-gray-200 max-w-xl">
        Discover the real results we’ve created for hotels, restaurants, and 
        tourism companies through premium content, strategy, and data-driven marketing.
      </p>

      <div className="mt-10 flex flex-col sm:flex-row gap-4">
        <button
          onClick={() => onNavigate('contact')}
          className="bg-yellow-500 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-yellow-600 flex items-center gap-2 shadow-lg"
        >
          Start a Project <ArrowRight size={20} />
        </button>

        <button
          onClick={() => onNavigate('portfolio')}
          className="border border-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-white hover:text-gray-900"
        >
          View Case Studies
        </button>
      </div>
    </div>

    {/* Image Collage */}
    <div className="grid grid-cols-2 gap-4">
      <img src="/hotel.png" className="rounded-2xl shadow-2xl w-full h-64 object-cover" />
      <img src="/restraunt.png" className="rounded-2xl shadow-2xl w-full h-64 object-cover mt-8" />
      <img src="/tourism.png" className="rounded-2xl shadow-2xl w-full h-72 object-cover col-span-2 mt-4" />
    </div>

  </div>
     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 mt-10">
    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
      {stats.map((stat, index) => (
        <div key={index} className="text-center">
          
          <div className="text-3xl md:text-4xl font-bold text-green-400 mb-2">
            {stat.number}
          </div>

          <div className="text-sm md:text-base text-gray-200 font-semibold">
            {stat.label}
          </div>

        </div>
            ))}
          </div>
        </div>
</section>

  

      {/* Case Studies */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              Case Studies
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Success Stories
            </h2>
            <p className="text-lg text-gray-600">
              Explore how we've transformed businesses across the hospitality sector
            </p>
          </div>

          <div className="space-y-20">
            {caseStudies.map((study, index) => (
              <div key={index} className="border-2 border-gray-200 rounded-2xl overflow-hidden">
                <div className="bg-gradient-to-br from-yellow-50 to-white p-8 md:p-12">
                  <div className="flex flex-wrap items-center gap-4 mb-6">
                    <span className="bg-yellow-600 text-white px-4 py-1.5 rounded-full text-sm font-semibold">
                      {study.category}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
                      {study.title}
                    </h3>
                  </div>

                  <p className="text-lg text-gray-700 mb-4">{study.client}</p>
                  <p className="text-gray-600 leading-relaxed mb-8">{study.description}</p>

                  <div className="grid md:grid-cols-3 gap-6 mb-8">
                    {study.results.map((result, rIndex) => (
                      <div
                        key={rIndex}
                        className="bg-white p-6 rounded-xl border-2 border-yellow-200 text-center"
                      >
                        <div className="text-yellow-600 flex justify-center mb-3">
                          {result.icon}
                        </div>
                        <div className="text-3xl font-bold text-gray-900 mb-1">
                          {result.value}
                        </div>
                        <div className="text-sm text-gray-600">{result.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="bg-white p-6 rounded-xl border border-gray-200">
                    <h4 className="font-semibold text-gray-900 mb-4">Key Highlights:</h4>
                    <ul className="grid md:grid-cols-2 gap-3">
                      {study.highlights.map((highlight, hIndex) => (
                        <li key={hIndex} className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-yellow-600 rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-gray-700">{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sample Content */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Sample Content
            </h2>
            <p className="text-lg text-gray-600">
              A glimpse of the creative content we produce for our clients
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { type: 'Social Media Post', description: 'Engaging carousel posts showcasing hotel amenities', color: 'from-blue-100 to-blue-50' },
              { type: 'Video Content', description: 'Professional video tours and promotional reels', color: 'from-yellow-100 to-yellow-50' },
              { type: 'Ad Campaigns', description: 'High-converting ad creatives and copy', color: 'from-purple-100 to-purple-50' },
              { type: 'Food Photography', description: 'Mouth-watering images that drive restaurant bookings', color: 'from-green-100 to-green-50' },
              { type: 'Tourism Content', description: 'Captivating visuals of cultural experiences', color: 'from-pink-100 to-pink-50' },
              { type: 'Brand Stories', description: 'Behind-the-scenes content that builds connection', color: 'from-orange-100 to-orange-50' },
            ].map((content, index) => (
              <div
                key={index}
                className={`bg-gradient-to-br ${content.color} p-8 rounded-xl border-2 border-gray-200 hover:shadow-lg transition-shadow`}
              >
                <div className="bg-white w-16 h-16 rounded-lg flex items-center justify-center mb-4 text-2xl">
                  📸
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{content.type}</h3>
                <p className="text-gray-700">{content.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

     {/* CTA Section */}
<section className="relative bg-gradient-to-br text-white py-24 overflow-hidden getstart">

  {/* Subtle background pattern */}
  <div className="absolute inset-0 opacity-20 bg-[url('/patterns/pattern.svg')] bg-cover"></div>

  <div className="relative max-w-4xl mx-auto px-6 text-center z-10">
    <h2 className="text-4xl md:text-5xl font-extrabold leading-tight mb-6">
      Ready to Create Your Own  
      <span className="text-yellow-400"> Success Story?</span>
    </h2>

    <p className="text-xl text-gray-200 mb-10 max-w-2xl mx-auto">
      Let’s elevate your brand with stunning content, strong strategy, and 
      marketing that delivers real results—just like the businesses in our portfolio.
    </p>

    <button
      onClick={() => onNavigate('contact')}
      className="bg-yellow-500 px-10 py-5 rounded-xl text-lg font-semibold hover:bg-yellow-600 transition-all shadow-xl hover:shadow-2xl inline-flex items-center gap-2 startbtn"
    >
      Start Your Success Story <ArrowRight size={22} />
    </button>
  </div>
</section>

    </div>
  );
}
