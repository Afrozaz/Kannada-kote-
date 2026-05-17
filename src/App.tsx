import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, MapPin, History, Shield, ExternalLink, X, Compass, ChevronDown } from 'lucide-react';
import { fortsData, Fort } from './data/fortsData';

export default function App() {
  const [selectedFort, setSelectedFort] = useState<Fort | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState<string>('All Districts');

  const districts = useMemo(() => {
    const d = Array.from(new Set(fortsData.map(f => f.district)));
    return ['All Districts', ...d.sort()];
  }, []);

  const filteredForts = useMemo(() => {
    return fortsData.filter(fort => {
      const matchesSearch = fort.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           fort.district.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesDistrict = selectedDistrict === 'All Districts' || fort.district === selectedDistrict;
      return matchesSearch && matchesDistrict;
    });
  }, [searchQuery, selectedDistrict]);

  return (
    <div className="min-h-screen selection:bg-heritage-accent/30 bg-heritage-bg text-heritage-ink font-sans antialiased">
      {/* Decorative Background Pattern */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-0" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 30L15 0h30L30 30zM30 30L0 15v30l30-15zM30 30l15 30H15l15-30zM30 30l30-15v30L30 30z' fill='%235A5A40' fill-rule='evenodd'/%3E%3C/svg%3E")` }} />

      {/* Header / Hero */}
      <header className="relative pt-20 pb-12 px-6 text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-heritage-olive/20 text-heritage-olive mb-6 bg-heritage-paper/50 backdrop-blur-sm shadow-sm hover:shadow-md transition-shadow">
            <Compass className="w-4 h-4" />
            <span className="text-xs font-semibold tracking-widest uppercase">Heritage of Karnataka</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-serif text-heritage-ink mb-2 tracking-tight leading-none group">
            Karunada <span className="italic text-heritage-olive lowercase">Kote</span>
          </h1>
          <h2 className="text-2xl md:text-3xl font-serif text-heritage-olive/60 mb-6 tracking-wide font-light">
            ಕರುನಾಡ <span className="italic font-medium">ಕೋಟೆಗಳು</span>
          </h2>
          <p className="max-w-xl mx-auto text-heritage-ink/60 text-lg sm:text-xl font-light">
            Explore the timeless stone sentinels that have guarded the legacy of Karnataka for centuries.
          </p>
        </motion.div>
      </header>

      {/* Filters & Search */}
      <section className="sticky top-0 z-20 py-4 px-6 bg-heritage-bg/80 backdrop-blur-md border-y border-heritage-olive/10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-heritage-ink/40" />
            <input 
              type="text"
              placeholder="Search forts..."
              className="w-full pl-10 pr-4 py-2.5 bg-heritage-paper border border-heritage-olive/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-heritage-olive/40 focus:border-transparent transition-all shadow-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              id="search-input"
            />
          </div>

          <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 no-scrollbar">
            {districts.slice(0, 5).map((district) => (
              <button
                key={district}
                id={`district-${district}`}
                onClick={() => setSelectedDistrict(district)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all border ${
                  selectedDistrict === district 
                    ? 'bg-heritage-olive text-heritage-paper border-heritage-olive shadow-lg scale-105' 
                    : 'bg-heritage-paper text-heritage-ink/70 border-heritage-olive/20 hover:border-heritage-olive/40 hover:bg-heritage-bg'
                }`}
              >
                {district}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Forts Grid */}
      <main className="max-w-7xl mx-auto px-6 py-12 pb-24">
        {filteredForts.length === 0 ? (
          <div className="text-center py-24">
            <Shield className="w-12 h-12 text-heritage-olive/20 mx-auto mb-4" />
            <p className="text-heritage-ink/40 font-serif italic text-xl">No fortresses found...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredForts.map((fort, index) => (
                <motion.div
                  id={`fort-card-${fort.id}`}
                  key={fort.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: index * 0.05, duration: 0.4 }}
                  onClick={() => setSelectedFort(fort)}
                  className="group relative h-[420px] rounded-3xl overflow-hidden bg-heritage-paper cursor-pointer shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgba(90,90,64,0.15)] transition-all flex flex-col border border-heritage-olive/5"
                >
                  <div className="h-2/3 bg-heritage-accent/10 relative overflow-hidden flex items-center justify-center">
                    {fort.imageUrl ? (
                      <>
                        <img 
                          src={fort.imageUrl} 
                          alt={fort.name} 
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      </>
                    ) : (
                      <Shield className="w-12 h-12 text-heritage-accent/40" />
                    )}
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-1 text-xs font-semibold text-heritage-olive mb-1 tracking-wide uppercase">
                        <MapPin className="w-3 h-3" />
                        {fort.district}
                      </div>
                      <h3 className="text-2xl font-serif text-heritage-ink leading-tight">{fort.name}</h3>
                      <p className="line-clamp-2 text-sm text-heritage-ink/50 mt-2 font-light">{fort.history}</p>
                    </div>
                    <div className="pt-4 border-t border-heritage-olive/10 flex items-center justify-between">
                      <span className="text-[10px] font-mono text-heritage-ink/40">{fort.era}</span>
                      <span className="text-xs font-semibold text-heritage-olive group-hover:translate-x-1 transition-transform">Explore →</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </main>

      {/* Modal Selection */}
      <AnimatePresence>
        {selectedFort && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedFort(null)}
              className="absolute inset-0 bg-heritage-ink/60 backdrop-blur-sm"
            />
            <motion.div
              layoutId={`fort-card-${selectedFort.id}`}
              className="relative w-full max-w-4xl bg-heritage-bg rounded-[2rem] overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]"
            >
              <button onClick={() => setSelectedFort(null)} className="absolute top-4 right-4 z-10 p-2 bg-black/5 hover:bg-black/10 rounded-full">
                <X className="w-5 h-5" />
              </button>
              <div className="md:w-2/5 h-48 md:h-auto bg-heritage-accent/20 flex items-center justify-center relative overflow-hidden">
                 {selectedFort.imageUrl ? (
                   <img 
                     src={selectedFort.imageUrl} 
                     alt={selectedFort.name} 
                     className="w-full h-full object-cover" 
                     referrerPolicy="no-referrer"
                   />
                 ) : (
                   <Shield className="w-16 h-16 text-heritage-olive/30" />
                 )}
              </div>
              <div className="flex-1 p-8 md:p-12 overflow-y-auto">
                <div className="flex items-center gap-2 mb-4 text-xs font-bold text-heritage-olive/60 uppercase tracking-widest">
                  <History className="w-4 h-4" />
                  {selectedFort.era}
                </div>
                <h2 className="text-4xl font-serif mb-6">{selectedFort.name}</h2>
                <div className="space-y-6">
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-widest opacity-40 mb-2">History</h4>
                    <p className="text-lg font-serif italic leading-relaxed text-heritage-ink/80">{selectedFort.history}</p>
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-widest opacity-40 mb-2">Architecture</h4>
                    <p className="text-sm leading-relaxed">{selectedFort.architecture}</p>
                  </div>
                  <div className="pt-8 flex gap-4">
                    <a href={selectedFort.googleMapsUrl} target="_blank" className="flex-1 py-4 bg-heritage-olive text-white text-center rounded-xl font-bold flex items-center justify-center gap-2">
                       <MapPin className="w-4 h-4" /> Map View
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

