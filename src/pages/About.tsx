import React from 'react';
import { Heart, Target, Users, Award, CheckCircle } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: Heart,
      title: 'Compassion',
      description: 'We believe in the power of human kindness and the willingness to help those in need.'
    },
    {
      icon: Target,
      title: 'Efficiency',
      description: 'Quick and streamlined processes to connect donors with recipients as fast as possible.'
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Building a strong network of donors and creating a culture of giving back.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Maintaining the highest standards in blood donation management and safety.'
    }
  ];

  const features = [
    'Simple and quick donor registration process',
    'Real-time blood request matching system',
    'Secure data handling and privacy protection',
    'Emergency blood request notifications',
    'Blood group compatibility verification',
    'Location-based donor searching',
    'Admin dashboard for efficient management',
    '24/7 platform availability'
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-red-50 to-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="bg-red-600 p-4 rounded-full w-16 h-16 mx-auto mb-6 flex items-center justify-center">
              <Heart className="h-8 w-8 text-white fill-current" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              About BloodConnect
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We're on a mission to save lives by making blood donation more accessible, 
              efficient, and connected than ever before.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                BloodConnect was created to bridge the gap between blood donors and those in urgent need. 
                Every day, hospitals and patients face critical shortages of blood supplies, while potential 
                donors remain unaware of these needs.
              </p>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Our platform uses technology to create instant connections, ensuring that life-saving blood 
                donations reach those who need them most, when they need them most.
              </p>
              <div className="bg-red-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-red-900 mb-2">Our Impact Goal</h3>
                <p className="text-red-800">
                  To save 10,000 lives annually by facilitating efficient blood donations 
                  and building the largest community of voluntary blood donors.
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-red-100 to-blue-100 p-8 rounded-xl">
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-red-600 p-2 rounded-lg">
                    <CheckCircle className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Instant Matching</h4>
                    <p className="text-gray-600 text-sm">Connect compatible donors with recipients in real-time</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-600 p-2 rounded-lg">
                    <CheckCircle className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Safe & Secure</h4>
                    <p className="text-gray-600 text-sm">Protect donor and recipient privacy with secure systems</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-green-600 p-2 rounded-lg">
                    <CheckCircle className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">24/7 Availability</h4>
                    <p className="text-gray-600 text-sm">Emergency requests can be submitted anytime, anywhere</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg text-center hover:shadow-xl transition-shadow">
                <div className="bg-gradient-to-br from-red-100 to-blue-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <value.icon className="h-8 w-8 text-red-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Platform Features</h2>
              <p className="text-lg text-gray-600 mb-8">
                BloodConnect offers a comprehensive set of tools designed to make blood donation 
                and requesting as simple and effective as possible.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-blue-50 to-red-50 p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Why Blood Donation Matters</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="bg-red-100 p-2 rounded-full">
                    <Heart className="h-4 w-4 text-red-600" />
                  </div>
                  <span className="text-gray-700">One donation can save up to 3 lives</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="bg-red-100 p-2 rounded-full">
                    <Heart className="h-4 w-4 text-red-600" />
                  </div>
                  <span className="text-gray-700">Blood cannot be manufactured or stored long-term</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="bg-red-100 p-2 rounded-full">
                    <Heart className="h-4 w-4 text-red-600" />
                  </div>
                  <span className="text-gray-700">Every 2 seconds, someone needs blood</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="bg-red-100 p-2 rounded-full">
                    <Heart className="h-4 w-4 text-red-600" />
                  </div>
                  <span className="text-gray-700">Only 3% of eligible people donate annually</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-red-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Join Our Life-Saving Community
          </h2>
          <p className="text-xl text-red-100 mb-8 max-w-2xl mx-auto">
            Every donor registered brings us one step closer to ensuring no one dies from lack of blood.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-red-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors">
              Register as Donor
            </button>
            <button className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-red-600 transition-colors">
              Learn More
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}