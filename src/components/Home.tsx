import React, { useState, useEffect } from 'react';
import { Trophy, Users, Award, Clock, MapPin } from 'lucide-react';
import falconsLogo from '/images/falcons-logo.png'; // Update path as needed

const Home: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    // Setting next match to a typical Kerala cricket tournament date
    const targetDate = new Date('2025-01-15T15:00:00').getTime();

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Updated with Indian cricket achievements
  const achievements = [
    { icon: Trophy, title: 'Kerala Club Champions', year: '2023' },
    { icon: Award, title: 'Best Batsman Award', year: '2023' },
    { icon: Users, title: '50+ Local Players', year: '2024' }
  ];

  // Indian cricket team player images
  const teamMembers = [
    { name: 'Rahul Menon', role: 'Batsman', image: 'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80' },
    { name: 'Vijay Kumar', role: 'Bowler', image: 'https://github.com/user-attachments/assets/66cef1ac-e203-4b4f-accb-c86381f25c71' },
    { name: 'Suresh Nair', role: 'All-Rounder', image: 'https://images.unsplash.com/photo-1541532713592-79a0317b6b77?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80' },
    { name: 'Arjun Pillai', role: 'Wicket Keeper', image: 'https://images.unsplash.com/photo-1542190891-2093d38760f2?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80' },
    { name: 'Deepak Nambiar', role: 'Spin Bowler', image: 'https://images.unsplash.com/photo-1542103749-8ef59b94f47e?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80' },
    { name: 'Sanjay Krishnan', role: 'Captain', image: 'https://images.unsplash.com/photo-1542178243-bc20204b769f?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section with Kerala cricket ground */}
      <div className="relative h-screen flex items-center justify-center">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80)',
          }}
        >
          <div className="absolute inset-0 bg-[#0d1b2a]/70"></div>
        </div>
        
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <div className="mb-8">
           <img 
              src={falconsLogo} 
              alt="Falcons Cricket Club Logo"
              className="h-20 w-20 mx-auto mb-4 animate-pulse object-contain"
            />
            <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-white to-[#f4a261] bg-clip-text text-transparent">
              Falcons Cricket Club
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-6">
              Kanjirappally, Thrissur • Established 2010
            </p>
            <div className="flex items-center justify-center text-[#f4a261]">
              <MapPin className="h-5 w-5 mr-2" />
              <span>Kerala's Premier Cricket Club</span>
            </div>
          </div>

          {/* Next Match Countdown */}
          <div className="bg-[#0d1b2a]/80 rounded-2xl p-6 backdrop-blur-md border border-[#f4a261]/20">
            <div className="flex items-center justify-center mb-4">
              <Clock className="h-6 w-6 text-[#f4a261] mr-2" />
              <h3 className="text-lg font-semibold">Next Match: vs Thrissur Tigers</h3>
            </div>
            <div className="grid grid-cols-4 gap-2 md:gap-4 text-center">
              {Object.entries(timeLeft).map(([unit, value]) => (
                <div key={unit} className="bg-[#f4a261]/10 rounded-lg p-2 md:p-3">
                  <div className="text-xl md:text-2xl font-bold text-[#f4a261]">{value}</div>
                  {/* Malayalam text only shows on desktop */}
                  <div className="hidden md:block text-sm text-gray-300 capitalize">
                  {unit === 'days' ? 'ദിവസം' : 
                  unit === 'hours' ? 'മണിക്കൂർ' : 
                  unit === 'minutes' ? 'മിനിറ്റ്' : 
                'സെക്കൻഡ്'}
                </div>
              {/* Show simple unit initials on mobile */}
          <div className="md:hidden text-xs text-gray-300 uppercase">
        {unit.charAt(0)}
      </div>
    </div>
  ))}
</div>
          </div>
        </div>
      </div>

      {/* Mission & Achievements */}
      <div className="py-20 bg-gradient-to-b from-[#0d1b2a] to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">Our Mission</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              To nurture Kerala's cricket talent through professional coaching and facilities. 
              We promote sportsmanship and discipline while competing in local tournaments 
              across Thrissur district. Our goal is to produce players for Kerala state teams.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              return (
                <div 
                  key={index}
                  className="bg-[#1a2332] rounded-2xl p-8 text-center transform hover:scale-105 transition-all duration-300 border border-[#f4a261]/20 hover:border-[#f4a261]/50"
                >
                  <Icon className="h-12 w-12 text-[#f4a261] mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-white mb-2">{achievement.title}</h3>
                  <p className="text-[#f4a261] font-medium">{achievement.year}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Team Gallery */}
      <div className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">Our Team</h2>
            <p className="text-xl text-gray-300">Meet our talented players from Kanjirappally</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teamMembers.map((member, index) => (
              <div 
                key={index}
                className="relative overflow-hidden rounded-2xl group cursor-pointer"
              >
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-full h-80 object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d1b2a]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div className="text-white">
                    <h4 className="text-lg font-semibold">{member.name}</h4>
                    <p className="text-[#f4a261]">{member.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;