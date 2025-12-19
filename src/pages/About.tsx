import { FaUsers, FaLightbulb, FaRocket, FaAward } from 'react-icons/fa';

const About = () => {
  const values = [
    {
      icon: <FaLightbulb size={40} />,
      title: 'Innovation',
      description: 'We constantly explore new technologies and methodologies to stay ahead.',
    },
    {
      icon: <FaUsers size={40} />,
      title: 'Collaboration',
      description: 'We work closely with our clients to ensure their vision becomes reality.',
    },
    {
      icon: <FaRocket size={40} />,
      title: 'Excellence',
      description: 'We strive for perfection in every project we undertake.',
    },
    {
      icon: <FaAward size={40} />,
      title: 'Integrity',
      description: 'We maintain transparency and honesty in all our business relationships.',
    },
  ];

  const team = [
    {
      name: 'Sarah Johnson',
      role: 'CEO & Founder',
      description: '15+ years of experience in tech leadership',
    },
    {
      name: 'Michael Chen',
      role: 'CTO',
      description: 'Expert in cloud architecture and scalable systems',
    },
    {
      name: 'Emily Davis',
      role: 'Lead Designer',
      description: 'Award-winning UI/UX designer with creative vision',
    },
    {
      name: 'James Wilson',
      role: 'Head of Development',
      description: 'Full-stack developer with 12+ years experience',
    },
  ];

  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About TechFlow</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              We are a team of passionate innovators committed to delivering exceptional
              technology solutions that drive business success.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                Our Story
              </h2>
              <p className="text-gray-600 mb-4">
                Founded in 2010, TechFlow began with a simple mission: to help businesses
                harness the power of technology to achieve their goals. What started as a
                small team of developers has grown into a full-service technology partner
                for companies worldwide.
              </p>
              <p className="text-gray-600 mb-4">
                Over the years, we've worked with startups, mid-sized companies, and
                Fortune 500 enterprises, delivering solutions that drive real results.
                Our commitment to innovation and excellence has made us a trusted name
                in the industry.
              </p>
              <p className="text-gray-600">
                Today, we continue to push boundaries, embrace new technologies, and
                help our clients stay ahead in an ever-evolving digital landscape.
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg p-8 text-white">
              <div className="space-y-6">
                <div>
                  <div className="text-4xl font-bold mb-2">2010</div>
                  <p className="text-blue-100">Company Founded</p>
                </div>
                <div>
                  <div className="text-4xl font-bold mb-2">500+</div>
                  <p className="text-blue-100">Projects Delivered</p>
                </div>
                <div>
                  <div className="text-4xl font-bold mb-2">50+</div>
                  <p className="text-blue-100">Expert Team Members</p>
                </div>
                <div>
                  <div className="text-4xl font-bold mb-2">25+</div>
                  <p className="text-blue-100">Countries Served</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow"
              >
                <div className="text-blue-600 mb-4">{value.icon}</div>
                <h3 className="text-xl font-semibold mb-3 text-gray-800">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Meet Our Leadership
            </h2>
            <p className="text-xl text-gray-600">
              Experienced professionals driving innovation
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="text-center">
                <div className="w-32 h-32 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <FaUsers size={50} className="text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-1">
                  {member.name}
                </h3>
                <p className="text-blue-600 font-medium mb-2">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Join Us on Our Journey
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            We're always looking for talented individuals to join our team and
            help us shape the future of technology.
          </p>
          <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
            View Open Positions
          </button>
        </div>
      </section>
    </div>
  );
};

export default About;
