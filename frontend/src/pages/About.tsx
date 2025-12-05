import { Users, Target, Shield, Heart } from 'lucide-react';

export default function About() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">About PakTech Interview</h1>
        <p className="text-lg text-gray-600">
          Helping software engineers prepare for interviews at top Pakistani tech companies
        </p>
      </div>

      <div className="bg-white rounded-xl p-8 border border-gray-200 mb-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">Our Mission</h2>
        <p className="text-gray-600 leading-relaxed">
          PakTech Interview is dedicated to democratizing access to interview preparation resources
          for the Pakistani tech community. We believe that everyone deserves the opportunity to
          prepare effectively for their dream job, regardless of their background or network.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mb-4">
            <Target className="w-6 h-6 text-indigo-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Real Questions</h3>
          <p className="text-gray-600">
            All questions are sourced from actual interviews at leading Pakistani tech companies,
            giving you authentic preparation material.
          </p>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
            <Users className="w-6 h-6 text-green-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Community Driven</h3>
          <p className="text-gray-600">
            Our platform grows through contributions from the community. Share your interview
            experiences to help others succeed.
          </p>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
            <Shield className="w-6 h-6 text-purple-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Free Access</h3>
          <p className="text-gray-600">
            All interview questions are freely accessible. We believe in removing barriers to
            career advancement.
          </p>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mb-4">
            <Heart className="w-6 h-6 text-red-500" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Made with Love</h3>
          <p className="text-gray-600">
            Built by developers, for developers. We understand the challenges of technical
            interviews and want to make them easier.
          </p>
        </div>
      </div>

      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl p-8 text-white text-center">
        <h2 className="text-2xl font-semibold mb-4">Join Our Community</h2>
        <p className="mb-6 opacity-90">
          Help us grow by contributing your interview experiences. Together, we can help more
          developers land their dream jobs at top Pakistani tech companies.
        </p>
        <a
          href="/contribute"
          className="inline-block px-6 py-3 bg-white text-indigo-600 rounded-lg font-medium hover:bg-gray-100 transition-colors"
        >
          Contribute a Question
        </a>
      </div>
    </div>
  );
}
