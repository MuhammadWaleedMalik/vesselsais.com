import React from 'react';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#f0f2f5] py-12 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="bg-[#1a5f7a] p-6 text-white text-center">
          <h1 className="text-3xl font-bold mb-2">Privacy Policy</h1>
          <p className="text-blue-100">Last updated: April 29, 2026</p>
        </div>
        
        <div className="p-8 text-gray-700">
          <p className="mb-8 text-lg">
            At Vesselsais, we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy outlines how we collect, use, and safeguard the data you provide to us.
          </p>

          <div className="space-y-8">
            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-3 border-l-4 border-[#1a5f7a] pl-3">Information We Collect</h2>
              <p className="mb-3">We collect information to provide better services to our users. This includes:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Account Information:</strong> When you register, we collect your username, email address, and password.</li>
                <li><strong>Profile Information:</strong> Any additional details you choose to add to your public profile.</li>
                <li><strong>Log Data:</strong> Our servers automatically record information your browser sends when you visit our website, including your IP address, browser type, and page interactions.</li>
                <li><strong>Cookies:</strong> We use cookies to remember your preferences and keep you logged in.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-3 border-l-4 border-[#1a5f7a] pl-3">How We Use Your Information</h2>
              <p className="mb-3">The information we collect is used in the following ways:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>To personalize your experience and deliver content relevant to your interests.</li>
                <li>To improve our website, forums, and ship tracking features based on user behavior.</li>
                <li>To send periodic emails regarding your account, updates, or community news.</li>
                <li>To maintain the security and integrity of our community.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-3 border-l-4 border-[#1a5f7a] pl-3">Data Sharing and Disclosure</h2>
              <p>
                We do not sell, trade, or rent your personal identification information to others. We may share generic aggregated demographic information not linked to any personal identification information regarding visitors and users with our business partners, trusted affiliates, and advertisers. We may release information when its release is appropriate to comply with the law, enforce our site policies, or protect ours or others' rights, property, or safety.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-3 border-l-4 border-[#1a5f7a] pl-3">Third-Party Links</h2>
              <p>
                Occasionally, at our discretion, we may include or offer third-party products or services on our website. These third-party sites have separate and independent privacy policies. We, therefore, have no responsibility or liability for the content and activities of these linked sites.
              </p>
            </section>

            <section className="bg-gray-50 p-4 rounded border">
              <h2 className="text-lg font-bold text-gray-900 mb-2">Contacting Us</h2>
              <p className="text-sm">
                If there are any questions regarding this privacy policy, you may contact us using the information on our <a href="/contact" className="text-[#1a5f7a] hover:underline font-semibold">Contact Us</a> page.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
