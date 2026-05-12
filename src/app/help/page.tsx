import React from 'react';
import { FaSearch, FaChevronDown, FaShip, FaUserCircle, FaExclamationTriangle } from 'react-icons/fa';

export default function HelpPage() {
  const faqs = [
    {
      category: "Account & Login",
      icon: <FaUserCircle className="text-[#1a5f7a] text-2xl" />,
      questions: [
        { q: "How do I change my password?", a: "Navigate to your user dashboard by clicking your profile icon in the top right. Select 'Settings' and then 'Security' to update your password." },
        { q: "Why didn't I receive my activation email?", a: "Please check your spam or junk folder. If it's not there, you can request a new activation link from the login page by clicking 'Resend Activation'." }
      ]
    },
    {
      category: "Ship Tracking",
      icon: <FaShip className="text-[#1a5f7a] text-2xl" />,
      questions: [
        { q: "How accurate is the AIS data?", a: "Our AIS data is updated in near real-time, typically within 2-5 minutes of receiving the signal from terrestrial receivers or satellites. However, delays can occur." },
        { q: "Why can't I find a specific ship?", a: "The ship might be out of range of our receivers, turned off its AIS transponder, or might be a smaller vessel not required to broadcast AIS data." }
      ]
    },
    {
      category: "Technical Issues",
      icon: <FaExclamationTriangle className="text-[#1a5f7a] text-2xl" />,
      questions: [
        { q: "The port webcams aren't loading.", a: "Some webcams are hosted by third parties and may experience downtime. Try clearing your browser cache or disabling ad-blockers, which sometimes block video streams." },
        { q: "How do I report a bug?", a: "Please visit the 'Site Feedback & Support' section in our forums to report any technical issues you encounter." }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-[#f0f2f5] py-12 px-4">
      <div className="max-w-4xl mx-auto">
        
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">How can we help you?</h1>
          <div className="relative max-w-2xl mx-auto">
            <input 
              type="text" 
              placeholder="Search the knowledge base..." 
              className="w-full pl-12 pr-4 py-4 rounded-full border-0 shadow-md focus:ring-2 focus:ring-[#1a5f7a] outline-none text-lg"
            />
            <FaSearch className="absolute left-5 top-5 text-gray-400 text-xl" />
          </div>
        </div>

        <div className="space-y-8">
          {faqs.map((section, idx) => (
            <div key={idx} className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="bg-gray-50 p-4 border-b flex items-center gap-3">
                {section.icon}
                <h2 className="text-xl font-bold text-gray-800">{section.category}</h2>
              </div>
              <div className="p-2">
                {section.questions.map((faq, qIdx) => (
                  <div key={qIdx} className="border-b last:border-0 border-gray-100 p-4 hover:bg-gray-50 transition-colors group cursor-pointer">
                    <h3 className="font-semibold text-gray-800 flex justify-between items-center mb-2">
                      {faq.q}
                      <FaChevronDown className="text-gray-400 text-sm group-hover:text-[#1a5f7a] transition-colors" />
                    </h3>
                    <p className="text-gray-600 text-sm pl-2 border-l-2 border-[#e8a735]">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-[#1a5f7a] rounded-lg p-8 text-center text-white shadow-md">
          <h2 className="text-2xl font-bold mb-3">Still need help?</h2>
          <p className="mb-6 text-blue-100">Our support team is available to assist you with any other questions.</p>
          <a href="/contact" className="inline-block bg-white text-[#1a5f7a] font-bold py-3 px-8 rounded-full hover:bg-gray-100 transition shadow-lg">
            Contact Support
          </a>
        </div>

      </div>
    </div>
  );
}
