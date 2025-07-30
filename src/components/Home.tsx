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
    const targetDate = new Date('2025-08-15T15:00:00').getTime();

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
    { icon: Trophy, title: 'KCA D Division League Champions', year: '2024' },
    { icon: Award, title: 'KCC Whiteball Tournament-Runners up', year: '2023' },
    { icon: Trophy, title: 'Nanma Cup Champions', year: '2023' }
    
  ];

  // Indian cricket team player images
  const teamMembers = [
    { name: 'FALCONS FAMILY', role: '', image: 'https://github.com/user-attachments/assets/5252f32d-263e-44c4-8e33-8538588857b0' },
    { name: 'Falcons Award- Season 2', role: 'Best Batter - SREERAJ CD', image: 'https://github.com/user-attachments/assets/8f4d9034-df77-4138-b02a-447289e42776' },
    { name: 'Falcons Award- Season 2', role: 'Best Bowler - MANESHA', image: 'https://github.com/user-attachments/assets/b4377dc3-ca0d-4ffb-9a42-f10ed79c98e2' },
    { name: 'Falcons Award- Season 2', role: 'MVP - MANESHA', image: 'https://github.com/user-attachments/assets/b4377dc3-ca0d-4ffb-9a42-f10ed79c98e2' },
    { name: 'Falcons Award- Season 2', role: '', image: 'https://github.com/user-attachments/assets/7f5c2ebf-f099-41aa-81a7-06eab4271ad7' },
    { name: 'Our Captain', role: '', image: 'https://github.com/user-attachments/assets/a4654f76-aca9-40b1-b05f-1eec9cf60621' }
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
              FALCONS CRICKET CLUB
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-6">
              Kanjirappally, Kottayam, Established 2022 <br></br>

                      Reg no. KTM/TC/183/2023
              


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
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            {Object.entries(timeLeft).map(([unit, value]) => (
             <div key={unit} className="bg-[#f4a261]/10 rounded-lg p-3">
              <div className="text-2xl font-bold text-[#f4a261]">{value}</div>
               <div className="text-sm text-gray-300 capitalize leading-snug break-words">
               {unit === 'days' ? 'ദിവസം' : 
               unit === 'hours' ? 'മണിക്കൂർ' : 
             unit === 'minutes' ? 'മിനിറ്റ്' : 
         'സെക്കൻഡ്'}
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
              To nurture Kerala's cricket talent through professional coaching and top-class facilities.
              We promote sportsmanship and discipline while actively competing in tournaments across the state.
              Our goal is to inspire and engage the next generation by promoting cricket among youngsters and creating a strong foundation for their growth in the sport.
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