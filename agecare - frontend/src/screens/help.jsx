import React from "react";

export default function Help() {
  return (
    <div className="min-h-screen bg-gray-100 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-800">Help & Support</h1>
          <p className="mt-4 text-lg text-gray-600">
            Find answers to common questions and get support for emergencies.
          </p>
        </div>

        {/* FAQ Section */}
        <div className="mt-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">FAQs</h2>
          <div className="space-y-6">
            <div className="bg-white shadow-lg rounded-lg p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                How do I report an emergency?
              </h3>
              <p className="text-gray-600">
                You can report an emergency by navigating to the "Emergency"
                section on our platform. Fill in the required details and submit
                your request. Our team will respond promptly.
              </p>
            </div>
            <div className="bg-white shadow-lg rounded-lg p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Can I update my submitted emergency request?
              </h3>
              <p className="text-gray-600">
                Yes, you can update your request by going to your profile and
                selecting the relevant emergency request to edit or update the
                details.
              </p>
            </div>
            <div className="bg-white shadow-lg rounded-lg p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Is my information secure?
              </h3>
              <p className="text-gray-600">
                We prioritize your privacy and security. All data is encrypted
                and handled according to strict confidentiality standards.
              </p>
            </div>
          </div>
        </div>

        {/* Quick Links Section */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Quick Links</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <a
              href="/emergency-report"
              className="bg-white shadow-lg rounded-lg p-6 hover:shadow-xl transition"
            >
              <h3 className="text-xl font-semibold text-gray-800">
                Report an Emergency
              </h3>
              <p className="text-gray-600 mt-2">
                Submit a new emergency request for immediate support.
              </p>
            </a>
            <a
              href="/contact"
              className="bg-white shadow-lg rounded-lg p-6 hover:shadow-xl transition"
            >
              <h3 className="text-xl font-semibold text-gray-800">
                Contact Support
              </h3>
              <p className="text-gray-600 mt-2">
                Get in touch with our support team for assistance.
              </p>
            </a>
            <a
              href="/resources"
              className="bg-white shadow-lg rounded-lg p-6 hover:shadow-xl transition"
            >
              <h3 className="text-xl font-semibold text-gray-800">
                Emergency Resources
              </h3>
              <p className="text-gray-600 mt-2">
                Access helpful guides and tools for managing emergencies.
              </p>
            </a>
          </div>
        </div>

        {/* Contact Information Section */}
        <div className="mt-16 bg-gray-800 text-white py-12 rounded-lg">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold">Need Immediate Assistance?</h2>
            <p className="mt-4 text-lg">
              Call our 24/7 emergency helpline or email us for urgent support.
            </p>
            <div className="mt-6">
              <p className="text-lg">
                📞 <span className="font-medium">Emergency Helpline:</span> 1-800-CARE-123
              </p>
              <p className="text-lg mt-2">
                ✉️ <span className="font-medium">Email:</span>{" "}
                support@caremanager.com
              </p>
            </div>
            <div className="mt-6">
              <a
                href="/contact"
                className="bg-red-500 hover:bg-red-600 text-white py-2 px-6 rounded-lg text-lg shadow-md"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
