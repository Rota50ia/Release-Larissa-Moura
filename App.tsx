
import React from 'react';
import { 
  Play, 
  Download, 
  Instagram, 
  Youtube, 
  Mail, 
  Sun,
  Music,
  Mic2,
  Send,
  ArrowRight
} from 'lucide-react';
import { VideoItem, PressItem } from './types';

const VIDEOS: VideoItem[] = [
  { title: "TEMPO REI", duration: "4:01 min", authors: "Gilberto Gil", thumbnail: "https://img.youtube.com/vi/tcyoq0Pd05o/hqdefault.jpg", videoId: "tcyoq0Pd05o" },
  { title: "Toda Menina Baiana", duration: "3:21 min", authors: "Gilberto Gil", thumbnail: "https://img.youtube.com/vi/LFpHPw0Ml6c/hqdefault.jpg", videoId: "LFpHPw0Ml6c" },
  { title: "Andar com Fé", duration: "3:26 min", authors: "Gilberto Gil", thumbnail: "https://img.youtube.com/vi/8DCVBdv3q7Y/hqdefault.jpg", videoId: "8DCVBdv3q7Y" },
  { title: "Refazenda", duration: "5:09 min", authors: "Gilberto Gil", thumbnail: "https://img.youtube.com/vi/wswZfbkmsuk/hqdefault.jpg", videoId: "wswZfbkmsuk" },
  { title: "Esotérico", duration: "5:48 min", authors: "Gilberto Gil", thumbnail: "https://img.youtube.com/vi/fy66C8ZOrlY/hqdefault.jpg", videoId: "fy66C8ZOrlY" },
  { title: "Drão", duration: "3:21 min", authors: "Gilberto Gil", thumbnail: "https://img.youtube.com/vi/s1GYDPaUnNs/hqdefault.jpg", videoId: "s1GYDPaUnNs" },
  { title: "De Dois", duration: "4:12 min", authors: "Larissa Moura", thumbnail: "https://img.youtube.com/vi/GHW9SXCFyLI/hqdefault.jpg", videoId: "GHW9SXCFyLI" },
  { title: "Água Morna", duration: "3:58 min", authors: "Larissa Moura", thumbnail: "https://img.youtube.com/vi/z4xw8deTFRA/hqdefault.jpg", videoId: "z4xw8deTFRA" },
  { title: "Correnteza", duration: "4:05 min", authors: "Larissa Moura", thumbnail: "https://img.youtube.com/vi/7FMoVfujnVQ/hqdefault.jpg", videoId: "7FMoVfujnVQ" },
  { title: "Pega", duration: "4:32 min", authors: "Larissa Moura & João Caetano", thumbnail: "https://img.youtube.com/vi/_5LezvYVf-k/hqdefault.jpg", videoId: "_5LezvYVf-k" },
];

