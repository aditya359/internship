import React from 'react';
import heroLocal from '../images/1.png';
import Navigation from './Navigation';
import Dashboard from './Dashboard';
import About from './About';
import Profile from './Profile';
import Contact from './Contact';

interface HomeProps {
  user: { name: string; email: string };
  onLogout: () => void;
}

const Home: React.FC<HomeProps> = ({ user, onLogout }) => {
  const [page, setPage] = React.useState<'home' | 'dashboard' | 'about' | 'contact' | 'profile'>('home');
  const [heroImages, setHeroImages] = React.useState<string[]>([
    heroLocal,
    'https://images.unsplash.com/photo-1511485977113-f34c92461ad9?auto=format&fit=crop&w=1170&q=80',
    'https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=1170&q=80',
  ]);
  const [heroIndex, setHeroIndex] = React.useState(0);
  React.useEffect(() => {
    const id = setInterval(() => {
      setHeroIndex((i) => (i + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(id);
  }, [heroImages.length]);

  const renderContent = () => {
    switch (page) {
      case 'home':
        return (
          <section className="w-full">
            <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl shadow-lg">
              <div className="px-6 py-16 sm:px-12 lg:px-16 flex flex-col lg:flex-row items-center gap-10">
                <div className="text-white max-w-2xl">
                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
                    SimplerTechnologies – Smarter ERP for Modern Businesses
                  </h1>
                  <p className="mt-4 text-blue-100 text-lg">
                    Real-time tracking, AI-driven analytics, and seamless automation to scale your brand while boosting operational efficiency and customer experience.
                  </p>
                  <div className="mt-8 flex flex-col sm:flex-row gap-3">
                    <button onClick={() => setPage('dashboard')} className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-white text-blue-700 font-semibold hover:bg-blue-50">
                      Get Started
                    </button>
                    <button onClick={() => setPage('contact')} className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-blue-500/20 text-white border border-white/30 hover:bg-white/10">
                      Request Demo
                    </button>
                  </div>
                </div>
                <div className="flex-1 w-full">
                  <div className="bg-white/10 backdrop-blur rounded-xl border border-white/20 p-6">
                    <div className="relative w-full h-40 sm:h-56 lg:h-64">
                      {heroImages.map((src, idx) => (
                        <img
                          key={src}
                          src={src}
                          alt={`SimplerTechnologies ERP preview ${idx + 1}`}
                          className={`absolute inset-0 w-full h-full object-cover rounded-md border border-white/30 shadow-sm transition-opacity duration-700 ${
                            idx === heroIndex ? 'opacity-100' : 'opacity-0'
                          }`}
                          onError={() =>
                            setHeroImages((arr) => {
                              const next = [...arr];
                              next[idx] = heroLocal;
                              return next;
                            })
                          }
                          loading="lazy"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {["Real-time Tracking","AI Analytics","Automation","Compliance"].map((label) => (
                <div key={label} className="bg-white rounded-xl border shadow-sm p-5">
                  <h3 className="font-semibold text-gray-900">{label}</h3>
                  <p className="mt-2 text-sm text-gray-600">Experience faster decisions with accurate data and streamlined workflows.</p>
                </div>
              ))}
            </div>
          </section>
        );
      case 'dashboard':
        return <Dashboard />;
      case 'about':
        return <About />;
      case 'contact':
        return <Contact />;
      case 'profile':
        return <Profile name={user.name} email={user.email} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Navigation current={page} onNavigate={setPage} onLogout={onLogout} />
      <div className="flex items-start justify-center p-4 sm:p-6">
        {renderContent()}
      </div>
    </div>
  );
};

export default Home;
