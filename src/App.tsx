import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Dumbbell, 
  User, 
  MapPin, 
  MessageCircle, 
  Instagram, 
  ChevronLeft, 
  ChevronRight, 
  Star, 
  Clock, 
  Award, 
  Smile, 
  CheckCircle2, 
  Phone, 
  X, 
  Map, 
  TrendingUp, 
  Heart,
  ExternalLink,
  Zap
} from 'lucide-react';

// Main WhatsApp configuration
const WHATSAPP_NUMBER = "5585985529427"; // +55 85 98552-9427
const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

interface Testimonial {
  id: number;
  name: string;
  age: string;
  text: string;
  achievement: string;
  photo: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Amanda Sousa",
    age: "28 anos",
    achievement: "Eliminou 8kg em 3 meses",
    text: "O treino funcional em grupo mudou completamente minha rotina! A energia da Mary é contagiante e as aulas são dinâmicas. Recuperei minha disposição e autoestima.",
    photo: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=150&h=150"
  },
  {
    id: 2,
    name: "Juliana Costa",
    age: "34 anos",
    achievement: "Fim das dores na coluna & postura",
    text: "Com o acompanhamento de personal individual, consegui fortalecer meu core e nunca mais senti dores nas costas do home-office. Atendimento super atencioso e técnico!",
    photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150"
  },
  {
    id: 3,
    name: "Larissa Ramos",
    age: "25 anos",
    achievement: "Definição muscular & Condicionamento",
    text: "Treinar com o #TeamMary na Beira Mar é o ponto alto do meu dia. A vibe do grupo é maravilhosa, as amizades e o incentivo mútuo nos fazem ir além dos limites!",
    photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150"
  }
];

interface LocationDetail {
  name: string;
  description: string;
  days: string;
  hours: string;
  mapsUrl: string;
}

