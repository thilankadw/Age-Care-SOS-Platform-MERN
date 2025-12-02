import React from "react";

export default function AboutUs() {
  return (
    <div className="min-h-screen bg-gray-100 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-gray-800">About Us</h1>
          <p className="mt-4 text-lg text-gray-600">
            Empowering Adult Care with Emergency Management.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Mission</h2>
            <p className="text-gray-600">
            To bridge rural transportation gaps by connecting individuals without transport to local vehicle owners, fostering a reliable network for daily needs and emergencies, and empowering communities to enhance mobility and unity.
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Vision</h2>
            <p className="text-gray-600">
            Connecting rural communities to opportunities through seamless and sustainable transportation
            </p>
          </div>
        </div>

        <div className="mt-16">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">
            Our Commitment
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">
                24/7 Availability
              </h3>
              <p className="text-gray-600">
                Our platform ensures that assistance is available at any time,
                providing swift responses to critical situations.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">
                Reliable Resources
              </h3>
              <p className="text-gray-600">
                We connect users with verified resources, including medical
                help, food, shelter, and transportation, to address emergencies
                effectively.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">
                Personalized Support
              </h3>
              <p className="text-gray-600">
                Every case is treated with care and attention, ensuring that
                each individual gets the right support tailored to their needs.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">
            Our Core Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Compassion</h3>
              <p className="text-gray-600">
                We care deeply about the well-being of every individual we
                serve, ensuring empathy in every action.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Innovation</h3>
              <p className="text-gray-600">
                Leveraging cutting-edge technology to provide effective and
                reliable care solutions.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Integrity</h3>
              <p className="text-gray-600">
                Upholding honesty and accountability in every service we
                deliver.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 bg-gray-800 text-white py-8 rounded-lg">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl font-bold">
              Ready to Experience Compassionate Care?
            </h2>
            <p className="mt-4 text-lg">
              Join our community or reach out to us today for unparalleled adult
              care solutions.
            </p>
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
