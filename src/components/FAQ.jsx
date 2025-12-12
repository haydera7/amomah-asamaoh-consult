import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0); // removed TypeScript types

  const faqs = [
    {
      question: 'What services do you offer?',
      answer:
        'We offer comprehensive social media management, content creation, digital advertising, brand development, training & consulting, and influencer partnerships specifically tailored for hotels, restaurants, and tourism businesses.',
    },
    {
      question: 'How much do your services cost?',
      answer:
        'Our pricing is customized based on your specific needs, business size, and goals. We offer flexible packages ranging from basic social media management to comprehensive digital marketing solutions. Contact us for a personalized quote.',
    },
    {
      question: 'How long does it take to see results?',
      answer:
        'While some improvements like engagement and reach can be seen within the first month, significant growth in followers and bookings typically occurs within 3-6 months. We focus on sustainable, long-term growth rather than quick fixes.',
    },
    {
      question: 'Do you work with businesses outside of Kumasi?',
      answer:
        "Yes! While we're based in Kumasi, we work with hospitality and tourism businesses across Ghana and internationally. Most of our work can be done remotely, with occasional site visits for content creation.",
    },
    {
      question: 'What platforms do you manage?',
      answer:
        'We manage all major social media platforms including Facebook, Instagram, Twitter, LinkedIn, TikTok, and YouTube. We’ll recommend the best platforms based on your target audience and business goals.',
    },
    {
      question: 'Will I have control over what gets posted?',
      answer:
        'Absolutely! We provide you with content calendars for approval before posting. You’ll have full visibility and approval rights over all content. We work collaboratively to ensure everything aligns with your brand.',
    },
    {
      question: 'Do you provide analytics and reports?',
      answer:
        'Yes, we provide comprehensive monthly reports that include performance metrics, insights, and recommendations. You’ll always know how your social media is performing and the ROI of your investment.',
    },
    {
      question: 'What makes you different from other agencies?',
      answer:
        'We specialize exclusively in hospitality and tourism, giving us deep industry knowledge. We combine creative excellence with data-driven strategies, and we’re committed to delivering measurable results that impact your bottom line.',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-16">
          <div className="inline-block bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            FAQ
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600">
            Everything you need to know about working with us
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border-2 border-gray-200 rounded-xl overflow-hidden hover:border-yellow-600 transition-colors"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left bg-white hover:bg-gray-50 transition-colors"
              >
                <span className="font-semibold text-gray-900 pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-yellow-600 flex-shrink-0 transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openIndex === index && (
                <div className="px-6 py-5 bg-gray-50 border-t-2 border-gray-200">
                  <p className="text-gray-700 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">Still have questions?</p>
          <p className="text-lg font-medium text-gray-900">
            Contact us at{' '}
            <a
              href="mailto:info@amomah-asamoah.com"
              className="text-yellow-600 hover:text-yellow-700"
            >
              info@amomah-asamoah.com
            </a>
          </p>
        </div>

      </div>
    </section>
  );
}