const LOCATIONS: LocationDetail[] = [
  {
    name: "Aterro da Beira Mar",
    description: "Treinos coletivos ao ar livre com a brisa do mar e pôr do sol incrível de Fortaleza.",
    days: "Segunda, Quarta e Sexta",
    hours: "06:00 - 07:00 | 18:30 - 19:30",
    mapsUrl: "https://maps.google.com/?q=Aterro+da+Beira+Mar+Fortaleza"
  },
  {
    name: "Parque do Cocó",
    description: "Treinos focados em conexão com a natureza e sombra agradável sob as árvores.",
    days: "Terça e Quinta",
    hours: "06:30 - 07:30 | 18:00 - 19:00",
    mapsUrl: "https://maps.google.com/?q=Parque+do+Coco+Fortaleza"
  },
  {
    name: "Estúdio / Domicílio",
    description: "Atendimento premium individual para personal trainer personalizado nos melhores condomínios de Fortaleza.",
    days: "Segunda a Sábado",
    hours: "Horários agendados individualmente",
    mapsUrl: `https://wa.me/${WHATSAPP_NUMBER}?text=Ola%20Mary!%20Gostaria%20de%20consultar%20disponibilidade%20de%20horarios%20para%20personal%20em%20domicilio.`
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'links' | 'about' | 'stats'>('links');
  const [selectedGoal, setSelectedGoal] = useState<string>("Emagrecimento & Queima Calórica");
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [isLocationOpen, setIsLocationOpen] = useState(false);
  const [isStoriesOpen, setIsStoriesOpen] = useState(false);
  const [storyProgress, setStoryProgress] = useState(0);
  const [activeStoryIndex, setActiveStoryIndex] = useState(0);

  // Auto-play testimonial carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  // Instagram Stories Mock Logic
  const stories = [
    {
      title: "Quem é a Mary?",
      text: "Profissional de Educação Física apaixonada por transformar vidas através do movimento. Há mais de 5 anos liderando o treino funcional em Fortaleza!",
      tag: "Minha Missão",
      image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=600&h=1000"
    },
    {
      title: "#TeamMary em Ação",
      text: "Mais do que um treino, somos uma comunidade! Apoio mútuo, saúde, superação e muita energia positiva na Beira Mar e no Cocó.",
      tag: "Nossa Comunidade",
      image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=600&h=1000"
    },
    {
      title: "Resultados Reais",
      text: "Dezenas de alunas que conquistaram mais saúde, perderam peso de forma saudável e ganharam definição. Seu corpo e sua mente transformados!",
      tag: "Resultados",
      image: "/mary.png"
    }
  ];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isStoriesOpen) {
      interval = setInterval(() => {
        setStoryProgress((prev) => {
          if (prev >= 100) {
            if (activeStoryIndex < stories.length - 1) {
              setActiveStoryIndex((idx) => idx + 1);
              return 0;
            } else {
              setIsStoriesOpen(false);
              setActiveStoryIndex(0);
              return 0;
            }
          }
          return prev + 2;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isStoriesOpen, activeStoryIndex]);

  const openStories = () => {
    setIsStoriesOpen(true);
    setStoryProgress(0);
    setActiveStoryIndex(0);
  };

  const nextStory = () => {
    if (activeStoryIndex < stories.length - 1) {
      setActiveStoryIndex((idx) => idx + 1);
      setStoryProgress(0);
    } else {
      setIsStoriesOpen(false);
    }
  };

  const prevStory = () => {
    if (activeStoryIndex > 0) {
      setActiveStoryIndex((idx) => idx - 1);
      setStoryProgress(0);
    }
  };

  // Prepares the custom WhatsApp message url based on client selection
  const getCustomMessageUrl = () => {
    const text = `Olá Mary! Acessei seu link da Bio. Meu principal objetivo é "${selectedGoal}". Quero agendar uma aula experimental no #TeamMary!`;
    return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(text)}`;
  };

  const handleNextTestimonial = () => {
    setTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrevTestimonial = () => {
    setTestimonialIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <div id="bio_app_root" className="min-h-screen w-full bg-black text-white flex flex-col md:flex-row justify-center items-center p-0 md:p-6 lg:p-12 font-sans relative overflow-hidden">
      
      {/* Background ambient glowing elements */}
      <div id="bg_glow_magenta" className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-brand-pink opacity-15 blur-[120px] pointer-events-none"></div>
      <div id="bg_glow_purple" className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-brand-purple opacity-20 blur-[150px] pointer-events-none"></div>
      <div id="bg_glow_accent" className="absolute top-[40%] right-[20%] w-[30%] h-[30%] rounded-full bg-brand-peach opacity-5 blur-[100px] pointer-events-none"></div>

      {/* DESKTOP BRAND PRESENTATION & VALUE PROPOSITION (Visible only on medium/large screens) */}
      <div id="desktop_presentation_container" className="hidden md:flex flex-col max-w-lg lg:max-w-xl mr-8 lg:mr-16 text-left z-10 px-4">
        <div id="desktop_badge" className="inline-flex items-center gap-2 bg-brand-pink/10 border border-brand-pink/30 px-3 py-1.5 rounded-full text-xs font-semibold text-brand-pink mb-4 w-fit tracking-wider uppercase">
          <Zap className="w-3.5 h-3.5 animate-bounce" /> Portal de Atendimento Oficial
        </div>
        <h1 id="desktop_title" className="mb-4">
          <img
            src="/logo.png"
            alt="Mary Menezes Personal Trainer"
            className="w-full max-w-md"
          />
        </h1>
        <p id="desktop_description" className="text-neutral-400 text-base lg:text-lg mb-8 leading-relaxed">
          Otimizado para transformar corpos e mentes. Este é o portal interativo de bio link para as alunas do <strong className="text-white">#TeamMary</strong> em Fortaleza. Treino funcional focado, personalizado e com resultados reais.
        </p>

        {/* Benefits Cards */}
        <div id="desktop_benefits_grid" className="grid grid-cols-2 gap-4 mb-8">
          <div id="benefit_card_1" className="bg-[#0A0A0A] border border-neutral-800 p-4 rounded-2xl flex flex-col gap-2 hover:border-brand-pink/30 transition-all">
            <div className="p-2 bg-brand-pink/10 text-brand-pink rounded-xl w-fit">
              <Dumbbell className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-white">Treino Funcional</h3>
            <p className="text-xs text-neutral-400">Metodologia exclusiva de alto gasto calórico e definição.</p>
          </div>
          <div id="benefit_card_2" className="bg-[#0A0A0A] border border-neutral-800 p-4 rounded-2xl flex flex-col gap-2 hover:border-brand-purple/30 transition-all">
            <div className="p-2 bg-brand-purple/10 text-brand-purple rounded-xl w-fit">
              <User className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-white">100% Personalizado</h3>
            <p className="text-xs text-neutral-400">Adaptação total aos seus objetivos, limitações e horários.</p>
          </div>
        </div>

        {/* Dynamic Tips section */}
        <div id="desktop_tip_banner" className="bg-brand-pink/5 border border-brand-pink/20 p-4 rounded-2xl flex items-start gap-3">
          <span className="text-2xl mt-0.5">💡</span>
          <div>
            <h4 className="font-semibold text-xs text-brand-pink uppercase tracking-wider">Dica da Mary para hoje:</h4>
            <p className="text-xs text-neutral-400 mt-1 leading-normal">
              "A consistência supera a intensidade. Não espere a motivação aparecer para treinar, crie o hábito e colha os resultados!"
            </p>
          </div>
        </div>
      </div>

      {/* CORE MOBILE VIEW / INTERACTIVE PHONE WRAPPER */}
      <div 
        id="phone_mockup_container" 
        className="w-full md:max-w-[410px] bg-[#0A0A0A] md:rounded-[40px] md:border-8 md:border-neutral-900 shadow-2xl relative overflow-hidden flex flex-col shrink-0 z-10 border-b border-neutral-900"
        style={{ minHeight: '100vh', maxHeight: '100vh', height: '100%' }}
      >
        
        {/* Dynamic header/top bar inside the phone frame */}
        <div id="phone_camera_notch" className="hidden md:block absolute top-0 left-1/2 transform -translate-x-1/2 w-40 h-6 bg-neutral-900 rounded-b-2xl z-40"></div>

        {/* Scrollable phone content area */}
        <div id="phone_scrollable_area" className="flex-1 overflow-y-auto no-scrollbar pt-6 pb-24 px-4 flex flex-col gap-6 relative">
          
          {/* PROFILE / HERO HEADER */}
          <div id="profile_header_section" className="flex flex-col items-center text-center mt-4">

            {/* Brand logo */}
            <img
              id="profile_logo"
              src="/logo.png"
              alt="Mary Personal Trainer - Disciplina, força, a sua melhor versão"
              className="md:hidden w-full max-w-[300px] mb-5"
            />

            {/* Interactive Profile Photo Container with Stories Gradient Ring */}
            <button 
              id="stories_ring_trigger"
              onClick={openStories}
              className="relative group focus:outline-none transition-transform active:scale-95"
            >
              {/* Instagram Stories Gradient Border Ring */}
              <div className="absolute inset-0 -m-[4px] rounded-full bg-gradient-to-tr from-brand-purple via-brand-pink to-brand-peach animate-spin-slow group-hover:scale-105 transition-transform"></div>
              
              {/* Inner gap */}
              <div className="absolute inset-0 -m-[2px] rounded-full bg-[#0A0A0A]"></div>

              {/* Profile Image */}
              <div className="relative w-24 h-24 rounded-full overflow-hidden border-2 border-black">
                <img
                  src="/mary.png"
                  alt="Mary Menezes Personal Trainer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Live Story Pulsing Badge */}
              <span className="absolute bottom-0 right-0 bg-brand-pink text-[9px] font-bold text-white px-2 py-0.5 rounded-full border-2 border-[#0A0A0A] animate-pulse">
                STORY
              </span>
            </button>

            {/* Profile Info */}
            <h2 id="profile_name" className="font-display font-extrabold text-2xl text-white mt-4 tracking-tight">
              Mary Menezes
            </h2>
            <div id="profile_sub" className="flex items-center gap-1.5 mt-1">
              <span className="h-2 w-2 rounded-full bg-brand-peach animate-ping"></span>
              <span className="text-brand-pink font-bold text-xs tracking-wider uppercase">
                PERSONAL TRAINER
              </span>
            </div>

            {/* Brand positioning / Tagline */}
            <p id="profile_tagline" className="text-neutral-400 text-xs italic mt-2.5 max-w-[280px] leading-relaxed">
              "Treino funcional que transforma corpos e mentes em Fortaleza" 💪
            </p>

            {/* Social Badge */}
            <div id="profile_hashtag" className="mt-3 inline-flex items-center gap-1 bg-neutral-900 px-3 py-1 rounded-full border border-neutral-800 text-[10px] text-neutral-300 font-mono">
              <span className="text-brand-pink">#</span>TeamMaryPersonalTrainer
            </div>
          </div>

          {/* DYNAMIC IMPACT METRICS BANNER */}
          <div id="metrics_bar" className="grid grid-cols-3 gap-2 bg-[#0F0F0F] border border-neutral-800 rounded-2xl p-3 text-center">
            <div className="flex flex-col items-center">
              <span className="text-xs text-neutral-500 uppercase tracking-widest font-semibold font-display">Exp</span>
              <span className="text-sm font-black text-brand-peach mt-0.5">+5 Anos</span>
            </div>
            <div className="flex flex-col items-center border-x border-neutral-800/60">
              <span className="text-xs text-neutral-500 uppercase tracking-widest font-semibold font-display font-sans">Alunas</span>
              <span className="text-sm font-black text-brand-pink mt-0.5">+500</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-xs text-neutral-500 uppercase tracking-widest font-semibold font-display">Local</span>
              <span className="text-sm font-black text-white mt-0.5 flex items-center gap-0.5 justify-center">
                <MapPin className="w-3 h-3 text-brand-pink inline" /> For
              </span>
            </div>
          </div>

          {/* DYNAMIC CORE BUTTONS SECTION */}
          <div id="action_buttons_container" className="flex flex-col gap-3.5">
            
            {/* 1. Treino Funcional em Grupo (Magenta) */}
            <a 
              id="btn_functional_group"
              href={`${WHATSAPP_BASE_URL}?text=Ola%20Mary!%20Quero%20saber%20mais%20sobre%20o%20Treino%20Funcional%20em%20Grupo.%20Quais%20sao%20os%20horarios%20e%20valores?`}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex items-center gap-3 bg-brand-pink hover:bg-brand-pink-dark text-white p-4 rounded-2xl shadow-lg transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] overflow-hidden"
            >
              {/* Button light effect overlay */}
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="flex items-center justify-center bg-black/20 p-2.5 rounded-xl text-white shrink-0">
                <Dumbbell className="w-5 h-5" />
              </div>
              <div className="flex-1 text-left min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="font-display font-extrabold text-sm uppercase tracking-wide">
                    Treino Funcional em Grupo
                  </span>
                  <span className="bg-black/20 text-brand-peach text-[9px] font-bold px-1.5 py-0.5 rounded">FIT</span>
                </div>
                <p className="text-[11px] text-white/85 truncate mt-0.5">
                  Treinos dinâmicos de alta intensidade em Fortaleza
                </p>
              </div>
              <ChevronRight className="w-5 h-5 text-white/70 group-hover:translate-x-1 transition-transform shrink-0" />
            </a>

            {/* 2. Personal Trainer Individual (Purple) */}
            <a 
              id="btn_personal_individual"
              href={`${WHATSAPP_BASE_URL}?text=Ola%20Mary!%20Quero%20saber%20mais%20sobre%20o%20acompanhamento%20de%20Personal%20Trainer%20Individual.%20Tem%20vagas%20disponiveis?`}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex items-center gap-3 bg-brand-purple hover:bg-brand-purple-dark text-white p-4 rounded-2xl shadow-lg transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] overflow-hidden"
            >
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="flex items-center justify-center bg-black/20 p-2.5 rounded-xl text-white shrink-0">
                <User className="w-5 h-5" />
              </div>
              <div className="flex-1 text-left min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="font-display font-extrabold text-sm uppercase tracking-wide">
                    Personal Trainer Individual
                  </span>
                  <span className="bg-brand-peach text-black text-[9px] font-extrabold px-1.5 py-0.5 rounded">VIP</span>
                </div>
                <p className="text-[11px] text-white/85 truncate mt-0.5">
                  Acompanhamento 100% focado no seu corpo e metas
                </p>
              </div>
              <ChevronRight className="w-5 h-5 text-white/70 group-hover:translate-x-1 transition-transform shrink-0" />
            </a>

            {/* 3. Localização & Horários (Interactive inside App - Black/Magenta) */}
            <button 
              id="btn_locations_modal"
              onClick={() => setIsLocationOpen(true)}
              className="group relative flex items-center gap-3 bg-[#0A0A0A] border-2 border-brand-pink hover:bg-neutral-900 text-white p-4 rounded-2xl shadow-lg transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] overflow-hidden cursor-pointer"
            >
              <div className="absolute inset-0 bg-brand-pink/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="flex items-center justify-center bg-brand-pink/10 text-brand-pink p-2.5 rounded-xl shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="flex-1 text-left min-w-0">
                <span className="font-display font-extrabold text-sm uppercase tracking-wide text-white block">
                  Localização / Horários
                </span>
                <p className="text-[11px] text-brand-pink truncate mt-0.5 font-semibold">
                  Aterro Beira Mar, Cocó e Domicílio
                </p>
              </div>
              <span className="bg-brand-pink/10 text-brand-pink text-[9px] font-bold px-2 py-1 rounded-full border border-brand-pink/20 shrink-0">
                VER MAPA
              </span>
            </button>

            {/* 4. Fale comigo no WhatsApp (Green - Exception justified) */}
            <a 
              id="btn_whatsapp_green"
              href={`${WHATSAPP_BASE_URL}?text=Ola%20Mary!%20Gostaria%20de%20bater%20um%20papo%20e%20tirar%20algumas%20duvidas%20sobre%20os%20treinos.`}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex items-center gap-3 bg-[#25D366] hover:bg-[#20ba5a] text-white p-4 rounded-2xl shadow-lg transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] overflow-hidden"
            >
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="flex items-center justify-center bg-black/20 p-2.5 rounded-xl text-white shrink-0">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div className="flex-1 text-left min-w-0">
                <span className="font-display font-extrabold text-sm uppercase tracking-wide">
                  Fale comigo no WhatsApp
                </span>
                <p className="text-[11px] text-white/85 truncate mt-0.5">
                  Converse diretamente e tire dúvidas rápidas
                </p>
              </div>
              <ChevronRight className="w-5 h-5 text-white/70 group-hover:translate-x-1 transition-transform shrink-0" />
            </a>

          </div>

          {/* INTERACTIVE CUSTOM MESSAGE GENERATOR (PREMIUM INTERACTIVE WIDGET) */}
          <div id="whatsapp_generator_widget" className="bg-[#0F0F0F] border border-neutral-800 rounded-2xl p-4 flex flex-col gap-3">
            <div className="flex items-center gap-1.5 text-xs text-brand-peach font-bold uppercase tracking-wider">
              <Zap className="w-3.5 h-3.5" /> Monte seu Treino Ideal
            </div>
            <h3 className="font-display font-extrabold text-sm text-white">
              Qual é o seu principal objetivo hoje?
            </h3>
            
            {/* Goal Pills */}
            <div id="goals_selection_container" className="grid grid-cols-2 gap-2 mt-1">
              {[
                "Emagrecimento & Queima",
                "Definição & Tonificação",
                "Aumento de Força",
                "Saúde & Qualidade de Vida"
              ].map((goal) => (
                <button
                  key={goal}
                  onClick={() => setSelectedGoal(goal)}
                  className={`text-left p-2.5 rounded-xl text-xs font-semibold transition-all duration-200 border cursor-pointer flex items-center justify-between ${
                    selectedGoal === goal 
                      ? 'bg-brand-pink/10 border-brand-pink text-brand-pink' 
                      : 'bg-black border-neutral-800 text-neutral-400 hover:border-neutral-700'
                  }`}
                >
                  <span className="truncate">{goal}</span>
                  {selectedGoal === goal && (
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-pink shrink-0 ml-1"></span>
                  )}
                </button>
              ))}
            </div>

            {/* Simulated chat preview of the WhatsApp text */}
            <div id="goal_msg_preview" className="bg-neutral-900 border border-neutral-800/50 p-2.5 rounded-xl mt-1 text-[11px] text-neutral-400 leading-normal relative">
              <div className="absolute top-[-6px] left-4 border-x-4 border-x-transparent border-b-6 border-b-neutral-900"></div>
              <span className="text-brand-pink font-bold">Mensagem gerada: </span>
              "Olá Mary! Gostaria de agendar uma aula experimental focado em <strong className="text-white font-semibold">{selectedGoal}</strong>..."
            </div>

            {/* Direct Send button */}
            <a
              id="btn_send_goal_whatsapp"
              href={getCustomMessageUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-brand-pink to-brand-purple text-white font-display font-extrabold text-xs uppercase tracking-wider py-3 px-4 rounded-xl shadow-md transition-all hover:brightness-110 active:scale-95"
            >
              <Phone className="w-3.5 h-3.5 fill-white" /> Enviar Mensagem Customizada
            </a>
          </div>

          {/* RESTRUCTURED HIGH-IMPACT FINAL CTA BUTTON */}
          <div id="final_cta_panel" className="relative bg-gradient-to-tr from-[#0F0F0F] to-[#0A0A0A] border-2 border-dashed border-brand-pink/40 rounded-2xl p-4 text-center overflow-hidden">
            <div className="absolute top-0 right-0 bg-brand-pink/10 text-brand-pink text-[9px] font-bold px-2.5 py-1 rounded-bl-xl border-l border-b border-brand-pink/20 tracking-widest uppercase">
              #TeamMary
            </div>
            
            <span className="text-2xl block mb-1">🔥</span>
            <h3 className="font-display font-black text-base text-white uppercase tracking-tight">
              Pronta para sua transformação?
            </h3>
            <p className="text-neutral-400 text-xs mt-1 mb-3.5 max-w-[240px] mx-auto leading-normal">
              Garanta sua <strong className="text-brand-peach">Aula Experimental Grátis</strong> no treino coletivo!
            </p>

            <a
              id="btn_ultimate_cta"
              href={`${WHATSAPP_BASE_URL}?text=Ola%20Mary!%20Quero%20me%20juntar%20ao%20%23TeamMaryPersonalTrainer%20e%20agendar%20minha%20aula%20experimental%20gratis.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-brand-pink text-white font-display font-black text-sm uppercase tracking-wide py-3 px-6 rounded-xl shadow-lg shadow-brand-pink/20 animate-pulse hover:animate-none transition-all duration-300 hover:scale-[1.03]"
            >
              💬 Entre para o #TeamMary
            </a>
          </div>

          {/* SOCIAL PROOF / ALUNA TESTIMONIAL CAROUSEL */}
          <div id="testimonials_carousel_container" className="bg-[#0F0F0F] border border-neutral-800 rounded-2xl p-4 flex flex-col gap-3 relative">
            <div className="flex items-center justify-between">
              <span className="text-brand-pink font-bold text-xs uppercase tracking-wider font-display">
                Depoimentos Reais
              </span>
              
              {/* Star Rating */}
              <div className="flex gap-0.5 text-brand-peach">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
            </div>

            {/* Active Testimonial Card */}
            <div id="testimonial_slide_wrapper" className="min-h-[120px] flex flex-col justify-between">
              <p className="text-neutral-300 text-xs italic leading-relaxed">
                "{TESTIMONIALS[testimonialIndex].text}"
              </p>

              <div className="flex items-center gap-3 mt-4 pt-3 border-t border-neutral-800/60">
                <div className="w-9 h-9 rounded-full overflow-hidden shrink-0 border border-neutral-700">
                  <img 
                    src={TESTIMONIALS[testimonialIndex].photo} 
                    alt={TESTIMONIALS[testimonialIndex].name} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex-1 text-left min-w-0">
                  <h4 className="font-bold text-xs text-white truncate">
                    {TESTIMONIALS[testimonialIndex].name} <span className="text-[10px] text-neutral-500 font-normal">({TESTIMONIALS[testimonialIndex].age})</span>
                  </h4>
                  <p className="text-[10px] text-brand-peach font-semibold truncate">
                    🎯 {TESTIMONIALS[testimonialIndex].achievement}
                  </p>
                </div>
              </div>
            </div>

            {/* Testimonials Slide controls */}
            <div className="flex justify-between items-center mt-1">
              {/* Slide indicators dots */}
              <div className="flex gap-1">
                {TESTIMONIALS.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setTestimonialIndex(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${testimonialIndex === idx ? 'w-4 bg-brand-pink' : 'w-1.5 bg-neutral-700'}`}
                  />
                ))}
              </div>

              <div className="flex gap-1.5">
                <button 
                  onClick={handlePrevTestimonial}
                  className="p-1.5 bg-neutral-900 border border-neutral-800 rounded-lg hover:border-neutral-700 text-neutral-400 hover:text-white"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <button 
                  onClick={handleNextTestimonial}
                  className="p-1.5 bg-neutral-900 border border-neutral-800 rounded-lg hover:border-neutral-700 text-neutral-400 hover:text-white"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* FOOTER SIGNATURE & EXTRA CHANNELS */}
          <div id="footer_section" className="flex flex-col items-center gap-3 pt-4 border-t border-neutral-900 mt-2">
            
            {/* Direct Social Media Links */}
            <div id="social_links_bar" className="flex items-center gap-4 text-neutral-500">
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-brand-pink transition-colors p-2 bg-neutral-900 rounded-full border border-neutral-800"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href={WHATSAPP_BASE_URL} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-[#25D366] transition-colors p-2 bg-neutral-900 rounded-full border border-neutral-800"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>

            {/* Brand details and CREF disclaimer */}
            <p id="cref_disclaimer" className="text-[10px] text-neutral-600 font-mono text-center leading-normal">
              Mary Menezes Personal Trainer © 2026<br />
              Fortaleza - CE | CREF: 016225-G/CE
            </p>
          </div>

        </div>

        {/* PERSISTENT BOTTOM CONTACT FLOATER ON MOBILE (Only displayed inside phone simulator context) */}
        <div id="persistent_bottom_floater" className="absolute bottom-0 inset-x-0 bg-[#0F0F0F]/90 backdrop-blur-md border-t border-neutral-800 p-3 flex justify-between items-center px-4 z-20">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-ping"></div>
            <span className="text-[11px] text-neutral-400 font-medium">Mary está online!</span>
          </div>
          <a
            href={WHATSAPP_BASE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#25D366] text-white text-xs font-bold py-1.5 px-3 rounded-full flex items-center gap-1.5 shadow hover:scale-105 active:scale-95 transition-transform"
          >
            <MessageCircle className="w-3.5 h-3.5 fill-white" /> Iniciar Chat
          </a>
        </div>

        {/* 1. INTERACTIVE LOCALIZATION & HOURS MODAL DRAWER */}
        <AnimatePresence>
          {isLocationOpen && (
            <motion.div 
              id="location_drawer_overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-end justify-center"
              onClick={() => setIsLocationOpen(false)}
            >
              <motion.div 
                id="location_drawer_content"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 220 }}
                className="bg-[#0F0F0F] border-t-2 border-brand-pink w-full rounded-t-[30px] p-5 max-h-[85%] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Drag handle */}
                <div className="w-12 h-1 bg-neutral-800 rounded-full mx-auto mb-4"></div>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <MapPin className="text-brand-pink w-5 h-5" />
                    <h3 className="font-display font-black text-lg text-white uppercase tracking-tight">
                      Onde Treinamos?
                    </h3>
                  </div>
                  <button 
                    onClick={() => setIsLocationOpen(false)}
                    className="p-1.5 bg-neutral-900 border border-neutral-800 rounded-full text-neutral-400 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-xs text-neutral-400 mb-4 leading-normal">
                  Escolha um local de treino em Fortaleza e agende sua participação pelo WhatsApp!
                </p>

                {/* Locations list cards */}
                <div className="flex flex-col gap-3">
                  {LOCATIONS.map((loc, i) => (
                    <div 
                      key={i} 
                      className="bg-[#0A0A0A] border border-neutral-800 p-3.5 rounded-xl flex flex-col gap-2 relative overflow-hidden"
                    >
                      {/* Left color bar */}
                      <div className={`absolute left-0 inset-y-0 w-1 ${i === 0 ? 'bg-brand-pink' : i === 1 ? 'bg-brand-purple' : 'bg-brand-peach'}`}></div>

                      <div className="flex items-start justify-between pl-1">
                        <h4 className="font-bold text-sm text-white">{loc.name}</h4>
                        <span className="text-[10px] bg-neutral-900 text-neutral-400 border border-neutral-800 px-2 py-0.5 rounded">
                          Fortaleza
                        </span>
                      </div>
                      
                      <p className="text-xs text-neutral-400 pl-1 leading-normal">
                        {loc.description}
                      </p>

                      <div className="bg-black p-2 rounded-lg text-[11px] border border-neutral-900/80 flex flex-col gap-1 pl-2">
                        <div className="flex items-center gap-1.5 text-neutral-300">
                          <Clock className="w-3 h-3 text-brand-pink" />
                          <span>{loc.days}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-brand-peach">
                          <Zap className="w-3 h-3" />
                          <span>{loc.hours}</span>
                        </div>
                      </div>

                      <a 
                        href={loc.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 bg-neutral-900 border border-neutral-800 hover:bg-neutral-800 text-white font-semibold text-xs py-2 px-3 rounded-lg mt-1 text-center transition-colors"
                      >
                        <Map className="w-3.5 h-3.5 text-brand-pink" />
                        <span>Ver no Google Maps</span>
                        <ExternalLink className="w-3 h-3 text-neutral-500" />
                      </a>
                    </div>
                  ))}
                </div>

                <button 
                  onClick={() => setIsLocationOpen(false)}
                  className="w-full bg-brand-pink hover:bg-brand-pink-dark text-white font-display font-extrabold text-xs uppercase tracking-wider py-3 rounded-xl mt-4 transition-colors"
                >
                  Voltar para a BIO
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 2. INSTAGRAM-STYLE INTERACTIVE STORIES PLAYER */}
        <AnimatePresence>
          {isStoriesOpen && (
            <motion.div 
              id="stories_overlay"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="absolute inset-0 bg-black z-[100] flex flex-col"
            >
              {/* Story Top Progress Bars */}
              <div className="absolute top-4 inset-x-4 flex gap-1 z-50">
                {stories.map((_, idx) => (
                  <div key={idx} className="h-1 flex-1 bg-white/20 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-white transition-all duration-100 ease-linear"
                      style={{ 
                        width: idx < activeStoryIndex 
                          ? '100%' 
                          : idx === activeStoryIndex 
                            ? `${storyProgress}%` 
                            : '0%' 
                      }}
                    ></div>
                  </div>
                ))}
              </div>

              {/* Story Header (Mary Info & Close button) */}
              <div className="absolute top-8 inset-x-4 flex items-center justify-between z-50">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-full overflow-hidden border border-brand-pink">
                    <img
                      src="/mary.png"
                      alt="Mary Avatar"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-xs text-white">Mary Menezes</h4>
                    <p className="text-[9px] text-neutral-300 font-medium">#TeamMaryPersonalTrainer</p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsStoriesOpen(false)}
                  className="p-1.5 bg-black/40 backdrop-blur-sm rounded-full text-white hover:bg-black/60"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Story Background Image */}
              <div className="flex-1 w-full relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/85 z-10"></div>
                <img 
                  src={stories[activeStoryIndex].image} 
                  alt={stories[activeStoryIndex].title} 
                  className="w-full h-full object-cover"
                />

                {/* Left and Right navigation click zones */}
                <div className="absolute inset-y-0 left-0 w-1/4 z-30 cursor-pointer" onClick={prevStory}></div>
                <div className="absolute inset-y-0 right-0 w-3/4 z-30 cursor-pointer" onClick={nextStory}></div>

                {/* Story Content Bottom Panel */}
                <div className="absolute bottom-16 inset-x-6 z-20 flex flex-col gap-2">
                  <span className="bg-brand-pink text-white text-[10px] font-bold px-2.5 py-1 rounded-full w-fit uppercase tracking-widest">
                    {stories[activeStoryIndex].tag}
                  </span>
                  <h3 className="font-display font-black text-2xl text-white mt-1">
                    {stories[activeStoryIndex].title}
                  </h3>
                  <p className="text-sm text-neutral-200 leading-relaxed font-medium">
                    {stories[activeStoryIndex].text}
                  </p>
                </div>
              </div>

              {/* Story Bottom Interactive Input box */}
              <div className="bg-black border-t border-neutral-900 p-3 px-4 flex gap-3 items-center z-50">
                <div className="flex-1 bg-neutral-900 rounded-full border border-neutral-800 px-4 py-2 text-xs text-neutral-400">
                  Respondendo a Mary...
                </div>
                <a
                  href={`${WHATSAPP_BASE_URL}?text=Ola%20Mary!%20Vi%20seus%20stories%20no%20link%20da%20bio%20e%20fiquei%20com%20vontade%20de%20comecar!`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-brand-pink text-white p-2.5 rounded-full hover:scale-105 transition-transform"
                >
                  <Phone className="w-4 h-4 fill-white" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>

    </div>
  );
}