const PRESS_MATERIALS: PressItem[] = [
  { title: "Release Oficial Larissa Moura", imageUrl: "https://images.unsplash.com/photo-1493225255756-d9584f8606e9?auto=format&fit=crop&q=80&w=800", downloadUrl: "#" },
  { title: "Larissa Moura Foto 1", imageUrl: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=800", downloadUrl: "#" },
  { title: "Larissa Moura Foto 2", imageUrl: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=800", downloadUrl: "#" },
  { title: "Larissa Moura Foto 3", imageUrl: "https://images.unsplash.com/photo-1514525253361-bee8718a342b?auto=format&fit=crop&q=80&w=800", downloadUrl: "#" },
];

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0a0a0c] text-white">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-[#0a0a0c]/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-yellow-400 rounded-lg flex items-center justify-center">
               <Mic2 size={18} className="text-black" />
            </div>
            <span className="font-black text-lg tracking-tighter uppercase">
              Larissa <span className="text-yellow-400">Moura</span>
            </span>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1516737488042-749d8bc70214?auto=format&fit=crop&q=80&w=1920" 
            alt="Larissa Moura Performance" 
            className="w-full h-full object-cover opacity-60 scale-105 filter brightness-90 contrast-110"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a0a0c]/40 to-[#0a0a0c]"></div>
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-5xl">
          <div className="inline-flex items-center gap-2 mb-8 px-5 py-2 rounded-full bg-black/40 border border-yellow-400/30 backdrop-blur-md">
             <Music size={14} className="text-yellow-400" />
             <span className="text-xs uppercase font-black tracking-[0.2em] text-yellow-400">Temporada 2026</span>
          </div>
          
          <h1 className="flex flex-col text-[42px] md:text-[100px] font-black mb-10 tracking-tighter leading-[0.85] text-center uppercase">
            <span className="text-white">Larissa</span>
            <span className="text-yellow-400">Moura</span>
          </h1>
          
          <a 
            href="https://www.youtube.com/@larissamoura83" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-4 mx-auto px-10 py-4 border-2 border-yellow-400/80 rounded-full hover:bg-yellow-400 hover:text-black transition-all group relative overflow-hidden w-fit"
          >
            <Play size={20} className="relative z-10 fill-white text-white group-hover:fill-black group-hover:text-black" />
            <span className="relative z-10 font-black uppercase tracking-widest text-sm text-white group-hover:text-black">Assistir Prévia</span>
          </a>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="inline-block px-3 py-1 bg-yellow-400 text-black text-[10px] font-black uppercase tracking-widest rounded">Biografia</div>
          <h2 className="text-5xl font-bold leading-tight uppercase tracking-tighter">Trajetória e Sensibilidade</h2>
          <div className="space-y-4 text-gray-400 leading-relaxed text-lg">
            <p>
              Larissa Moura é uma intérprete de voz marcante, forjada a partir de uma trajetória sólida na música brasileira. Desde muito jovem nos palcos, construiu uma carreira pautada pela sensibilidade, experiência e profunda conexão com a canção.
            </p>
            <p>
              Com timbre grave e presença intensa, transita por repertórios que dialogam com o samba, a MPB e matrizes afro-latinas, transformando cada apresentação em um encontro emocional entre memória, corpo e voz.
            </p>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -inset-6 bg-yellow-400/5 rounded-[40px] blur-3xl"></div>
          <div className="relative aspect-[4/5] md:aspect-[3/4] rounded-3xl overflow-hidden border border-white/10 group shadow-2xl">
             <img 
              src="https://images.unsplash.com/photo-1514525253361-bee8718a342b?auto=format&fit=crop&q=80&w=800" 
              alt="Larissa Moura" 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-90 contrast-110"
            />
          </div>
        </div>
      </section>

      {/* Repertoire Section */}
      <section id="repertoire" className="py-20 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold mb-4 uppercase tracking-tighter">Assista e Sinta</h2>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto">Repertório selecionado que compõe a narrativa do show</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {VIDEOS.map((video, idx) => (
            <div key={idx} className="bg-white/[0.03] rounded-3xl p-6 text-left border border-white/5 hover:border-yellow-400/30 transition-all group">
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-red-600/10 flex items-center justify-center text-red-500">
                    <Youtube size={20} />
                  </div>
                  <div>
                    <span className="block font-bold text-white group-hover:text-yellow-400 transition-colors text-lg uppercase tracking-tight">{video.title}</span>
                    <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">{video.authors}</span>
                  </div>
                </div>
                <span className="bg-yellow-400/10 text-yellow-400 px-2 py-1 rounded-md text-[9px] font-black tracking-widest uppercase">{video.duration}</span>
              </div>
              
              <a 
                href={`https://www.youtube.com/watch?v=${video.videoId}`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="relative block aspect-video rounded-2xl overflow-hidden cursor-pointer"
              >
                <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 transform scale-90 group-hover:scale-100 transition-transform">
                    <Play size={24} fill="white" className="ml-1 text-white" />
                  </div>
                </div>
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 max-w-7xl mx-auto">
        <div className="relative group">
          <div className="absolute -inset-4 bg-yellow-400/20 rounded-[60px] blur-3xl opacity-50 group-hover:opacity-100 transition-opacity duration-700"></div>
          
          <div className="relative bg-gradient-to-br from-yellow-300 to-yellow-500 rounded-[50px] p-8 md:p-14 flex flex-col lg:flex-row items-center gap-12 overflow-hidden shadow-2xl shadow-yellow-900/20">
            <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
            
            <div className="flex-1 z-10 text-center lg:text-left space-y-10">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-black/10 rounded-full text-black text-[10px] font-black uppercase tracking-[0.3em]">
                   Booking 2026
                </div>
                <h2 className="text-6xl md:text-8xl font-black text-black leading-[0.85] tracking-tighter uppercase">
                  VAMOS<br />CONVERSAR?
                </h2>
                <p className="text-black/70 text-lg md:text-xl font-medium max-w-md mx-auto lg:mx-0">
                  Ideal para festivais, eventos culturais e projetos especiais de música brasileira.
                </p>
              </div>
              
              <div className="space-y-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-black/40">Conexões Digitais</p>
                <div className="flex justify-center lg:justify-start gap-4">
                  {[
                    { icon: Instagram, href: "https://www.instagram.com/lamoura" },
                    { icon: Youtube, href: "https://www.youtube.com/@larissamoura83" },
                    { icon: Mail, href: "mailto:larissamoura.larissa@gmail.com" }
                  ].map((social, i) => (
                    <a 
                      key={i}
                      href={social.href} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="w-14 h-14 rounded-2xl bg-black/90 flex items-center justify-center hover:bg-black hover:scale-110 hover:-translate-y-1 transition-all shadow-xl group/icon"
                    >
                      <social.icon size={22} className="text-yellow-400 group-hover/icon:text-white transition-colors" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="w-full lg:w-[460px] z-10">
              <div className="bg-[#0a0a0c] p-8 md:p-12 rounded-[40px] shadow-2xl relative overflow-hidden group/card border border-white/5">
                <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-400/5 rounded-full blur-3xl -mr-16 -mt-16"></div>
                
                <div className="relative space-y-8">
                  <div className="text-center lg:text-left">
                    <span className="text-yellow-400 text-[10px] font-black uppercase tracking-[0.5em] block mb-4">Contato Direto</span>
                    <h3 className="text-3xl font-bold text-white uppercase tracking-tight">Fale Comigo</h3>
                  </div>

                  <div className="space-y-4">
                    <a 
                      href="https://api.whatsapp.com/send/?phone=5562992370403&text=Ol%C3%A1+gostaria+de+saber+informa%C3%A7%C3%B5es+sobre+o+*Show*+*Larissa+Moura*" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center justify-between w-full p-6 bg-yellow-400 text-black font-black rounded-2xl hover:bg-white transition-all transform hover:scale-[1.02] active:scale-95 group/btn"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center">
                          <Send size={18} className="text-yellow-400" />
                        </div>
                        <span className="uppercase tracking-widest text-xs">WhatsApp</span>
                      </div>
                      <ArrowRight size={18} className="opacity-0 group-hover/btn:opacity-100 -translate-x-4 group-hover/btn:translate-x-0 transition-all" />
                    </a>

                    <div className="pt-4 text-center">
                      <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">Atendimento Profissional</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-14 px-6 border-t border-white/5 text-center bg-black">
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="w-8 h-8 bg-yellow-400 rounded-lg flex items-center justify-center">
             <Mic2 size={18} className="text-black" />
          </div>
          <span className="font-black text-2xl tracking-tighter uppercase">
            Larissa <span className="text-yellow-400">Moura</span>
          </span>
        </div>
        <div className="space-y-3 text-gray-500 text-sm font-medium tracking-wide">
          <p>Todos os direitos reservados – 2026</p>
          <a href="mailto:edilsomdil@gmail.com" className="block text-yellow-400/70 hover:text-yellow-400 transition-colors">edilsomdil@gmail.com</a>
          <div className="pt-6 flex items-center justify-center gap-2">
            <span>Desenvolvido por</span>
            <span className="text-white font-bold">EDILSON MORAIS (Rota50IA)</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
