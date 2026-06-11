import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Sparkles, 
  Languages, 
  Award, 
  Volume2, 
  RotateCcw, 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  BookOpenCheck, 
  Info, 
  Lightbulb, 
  MessageSquare, 
  HelpCircle,
  Check
} from 'lucide-react';
import {
  irregularVerbs,
  regularRules,
  keyStructures,
  estarSections,
  seguirSections,
  llevarSections,
  irSections,
  differenceEstarSection,
  comparisonExamplesSameVerb,
  comparisonPastSameVerb,
  comparisonFutureSameVerb,
  travelExamples,
  questionExamples,
  negativeExamples,
  shortSummaryTable,
  quizQuestions
} from './gerundioData';

export default function App() {
  // Navigation & Progress state
  const [activeTab, setActiveTab] = useState<'basics' | 'structures' | 'comparisons' | 'sandbox' | 'quiz'>('basics');
  const [completedLessons, setCompletedLessons] = useState<string[]>(() => {
    const saved = localStorage.getItem('gerundio_completed_lessons');
    return saved ? JSON.parse(saved) : [];
  });

  // Structures select state
  const [activeStructureVerb, setActiveStructureVerb] = useState<'estar' | 'seguir' | 'llevar' | 'ir'>('estar');
  const [activeTense, setActiveTense] = useState<'presente' | 'imperfecto' | 'indefinido' | 'futuro' | 'imperativo' | 'questions'>('presente');

  // TTS playing state
  const [currentlyPlayingText, setCurrentlyPlayingText] = useState<string | null>(null);

  // Live builder conjugator state
  const [builderInfinitive, setBuilderInfinitive] = useState('');
  const [builderEnding, setBuilderEnding] = useState<'-ar' | '-er' | '-ir'>('-ar');

  // Sandbox Visual simulator state
  const [sandboxVerb, setSandboxVerb] = useState('estudiar español');
  const [sandboxTime, setSandboxTime] = useState('dos años');
  const [sandboxSelection, setSandboxSelection] = useState<'estar' | 'seguir' | 'llevar' | 'ir'>('estar');

  // Quiz interactive state
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: string }>({});
  const [userAnswerInput, setUserAnswerInput] = useState('');
  const [submittedAnswers, setSubmittedAnswers] = useState<{ [key: number]: boolean }>({});
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  // Sync completed lessons to localStorage
  useEffect(() => {
    localStorage.setItem('gerundio_completed_lessons', JSON.stringify(completedLessons));
  }, [completedLessons]);

  const toggleLessonCompleted = (lessonId: string) => {
    setCompletedLessons(prev => 
      prev.includes(lessonId) 
        ? prev.filter(id => id !== lessonId) 
        : [...prev, lessonId]
    );
  };

  // Text-to-Speech handler
  const playSpeech = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'es-ES';
      utterance.rate = 0.85; // Slightly slower for language learners
      setCurrentlyPlayingText(text);
      
      utterance.onend = () => {
        setCurrentlyPlayingText(null);
      };
      utterance.onerror = () => {
        setCurrentlyPlayingText(null);
      };
      
      window.speechSynthesis.speak(utterance);
    } else {
      console.warn('Speech synthesis not supported in this browser.');
    }
  };

  // Dynamic Gerundio builder logic
  const handleBuilderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setBuilderInfinitive(val);
    
    // Auto-detect verb ending to helper state
    const trimmed = val.trim().toLowerCase();
    if (trimmed.endsWith('ar')) {
      setBuilderEnding('-ar');
    } else if (trimmed.endsWith('er')) {
      setBuilderEnding('-er');
    } else if (trimmed.endsWith('ir')) {
      setBuilderEnding('-ir');
    }
  };

  const getBuilderResult = (): string => {
    const verb = builderInfinitive.trim().toLowerCase();
    if (!verb) return '';

    // Check pre-defined irregular list
    const foundIrregular = irregularVerbs.find(v => v.infinitivo === verb);
    if (foundIrregular) return foundIrregular.gerundio;

    // Verb conjugation rules
    if (verb.endsWith('ar')) {
      return verb.slice(0, -2) + 'ando';
    } else if (verb.endsWith('er') || verb.endsWith('ir')) {
      const stem = verb.slice(0, -2);
      const lastChar = stem.charAt(stem.length - 1);
      
      // If stem ends in vowel: e.g. leer -> leyendo, creer -> creyendo, oír -> oyendo
      if (['a', 'e', 'i', 'o', 'u'].includes(lastChar)) {
        return stem + 'yendo';
      }

      // Semantic stem changes for high-frequency verbs
      if (verb === 'sentir') return 'sintiendo';
      if (verb === 'mentir') return 'mintiendo';
      if (verb === 'preferir') return 'prefiriendo';
      if (verb === 'morir') return 'muriendo';
      if (verb === 'poder') return 'pudiendo';
      if (verb === 'servir') return 'sirviendo';
      if (verb === 'repetir') return 'repitiendo';
      if (verb === 'seguir') return 'siguiendo';
      if (verb === 'vestir') return 'vistiendo';

      return stem + 'iendo';
    }

    // Default endings fallback
    if (builderEnding === '-ar') {
      return verb + 'ando';
    } else {
      return verb + 'iendo';
    }
  };

  const builderResult = getBuilderResult();

  // Quiz event managers
  const handleAnswerClick = (option: string) => {
    setSelectedAnswers(prev => ({ ...prev, [currentQuestionIndex]: option }));
  };

  const submitAnswer = () => {
    const question = quizQuestions[currentQuestionIndex];
    let isCorrect = false;

    if (question.type === 'fill-blank') {
      isCorrect = userAnswerInput.trim().toLowerCase() === question.correctAnswer.toLowerCase();
    } else {
      isCorrect = selectedAnswers[currentQuestionIndex] === question.correctAnswer;
    }

    if (isCorrect) {
      setQuizScore(prev => prev + 1);
    }

    setSubmittedAnswers(prev => ({ ...prev, [currentQuestionIndex]: true }));
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < quizQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setUserAnswerInput('');
    } else {
      setQuizFinished(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setUserAnswerInput('');
    setSubmittedAnswers({});
    setQuizScore(0);
    setQuizFinished(false);
  };

  // Get active tenses list based on selected category
  const getAvailableTenses = () => {
    const list: { key: typeof activeTense; name: string }[] = [
      { key: 'presente', name: 'Presente (Ներկա)' },
      { key: 'imperfecto', name: 'Imperfecto (Անցյալ անկատար)' },
      { key: 'indefinido', name: 'Indefinido (Անցյալ կատարյալ)' },
      { key: 'futuro', name: 'Futuro (Ապառնի)' }
    ];

    if (activeStructureVerb === 'seguir' || activeStructureVerb === 'ir') {
      list.push({ key: 'imperativo', name: 'Imperativo (Հրամայական)' });
    }
    if (activeStructureVerb === 'llevar') {
      list.push({ key: 'questions', name: 'Preguntas (Հարցական)' });
    }

    return list;
  };

  // Get current active structure category section data
  const getActiveTenseData = () => {
    const dictionary = {
      estar: estarSections,
      seguir: seguirSections,
      llevar: llevarSections,
      ir: irSections
    };

    const sectionGroup = dictionary[activeStructureVerb];
    let selectedData = sectionGroup[activeTense];

    // Fallback if activeTense doesn't exist for selection
    if (!selectedData) {
      selectedData = sectionGroup.presente;
    }

    return selectedData;
  };

  const activeTenseData = getActiveTenseData();
  const availableTenses = getAvailableTenses();

  return (
    <div className="min-h-screen bg-[#fffcf9] text-slate-850 p-4 md:p-8 font-sans transition-colors antialiased">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Academic Header Banner */}
        <header className="bg-gradient-to-br from-amber-900 via-amber-950 to-orange-950 text-amber-50 rounded-3xl p-6 md:p-10 shadow-xl border-t-4 border-orange-500 relative overflow-hidden">
          <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none transform translate-x-12 translate-y-12">
            <BookOpen className="w-96 h-96" />
          </div>
          <div className="space-y-4 max-w-3xl relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/20 text-orange-200 rounded-full border border-amber-500/30 text-xs font-black uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5 animate-pulse text-amber-400" />
              Ինտերակտիվ Ուսումնական Ծրագիր
            </div>
            <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-none text-white">
              Gerundio-ի հետ կարևոր կառուցվածքներ իսպաներենում
            </h1>
            <p className="text-sm md:text-base text-amber-100/90 leading-relaxed font-medium">
              Իսպաներենում gerundio-ն օգտագործվում է, երբ ուզում ենք ցույց տալ գործողության ընթացքը։ Բացահայտե՛ք 4 ամենակարևոր դինամիկ կառույցները (<strong className="text-orange-400">estar, seguir, llevar, ir</strong>), խորացած քերականական բացատրություններով, աուդիո արտասանությամբ և ինտերակտիվ թեստերով:
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs font-black text-amber-200 mt-2">
              <span className="bg-amber-800/60 px-3 py-1 rounded-lg border border-amber-500/25">ARM ↔ ESP Թարգմանություն</span>
              <span className="bg-amber-800/60 px-3 py-1 rounded-lg border border-amber-500/25">Նյութի Յուրացման Սարք</span>
              <span className="bg-amber-800/60 px-3 py-1 rounded-lg border border-amber-500/25">15 Քննական Հարցեր</span>
            </div>
          </div>
        </header>

        {/* Navigation Tabs - Bento Grid Styling style switch */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 p-2 bg-orange-100/30 border border-[#ebd0bc]/40 rounded-2xl">
          {[
            { id: 'basics', label: 'Բազային Կանոններ', icon: BookOpen },
            { id: 'structures', label: '4 Կառուցվածքներ', icon: Sparkles },
            { id: 'comparisons', label: 'Համեմատություններ', icon: Languages },
            { id: 'sandbox', label: 'Սանդբոքս / Փորձարկիչ', icon: Info },
            { id: 'quiz', label: 'Ինտերակտիվ Քննություն', icon: Award }
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-3 px-3 rounded-xl text-xs lg:text-sm font-black transition-all duration-200 flex flex-col lg:flex-row items-center justify-center gap-1.5 lg:gap-2 border shadow-sm ${
                  isActive
                    ? 'bg-amber-950 text-white border-amber-950 scale-[1.02]'
                    : 'bg-white hover:bg-orange-50/50 border-[#ebd0bc]/40 text-slate-700 hover:text-amber-950'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-orange-400' : 'text-amber-700'}`} />
                <span className="text-center leading-tight break-words min-w-0">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content Tabs Switch */}
        <AnimatePresence mode="wait">
          
          {/* TAB 1: GERUNDIO BASICS, REGULAR & IRREGULAR RULES */}
          {activeTab === 'basics' && (
            <motion.div
              key="basics"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-6"
            >
              {/* Introduction Card */}
              <div className="lg:col-span-1 bg-white border border-[#ebd0bc] p-6 rounded-3xl shadow-sm space-y-4 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-extrabold text-[#4d1f00] border-b border-orange-100 pb-3 flex items-center gap-2">
                    <BookOpenCheck className="w-5 h-5 text-orange-600" />
                    Ի՞նչ է Gerundio-ն
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed font-semibold mt-4">
                    Gerundio-ն իսպաներենում նկարագրում է գործողության ընթացքը (օրինակ՝ անգլերենի <strong className="text-orange-600">-ing</strong> ձևը)։ Այն միշտ անփոփոխ է և չունի սեռ կամ թիվ:
                  </p>
                  <div className="bg-amber-50/50 rounded-2xl p-4 border border-amber-100/70 mt-4 space-y-2">
                    <span className="text-[10px] font-black text-amber-800 uppercase block tracking-wider leading-none">Կարևոր կանոններ</span>
                    <ul className="text-xs text-slate-600 space-y-1.5 list-disc pl-4 font-bold">
                      <li>Չի խոնարհվում ըստ դեմքերի (խոնարհվում է միայն օժանդակ բայը)։</li>
                      <li>Օգտագործվում է ժամանակային կառույցներում կամ որպես մակբայ։</li>
                    </ul>
                  </div>
                </div>
                
                <button
                  onClick={() => toggleLessonCompleted('basics_intro')}
                  className={`w-full mt-6 py-3 px-4 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-2 shadow-sm border ${
                    completedLessons.includes('basics_intro')
                      ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                      : 'bg-orange-50 text-amber-950 hover:bg-orange-100 border-[#ebd0bc]'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  {completedLessons.includes('basics_intro') ? 'Յուրացված է' : 'Նշել որպես յուրացված'}
                </button>
              </div>

              {/* Regular rules calculation */}
              <div className="lg:col-span-2 bg-[#fffdfa] border border-[#ebd0bc] p-6 rounded-3xl shadow-sm space-y-6">
                <div>
                  <h3 className="text-xl font-extrabold text-[#4d1f00] border-b border-orange-100 pb-3 flex items-center gap-2">
                    <Lightbulb className="w-5 h-5 text-orange-500" />
                    Կանոնավոր Gerundio-ի Կազմությունը
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed font-bold">
                    Կանոնավոր բայերի դեպքում հեռացնում ենք անորոշ դերբայի վերջավորությունը և ավելացնում համապատասխան սուֆիքսը:
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {regularRules.map((rule, idx) => (
                    <div key={idx} className="bg-white border border-[#ebd0bc]/60 p-5 rounded-2xl shadow-sm relative">
                      <div className="absolute right-4 top-4 text-3xl font-black text-[#f5e3d3]/40 font-mono">
                        {rule.ending}
                      </div>
                      <span className="text-[10px] bg-orange-100 text-orange-850 font-black px-2 py-0.5 rounded uppercase tracking-widest font-mono">
                        Բայի վերջավորություն
                      </span>
                      <h4 className="text-lg font-black text-[#4d1f00] mt-2 mb-3">
                        {rule.ending} → <span className="text-orange-600 font-mono">{rule.suffix}</span>
                      </h4>
                      <div className="space-y-2 border-t border-orange-50/50 pt-2">
                        {rule.examples.map((ex, exIdx) => {
                          const spanishVoiceText = ex.split(' → ')[1];
                          return (
                            <div key={exIdx} className="flex justify-between items-center text-xs bg-orange-50/20 px-2.5 py-1.5 rounded-lg border border-[#ebd0bc]/20">
                              <span className="font-mono font-bold text-slate-800">{ex}</span>
                              <button
                                onClick={() => playSpeech(spanishVoiceText)}
                                className={`text-orange-600 hover:bg-orange-100 p-1 rounded-full transition-all ${currentlyPlayingText === spanishVoiceText ? 'scale-90 bg-orange-50' : ''}`}
                                title="Լսել արտասանությունը"
                              >
                                <Volume2 className="w-4 h-4" />
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Irregular Verbs Block Bento box */}
              <div className="lg:col-span-3 bg-white border border-[#ebd0bc] p-6 rounded-3xl shadow-sm space-y-4">
                <div className="flex justify-between items-start border-b border-orange-100 pb-3 mb-4">
                  <div>
                    <h3 className="text-xl font-extrabold text-[#4d1f00] flex items-center gap-2">
                      <Languages className="w-5 h-5 text-orange-600" />
                      Որոշ կարևոր անկանոններ (Gerundios Irregulares)
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">Արմատական փոփոխություններով կամ ձայնավորների բախումից առաջացած հատուկ ուղղագրական ձևեր:</p>
                  </div>
                  <button
                    onClick={() => toggleLessonCompleted('basics_irregulars_list')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black transition-all ${
                      completedLessons.includes('basics_irregulars_list')
                        ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
                        : 'bg-orange-50 text-slate-600 border border-[#ebd0bc] hover:bg-orange-100/50'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                    {completedLessons.includes('basics_irregulars_list') ? 'Յուրացված է' : 'Նշել որպես յուրացված'}
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {irregularVerbs.map((verb) => (
                    <div 
                      key={verb.id} 
                      className="bg-[#fffdfa] border border-[#ebd0bc]/40 rounded-2xl p-4 flex flex-col justify-between hover:shadow-md transition-all duration-300 hover:border-orange-300 relative group"
                    >
                      <div>
                        <span className="text-[10px] font-mono font-bold text-orange-700 bg-orange-50 px-2 py-0.5 rounded leading-none block w-max uppercase">
                          {verb.infinitivo}
                        </span>
                        <div className="flex justify-between items-center my-3">
                          <span className="text-lg font-mono font-extrabold text-slate-850 group-hover:text-orange-700 transition-colors">
                            {verb.gerundio}
                          </span>
                          <button
                            onClick={() => playSpeech(verb.gerundio)}
                            className="text-orange-600 p-1.5 bg-white border border-[#ebd0bc]/40 rounded-xl hover:bg-orange-50 flex items-center justify-center transition-all shadow-sm"
                            title="Արտասանել"
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      <p className="text-xs text-slate-500 font-bold border-t border-slate-100 pt-2 italic">
                        {verb.translation}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Introduction to the 4 constructions summary */}
              <div className="lg:col-span-3 bg-gradient-to-br from-[#4d1f00] to-[#2b0f00] text-amber-50 p-6 rounded-3xl shadow-md border border-[#ebd0bc]/20">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-amber-800/40 pb-4 mb-4">
                  <div>
                    <h3 className="text-lg font-extrabold text-white flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-orange-400" />
                      4 Կարևորագույն քերականական կառուցվածքները (Resumen)
                    </h3>
                    <p className="text-xs text-amber-200/80">Իսպաներենում շարժիչ քերականության ողնաշար հանդիսացող 4 դինամիկ կիրառությունները Gerundio-ի հետ.</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  {keyStructures.map((struct, idx) => (
                    <div key={idx} className="bg-white/5 border border-white/10 rounded-2xl p-4 text-xs font-semibold hover:bg-white/10 transition-colors duration-200 flex flex-col justify-between space-y-4">
                      <div>
                        <h4 className="font-extrabold text-[#ff9843] uppercase tracking-wider text-sm">{struct.name}</h4>
                        <div className="font-mono bg-black/30 text-amber-200 px-2.5 py-1 rounded-md mt-1.5 inline-block font-black select-all">
                          {struct.formula}
                        </div>
                        <p className="text-amber-50/90 mt-3 leading-relaxed font-bold">
                          {struct.focus}
                        </p>
                      </div>
                      
                      <div className="pt-2 border-t border-white/5 space-y-1.5">
                        <div className="flex justify-between items-center bg-black/20 p-2 rounded-lg">
                          <span className="font-mono font-bold text-white text-[11px]">{struct.exampleEs}</span>
                          <button onClick={() => playSpeech(struct.exampleEs)} className="text-orange-400 hover:text-orange-350 shrink-0"><Volume2 className="w-3.5 h-3.5" /></button>
                        </div>
                        <p className="text-[10px] text-amber-200/75 italic">{struct.exampleArm}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </motion.div>
          )}

          {/* TAB 2: GERUNDIO STRUCTURES CONJUGATION TABLES */}
          {activeTab === 'structures' && (
            <motion.div
              key="structures"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 lg:grid-cols-4 gap-8"
            >
              {/* Left Selector Sidebar */}
              <div className="space-y-3 lg:col-span-1">
                <span className="text-xs font-black text-amber-800 block uppercase tracking-widest pl-1 mb-2">Բայական Դասեր</span>
                {keyStructures.map((struct) => {
                  const val = struct.formula.split(' ')[0] as any;
                  const isActive = activeStructureVerb === val;
                  return (
                    <button
                      key={val}
                      onClick={() => {
                        setActiveStructureVerb(val);
                        setActiveTense('presente'); // reset to present tab
                      }}
                      className={`w-full p-4 rounded-2xl text-left border transition-all duration-200 shadow-sm flex flex-col ${
                        isActive
                          ? 'bg-[#4d1f00] text-amber-50 border-[#4d1f50] scale-[1.01]'
                          : 'bg-white hover:bg-orange-50/20 border-[#ebd0bc]/40 text-slate-700 hover:text-[#4d1f00]'
                      }`}
                    >
                      <span className={`text-[9px] uppercase font-black px-2 py-0.5 rounded w-max mb-1.5 ${isActive ? 'bg-orange-500 text-white' : 'bg-orange-100 text-orange-900 font-mono'}`}>
                        {struct.formula}
                      </span>
                      <span className="text-sm font-black tracking-tight">{struct.name.split('. ')[1]}</span>
                      <span className={`text-xs mt-2 font-medium leading-tight ${isActive ? 'text-amber-200/90' : 'text-slate-500'}`}>
                        {struct.meaningArm}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Right main panel and layout information */}
              <div className="lg:col-span-3 space-y-6">
                
                {/* Tense selections */}
                <div className="bg-white border border-[#ebd0bc]/60 p-3 rounded-3xl shadow-sm flex flex-wrap gap-1.5">
                  {availableTenses.map((tense) => {
                    const isActive = activeTense === tense.key;
                    return (
                      <button
                        key={tense.key}
                        onClick={() => setActiveTense(tense.key)}
                        className={`px-4 py-2 rounded-xl text-xs font-black border transition-all ${
                          isActive
                            ? 'bg-orange-600 text-white border-orange-600'
                            : 'bg-orange-50/20 text-slate-650 hover:bg-orange-50/60 border-[#ebd0bc]/30'
                        }`}
                      >
                        {tense.name}
                      </button>
                    );
                  })}
                </div>

                {/* Sub-tense panel details */}
                {activeTenseData && (
                  <div className="space-y-6">
                    
                    {/* Header detail with status checkmark */}
                    <div className="bg-white border border-[#ebd0bc] p-6 rounded-3xl shadow-sm relative">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4 mb-4">
                        <div>
                          <div className="inline-block bg-orange-100 text-orange-900 border border-orange-200 text-[9px] font-black uppercase px-2 py-0.5 rounded font-mono mb-1.5">
                            {activeTenseData.structure}
                          </div>
                          <h3 className="text-xl font-extrabold text-[#4d1f00]">{activeTenseData.title}</h3>
                          <p className="text-xs text-slate-500 mt-1 leading-relaxed font-bold">
                            {activeTenseData.description}
                          </p>
                        </div>

                        <button
                          onClick={() => toggleLessonCompleted(`${activeStructureVerb}_${activeTense}`)}
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black transition-all border shrink-0 ${
                            completedLessons.includes(`${activeStructureVerb}_${activeTense}`)
                              ? 'bg-emerald-100 text-emerald-800 border-emerald-300 shadow-sm'
                              : 'bg-orange-50 text-slate-600 border-[#ebd0bc] hover:bg-orange-100/50'
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          {completedLessons.includes(`${activeStructureVerb}_${activeTense}`) ? 'Յուրացված է' : 'Նշել որպես յուրացված'}
                        </button>
                      </div>

                      {/* Formula visual panel */}
                      <div className="bg-[#fffdfb] border border-[#ebd0bc] p-4 rounded-2xl mb-6 flex flex-col md:flex-row md:items-center justify-between gap-3">
                        <div>
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block font-sans">Բանաձև / Կառուցվածք</span>
                          <span className="text-base font-black text-[#8c3200] font-mono mt-0.5 block">{activeTenseData.structure}</span>
                        </div>
                        {activeTenseData.conjugations[0]?.form && (
                          <div className="text-xs text-[#5c3e21] bg-orange-50/50 border border-[#ebd0bc]/30 px-3 py-1.5 rounded-xl font-bold font-sans">
                            <strong>Առաջին դեմքով՝</strong> «{activeTenseData.conjugations[0]?.form}»
                          </div>
                        )}
                      </div>

                      {/* Conjugation breakdown table */}
                      {activeTenseData.conjugations.length > 0 && (
                        <div className="mb-6">
                          <h4 className="text-xs font-black text-slate-800 tracking-widest uppercase mb-3">Խոնարհման Աղյուսակ (Conjugación)</h4>
                          <div className="border border-[#ebd0bc] rounded-2xl overflow-hidden shadow-sm overflow-x-auto">
                            <table className="min-w-[450px] w-full text-left border-collapse">
                              <thead>
                                <tr className="bg-[#fffdfc] text-[#5c3e21] border-b border-[#ebd0bc]/80 text-xs font-bold">
                                  <th className="p-3">Անձ (Pronoun)</th>
                                  <th className="p-3">Բայաձև + Gerundio</th>
                                  <th className="p-3 text-right">Լսել</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-[#ebd0bc]/60 text-sm bg-white">
                                {activeTenseData.conjugations.map((row, idx) => (
                                  <tr key={idx} className="hover:bg-orange-50/10 transition-colors">
                                    <td className="p-3 font-semibold text-slate-500 font-mono">{row.pronoun}</td>
                                    <td className="p-3 font-black font-mono text-[#3a1900] text-base">{row.form}</td>
                                    <td className="p-3 text-right">
                                      <button
                                        onClick={() => playSpeech(row.form)}
                                        className={`p-1.5 text-orange-600 rounded-lg hover:bg-orange-50/60 transition-colors ${currentlyPlayingText === row.form ? 'bg-orange-100/50' : ''}`}
                                        title="Արտասանել"
                                      >
                                        <Volume2 className="w-4 h-4" />
                                      </button>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Example Sentences layout */}
                    <div className="bg-white border border-[#ebd0bc] p-6 rounded-3xl shadow-sm">
                      <div className="flex items-center justify-between border-b border-orange-100 pb-3 mb-4">
                        <h4 className="text-sm font-black text-[#4d1f00] uppercase tracking-wider">
                          Օրինակներ և Նախադասություններ (Ejemplos)
                        </h4>
                        <span className="text-xs font-black bg-orange-50 border border-[#ebd0bc]/40 text-orange-900 px-2.5 py-0.5 rounded-full">
                          {activeTenseData.examples.length} օրինակ
                        </span>
                      </div>

                      <div className="space-y-3.5">
                        {activeTenseData.examples.map((ex, idx) => (
                          <div 
                            key={idx} 
                            className="p-4 bg-orange-55/10 bg-[#fffefc] hover:bg-orange-50/20 border border-[#ebd0bc]/50 rounded-2xl flex items-start justify-between transition-all"
                          >
                            <div className="flex-1">
                              <div className="flex items-center gap-2">
                                <span className="bg-orange-950 text-white text-[9px] px-1.5 py-0.5 rounded font-mono font-black">ES</span>
                                <p className="font-extrabold text-slate-900 font-mono text-base tracking-wide select-all">{ex.spanish}</p>
                              </div>
                              <div className="flex items-center gap-2 mt-1.5">
                                <span className="bg-orange-100 text-orange-900 text-[9px] px-1.5 py-0.5 rounded font-black">AM</span>
                                <p className="text-sm text-slate-700 font-bold select-text">{ex.armenian}</p>
                              </div>
                            </div>
                            <button
                              onClick={() => playSpeech(ex.spanish)}
                              className={`p-2 ml-4 rounded-xl text-orange-600 bg-white border border-[#ebd0bc]/40 hover:bg-orange-50 hover:border-orange-200 shadow-sm transition-all shrink-0 ${
                                currentlyPlayingText === ex.spanish ? 'ring-2 ring-orange-500 scale-95' : ''
                              }`}
                              title="Լսել արտասանությունը"
                            >
                              <Volume2 className="w-4.5 h-4.5 text-orange-600" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* TAB 3: COMPARISONS, TRAVELING, QUESTIONS */}
          {activeTab === 'comparisons' && (
            <motion.div
              key="comparisons"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="space-y-8"
            >
              {/* Estaba vs Estuve Specific explanation page */}
              <div className="bg-white border border-[#ebd0bc] p-6 rounded-3xl shadow-sm">
                <div className="flex justify-between items-start border-b border-orange-100 pb-3 mb-4">
                  <div>
                    <h3 className="text-lg font-black text-[#4d1f00] flex items-center gap-2">
                      <Info className="w-5 h-5 text-orange-600" />
                      {differenceEstarSection.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5 font-semibold">Ամենահաճախ շփոթեցնող թեմաներից մեկը անցյալում գերունդիումի օգտագործման ժամանակ:</p>
                  </div>
                  <button
                    onClick={() => toggleLessonCompleted('basics_estaba_estuve')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black transition-all ${
                      completedLessons.includes('basics_estaba_estuve')
                        ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
                        : 'bg-orange-50 text-slate-600 border border-[#ebd0bc] hover:bg-orange-100/50'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {completedLessons.includes('basics_estaba_estuve') ? 'Յուրացված է' : 'Նշել որպես յուրացված'}
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                  {differenceEstarSection.sections.map((sect, i) => (
                    <div key={i} className="bg-[#fffdfa] border border-[#ebd0bc] p-5 rounded-2xl flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] font-black bg-orange-950 text-white px-2 py-1 rounded font-mono">
                          {sect.formula}
                        </span>
                        <h4 className="font-extrabold text-[#4d1f00] mt-3 text-base leading-snug">
                          {sect.subtitle}
                        </h4>
                        <p className="text-sm text-slate-600 mt-2 font-semibold italic bg-white border border-stone-100 rounded p-2.5">
                          {sect.explanation}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-orange-100 flex justify-between items-center bg-white p-3 rounded-xl border border-[#ebd0bc]/35">
                        <div>
                          <p className="font-black text-[#4d1f00] font-mono text-base">{sect.exampleEs}</p>
                          <p className="text-xs text-slate-500 mt-0.5">{sect.exampleArm}</p>
                        </div>
                        <button
                          onClick={() => playSpeech(sect.exampleEs)}
                          className="p-1.5 text-orange-600 hover:bg-orange-55 border border-[#ebd0bc]/20 rounded-full transition-all"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Comparative Same Verb Conjugations */}
              <div className="bg-white border border-[#ebd0bc] p-6 rounded-3xl shadow-sm">
                <div className="flex justify-between items-start border-b border-orange-100 pb-3 mb-4">
                  <div>
                    <h3 className="text-lg font-black text-[#4d1f00] flex items-center gap-2">
                      <Languages className="w-5 h-5 text-orange-600" />
                      Համեմատական օրինակներ նույն բայով
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5 font-semibold">Տեսեք, թե ինչպես է փոխվում նույն բայի իմաստը տարբեր կառուցվածքների դեպքում (Բայ՝ estudiar español)։</p>
                  </div>
                  <button
                    onClick={() => toggleLessonCompleted('basics_comparison_same_verb')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black transition-all ${
                      completedLessons.includes('basics_comparison_same_verb')
                        ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
                        : 'bg-orange-50 text-slate-600 border border-[#ebd0bc] hover:bg-orange-100/30'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {completedLessons.includes('basics_comparison_same_verb') ? 'Յուրացված է' : 'Նշել որպես յուրացված'}
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Present tense section */}
                  <div className="border border-[#ebd0bc] rounded-2xl p-4 bg-[#fffdfa]">
                    <h4 className="font-extrabold text-[#4d1f00] border-b border-orange-100 pb-2 mb-3 text-sm uppercase tracking-wider flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 bg-orange-600 rounded-full inline-block" />
                      Presente (Ներկա)
                    </h4>
                    <div className="space-y-4">
                      {comparisonExamplesSameVerb.map((ex, idx) => (
                        <div key={idx} className="text-xs">
                          <span className="font-black text-slate-400 font-mono uppercase block text-[9px]">{ex.tense}</span>
                          <p className="font-black text-slate-900 font-mono text-sm mt-0.5 flex justify-between items-center bg-white p-2 rounded border border-[#ebd0bc]/20">
                            <span>{ex.spanish}</span>
                            <button onClick={() => playSpeech(ex.spanish)} className="p-0.5 text-orange-600 hover:bg-orange-55 border border-[#ebd0bc]/30 rounded"><Volume2 className="w-3.5 h-3.5" /></button>
                          </p>
                          <p className="text-slate-600 mt-0.5 italic font-medium">{ex.armenian}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Past tense section */}
                  <div className="border border-[#ebd0bc] rounded-2xl p-4 bg-[#fffdfa]">
                    <h4 className="font-extrabold text-[#4d1f00] border-b border-orange-100 pb-2 mb-3 text-sm uppercase tracking-wider flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 bg-[#4d1f00] rounded-full inline-block" />
                      Antiguo (Անցյալ)
                    </h4>
                    <div className="space-y-4">
                      {comparisonPastSameVerb.map((ex, idx) => (
                        <div key={idx} className="text-xs">
                          <span className="font-black text-slate-400 font-mono uppercase block text-[9px]">{ex.structure}</span>
                          <p className="font-black text-slate-900 font-mono text-sm mt-0.5 flex justify-between items-center bg-white p-2 rounded border border-[#ebd0bc]/20">
                            <span>{ex.spanish}</span>
                            <button onClick={() => playSpeech(ex.spanish)} className="p-0.5 text-orange-600 hover:bg-orange-55 border border-[#ebd0bc]/20 rounded"><Volume2 className="w-3.5 h-3.5" /></button>
                          </p>
                          <p className="text-slate-600 mt-0.5 italic font-medium">{ex.armenian}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Future tense section */}
                  <div className="border border-[#ebd0bc] rounded-2xl p-4 bg-[#fffdfa]">
                    <h4 className="font-extrabold text-[#4d1f00] border-b border-orange-100 pb-2 mb-3 text-sm uppercase tracking-wider flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 bg-amber-500 rounded-full inline-block" />
                      Futuro (Ապառնի)
                    </h4>
                    <div className="space-y-4">
                      {comparisonFutureSameVerb.map((ex, idx) => (
                        <div key={idx} className="text-xs">
                          <span className="font-black text-slate-400 font-mono uppercase block text-[9px]">{ex.structure}</span>
                          <p className="font-black text-slate-900 font-mono text-sm mt-0.5 flex justify-between items-center bg-white p-2 rounded border border-[#ebd0bc]/20">
                            <span>{ex.spanish}</span>
                            <button onClick={() => playSpeech(ex.spanish)} className="p-0.5 text-orange-600 hover:bg-orange-55 border border-[#ebd0bc]/20 rounded"><Volume2 className="w-3.5 h-3.5" /></button>
                          </p>
                          <p className="text-slate-600 mt-0.5 italic font-medium">{ex.armenian}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Bento cards: Travels, Questions, Negatives */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Travel topics */}
                <div className="bg-white border border-[#ebd0bc] p-5 rounded-3xl shadow-sm">
                  <h4 className="font-black text-[#4d1f00] border-b border-orange-100 pb-2 mb-3 text-sm uppercase tracking-wider flex items-center justify-between">
                    <span>Ճամփորդության Թեմայով</span>
                    <span className="text-[9px] bg-orange-950 text-white font-black px-2 py-0.5 rounded font-mono">Maleta & Taxi</span>
                  </h4>
                  <div className="space-y-3.5 max-h-[380px] overflow-y-auto pr-1">
                    {travelExamples.map((ex, idx) => (
                      <div key={idx} className="bg-[#fffdfb] p-2.5 rounded-xl border border-[#ebd0bc]/30 text-xs">
                        <div className="flex justify-between items-start gap-2">
                          <p className="font-black text-slate-900 font-mono select-all text-sm leading-tight">{ex.spanish}</p>
                          <button onClick={() => playSpeech(ex.spanish)} className="text-orange-600 p-0.5 hover:bg-orange-50 border border-[#ebd0bc]/20 rounded shrink-0"><Volume2 className="w-3.5 h-3.5" /></button>
                        </div>
                        <p className="text-slate-600 mt-1 select-text leading-tight">{ex.armenian}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Questions */}
                <div className="bg-white border border-[#ebd0bc] p-5 rounded-3xl shadow-sm">
                  <h4 className="font-black text-[#4d1f00] border-b border-orange-100 pb-2 mb-3 text-sm uppercase tracking-wider flex items-center justify-between">
                    <span>Հարցեր (Preguntas)</span>
                    <span className="text-[9px] bg-amber-100 text-amber-900 font-black px-2 py-0.5 rounded font-mono">¿Qué haces?</span>
                  </h4>
                  <div className="space-y-3.5 max-h-[380px] overflow-y-auto pr-1">
                    {questionExamples.map((ex, idx) => (
                      <div key={idx} className="bg-[#fffdfb] p-2.5 rounded-xl border border-[#ebd0bc]/30 text-xs">
                        <div className="flex justify-between items-start gap-2">
                          <p className="font-black text-slate-900 font-mono select-all text-sm leading-tight">{ex.spanish}</p>
                          <button onClick={() => playSpeech(ex.spanish)} className="text-orange-600 p-0.5 hover:bg-orange-50 border border-[#ebd0bc]/20 rounded shrink-0"><Volume2 className="w-3.5 h-3.5" /></button>
                        </div>
                        <p className="text-slate-600 mt-1 select-text leading-tight">{ex.armenian}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Negatives */}
                <div className="bg-white border border-[#ebd0bc] p-5 rounded-3xl shadow-sm">
                  <h4 className="font-black text-[#4d1f00] border-b border-orange-100 pb-2 mb-3 text-sm uppercase tracking-wider flex items-center justify-between">
                    <span>Ժխտական Օրինակներ</span>
                    <span className="text-[9px] bg-orange-100 text-orange-900 font-black px-2 py-0.5 rounded font-mono">Negativas</span>
                  </h4>
                  <div className="space-y-3.5 max-h-[380px] overflow-y-auto pr-1">
                    {negativeExamples.map((ex, idx) => (
                      <div key={idx} className="bg-[#fffdfb] p-2.5 rounded-xl border border-[#ebd0bc]/30 text-xs">
                        <div className="flex justify-between items-start gap-2">
                          <p className="font-black text-slate-900 font-mono select-all text-sm leading-tight">{ex.spanish}</p>
                          <button onClick={() => playSpeech(ex.spanish)} className="text-orange-600 p-0.5 hover:bg-orange-50 border border-[#ebd0bc]/20 rounded shrink-0"><Volume2 className="w-3.5 h-3.5" /></button>
                        </div>
                        <p className="text-slate-600 mt-1 select-text leading-tight">{ex.armenian}</p>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Summary Cheat Sheet card */}
              <div className="bg-[#fffdfa] border border-[#ebd0bc] p-6 rounded-3xl shadow-sm">
                <div className="flex justify-between items-start border-b border-orange-100 pb-3 mb-4">
                  <div>
                    <h3 className="text-lg font-black text-[#4d1f00] flex items-center gap-2">
                      <BookOpenCheck className="w-5 h-5 text-orange-600" />
                      Ամփոփիչ ուղեցույց (Cheat Sheet)
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">Ամենակարևոր կետերի արագ ամփոփիչ աղյուսակը:</p>
                  </div>
                  <button
                    onClick={() => toggleLessonCompleted('basics_cheat_sheet_summary')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black transition-all ${
                      completedLessons.includes('basics_cheat_sheet_summary')
                        ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
                        : 'bg-white text-slate-600 border border-[#ebd0bc] hover:bg-orange-50/50'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {completedLessons.includes('basics_cheat_sheet_summary') ? 'Յուրացված է' : 'Նշել որպես յուրացված'}
                  </button>
                </div>

                <div className="border border-[#ebd0bc]/80 rounded-2xl overflow-hidden shadow-sm bg-white overflow-x-auto">
                  <table className="min-w-[650px] w-full text-left border-collapse text-xs md:text-sm">
                    <thead>
                      <tr className="bg-orange-50/40 text-[#4d1f00] border-b border-[#ebd0bc] text-xs font-bold uppercase tracking-wider">
                        <th className="p-3">Կառուցվածք</th>
                        <th className="p-3">Իմաստ (Հայերեն)</th>
                        <th className="p-3">Օրինակ</th>
                        <th className="p-3">Հայերեն իմաստով</th>
                        <th className="p-3 text-right">Լսել</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#ebd0bc]/40">
                      {shortSummaryTable.map((row, idx) => (
                        <tr key={idx} className="hover:bg-orange-50/10 transition-colors bg-white">
                          <td className="p-3 font-mono font-bold text-orange-700">{row.structure}</td>
                          <td className="p-3 font-semibold text-slate-800">{row.meaning}</td>
                          <td className="p-3 font-mono font-bold text-[#3a1900]">{row.example}</td>
                          <td className="p-3 text-slate-600 font-medium italic">{row.translation}</td>
                          <td className="p-3 text-right">
                            <button
                              onClick={() => playSpeech(row.example)}
                              className="p-1 px-2.5 bg-orange-50 border border-orange-200/50 text-orange-600 rounded-lg hover:bg-orange-100/60 font-bold"
                            >
                              <Volume2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </motion.div>
          )}

          {/* TAB 4: INTERACTIVE STRUCTURAL BUILDER AND SANDBOX */}
          {activeTab === 'sandbox' && (
            <motion.div
              key="sandbox"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8"
            >
              {/* Dynamic Gerundio builder */}
              <div className="bg-white border border-[#ebd0bc] p-6 rounded-3xl shadow-sm flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-[#4d1f00] border-b border-orange-100 pb-3 mb-4 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-orange-500" />
                    Gerundio Բաղադրիչ (Form Conjugator Generator)
                  </h3>
                  <p className="text-xs text-gray-500 font-semibold leading-relaxed mb-6">
                    Մուտքագրե՛ք ցանկացած իսպաներեն բայի սկզբնաձևը (Infinitive), և համակարգը` ավտոմատ կիրառելով բոլոր քերականական կանոնները (ներառյալ անկանոն երևույթները)` կկազմի դրա Gerundio ձևը:
                  </p>

                  <div className="space-y-4">
                    <div>
                      <label className="text-xs font-bold text-[#5c3e21] uppercase block mb-1">Բայ (Infinitive)</label>
                      <input
                        type="text"
                        placeholder="Օրինակ՝ hablar, comer, vivir, leer, escribir, dormir..."
                        value={builderInfinitive}
                        onChange={handleBuilderChange}
                        className="w-full bg-orange-50/20 border border-[#ebd0bc] rounded-xl px-4 py-2.5 text-base font-mono focus:outline-none focus:ring-2 focus:ring-orange-500"
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      {(['-ar', '-er', '-ir'] as const).map((ending) => (
                        <button
                          key={ending}
                          type="button"
                          onClick={() => setBuilderEnding(ending)}
                          className={`py-1.5 rounded-lg text-xs font-bold border transition-all ${
                            builderEnding === ending
                              ? 'bg-amber-100 text-amber-900 border-amber-300 shadow-sm'
                              : 'bg-white text-gray-500 border-gray-200 hover:bg-orange-50/30'
                          }`}
                        >
                          {ending} բայեր
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 bg-amber-50/40 border border-amber-100/70 p-5 rounded-xl text-center">
                  <span className="text-[10px] font-bold text-gray-400 block uppercase tracking-widest leading-none mb-1">Ստացված Gerundio-ն</span>
                  {builderResult ? (
                    <div className="flex flex-col items-center justify-center gap-2 mt-2">
                      <div className="flex items-center gap-2.5">
                        <span className="text-2xl font-mono font-extrabold text-[#3a1900] select-all tracking-wider">{builderResult}</span>
                        <button 
                          onClick={() => playSpeech(builderResult)} 
                          className="p-1.5 bg-orange-500 rounded-lg hover:bg-orange-600 text-white shadow"
                          title="Լսել արտասանությունը"
                        >
                          <Volume2 className="w-4 h-4 inline" />
                        </button>
                      </div>
                      <p className="text-[11px] text-slate-500 font-bold italic mt-1">hablar → hablando, comer → comiendo, vivir → viviendo կանոններով</p>
                    </div>
                  ) : (
                    <p className="text-sm text-gray-400 italic py-2 font-semibold">Մուտքագրեք բայը արդյունքը տեսնելու համար</p>
                  )}
                </div>
              </div>

              {/* Comparative Multi-struct simulator */}
              <div className="bg-white border border-[#ebd0bc] p-6 rounded-3xl shadow-sm flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-[#4d1f00] border-b border-orange-100 pb-3 mb-4 flex items-center gap-2">
                    <Languages className="w-5 h-5 text-orange-500" />
                    Իմաստային Փոխարկիչ
                  </h3>
                  <p className="text-xs text-gray-500 font-semibold leading-relaxed mb-6 font-sans">
                    Փորձեք փոխարկել նույն նախադասությունը 4 տարբեր կառույցներում: Ընտրեք բայը, նշեք ժամանակը և տեսեք, թե ինչպես է փոխվում նախադասության իմաստը:
                  </p>

                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs font-bold text-slate-400 uppercase block mb-1">Ընտրեք Բայը</label>
                        <select 
                          value={sandboxVerb}
                          onChange={(e) => setSandboxVerb(e.target.value)}
                          className="w-full bg-orange-50/20 border border-[#ebd0bc] rounded-lg px-2 py-2 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-orange-500"
                        >
                          <option value="estudiar español">estudiar español (սովորել)</option>
                          <option value="preparar la maleta">preparar la maleta (ճամպրուկ պատրաստել)</option>
                          <option value="esperar el taxi">esperar el taxi (տաքսի սպասել)</option>
                          <option value="trabajar juntos">trabajar juntos (միասին աշխատել)</option>
                          <option value="vivir en Armenia">vivir en Armenia (ապրել Հայաստանում)</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-xs font-bold text-slate-400 uppercase block mb-1">Տևողություն / Ժամանակ</label>
                        <select 
                          value={sandboxTime}
                          onChange={(e) => setSandboxTime(e.target.value)}
                          className="w-full bg-orange-50/20 border border-[#ebd0bc] rounded-lg px-2 py-2 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-orange-500"
                        >
                          <option value="dos años">dos años (2 տարի)</option>
                          <option value="una hora">una hora (1 ժամ)</option>
                          <option value="tres meses">tres meses (3 ամիս)</option>
                          <option value="veinte minutos">veinte minutos (20 րոպե)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-400 uppercase block mb-1.5">Ընտրեք Կառույցը</label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {(['estar', 'seguir', 'llevar', 'ir'] as const).map((struct) => (
                          <button
                            key={struct}
                            type="button"
                            onClick={() => setSandboxSelection(struct)}
                            className={`py-2 rounded-lg text-xs font-black border transition-all ${
                              sandboxSelection === struct
                                ? 'bg-orange-600 text-white border-transparent shadow-sm'
                                : 'bg-white text-gray-600 border-[#ebd0bc] hover:bg-orange-50/10'
                            }`}
                          >
                            {struct}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* sandbox sentence display */}
                <div className="mt-8 bg-orange-50/10 border border-orange-100/60 p-5 rounded-xl">
                  {sandboxSelection === 'estar' && (
                    <div>
                      <span className="text-[10px] font-bold text-orange-700 bg-orange-100 px-2 py-0.5 rounded-full uppercase tracking-wider">Estar (Presente)</span>
                      <p className="font-mono text-lg font-extrabold text-[#3a1900] mt-2 select-all flex items-center justify-between">
                        <span>Estoy {sandboxVerb.replace('estudiar', 'estudiando').replace('preparar', 'preparando').replace('esperar', 'esperando').replace('trabajar', 'trabajando').replace('vivir', 'viviendo')}.</span>
                        <button onClick={() => playSpeech(`Estoy ${sandboxVerb.replace('estudiar', 'estudiando').replace('preparar', 'preparando').replace('esperar', 'esperando').replace('trabajar', 'trabajando').replace('vivir', 'viviendo')}`)} className="p-1 bg-white border border-orange-200 rounded text-orange-600"><Volume2 className="w-4 h-4" /></button>
                      </p>
                      <p className="text-sm text-gray-700 mt-1 italic font-semibold">
                        Հայերեն՝ «Ես հիմա {sandboxVerb === 'estudiar español' ? 'իսպաներեն եմ սովորում' : sandboxVerb === 'preparar la maleta' ? 'ճամպրուկն եմ պատրաստում' : sandboxVerb === 'esperar el taxi' ? 'սպասում եմ տաքսիին' : sandboxVerb === 'trabajar juntos' ? 'աշխատում եմ միասին' : 'ապրում եմ Հայաստանում'}»։
                      </p>
                      <p className="text-xs text-amber-950 mt-2 bg-amber-50 p-2 rounded border border-amber-100 font-bold">
                        <strong>Շեշտը՝</strong> Գործողությունը կատարվում է հենց հիմա, խոսելու պահին:
                      </p>
                    </div>
                  )}

                  {sandboxSelection === 'seguir' && (
                    <div>
                      <span className="text-[10px] font-bold bg-amber-100 text-amber-900 px-2 py-0.5 rounded-full uppercase tracking-wider">Seguir (Presente)</span>
                      <p className="font-mono text-lg font-extrabold text-[#3a1900] mt-2 select-all flex items-center justify-between">
                        <span>Sigo {sandboxVerb.replace('estudiar', 'estudiando').replace('preparar', 'preparando').replace('esperar', 'esperando').replace('trabajar', 'trabajando').replace('vivir', 'viviendo')}.</span>
                        <button onClick={() => playSpeech(`Sigo ${sandboxVerb.replace('estudiar', 'estudiando').replace('preparar', 'preparando').replace('esperar', 'esperando').replace('trabajar', 'trabajando').replace('vivir', 'viviendo')}`)} className="p-1 bg-white border border-orange-200 rounded text-orange-600"><Volume2 className="w-4 h-4" /></button>
                      </p>
                      <p className="text-sm text-gray-700 mt-1 italic font-semibold">
                        Հայերեն՝ «Ես շարունակում եմ {sandboxVerb === 'estudiar español' ? 'իսպաներեն սովորել' : sandboxVerb === 'preparar la maleta' ? 'պատրաստել ճամպրուկը' : sandboxVerb === 'esperar el taxi' ? 'սպասել տաքսիին' : sandboxVerb === 'trabajar juntos' ? 'աշխատել միասին' : 'ապրել Հայաստանում'} (դեռ անում եմ)»։
                      </p>
                      <p className="text-xs text-amber-950 mt-2 bg-amber-50 p-2 rounded border border-amber-100 font-bold">
                        <strong>Շեշտը՝</strong> Գործողությունը սկսվել է նախկինում և դեռ շարունակվում է, չի դադարել:
                      </p>
                    </div>
                  )}

                  {sandboxSelection === 'llevar' && (
                    <div>
                      <span className="text-[10px] font-bold bg-rose-100 text-rose-905 text-rose-800 px-2 py-0.5 rounded-full uppercase tracking-wider">Llevar (Presente)</span>
                      <p className="font-mono text-lg font-extrabold text-[#3a1900] mt-2 select-all flex items-center justify-between">
                        <span>Llevo {sandboxTime} {sandboxVerb.replace('estudiar', 'estudiando').replace('preparar', 'preparando').replace('esperar', 'esperando').replace('trabajar', 'trabajando').replace('vivir', 'viviendo')}.</span>
                        <button onClick={() => playSpeech(`Llevo ${sandboxTime} ${sandboxVerb.replace('estudiar', 'estudiando').replace('preparar', 'preparando').replace('esperar', 'esperando').replace('trabajar', 'trabajando').replace('vivir', 'viviendo')}`)} className="p-1 bg-white border border-orange-200 rounded text-orange-600"><Volume2 className="w-4 h-4" /></button>
                      </p>
                      <p className="text-sm text-gray-700 mt-1 italic font-semibold">
                        Հայերեն՝ «Արդեն {sandboxTime === 'dos años' ? 'երկու տարի' : sandboxTime === 'una hora' ? 'մեկ ժամ' : sandboxTime === 'tres meses' ? 'երեք ամիս' : 'քսան րոպե'} է, ինչ {sandboxVerb === 'estudiar español' ? 'իսպաներեն եմ սովորում' : sandboxVerb === 'preparar la maleta' ? 'ճամպրուկն եմ պատրաստում' : sandboxVerb === 'esperar el taxi' ? 'սպասում եմ տաքսիին' : sandboxVerb === 'trabajar juntos' ? 'աշխատում եմ միասին' : 'ապրում եմ Հայաստանում'}»։
                      </p>
                      <p className="text-xs text-amber-950 mt-2 bg-amber-50 p-2 rounded border border-amber-100 font-bold">
                        <strong>Շեշտը՝</strong> Գործողության կոնկրետ տևողությունը նախկինից մինչև ներկա պահը:
                      </p>
                    </div>
                  )}

                  {sandboxSelection === 'ir' && (
                    <div>
                      <span className="text-[10px] font-bold bg-green-100 text-green-905 text-green-800 px-2 py-0.5 rounded-full uppercase tracking-wider">Ir (Presente)</span>
                      <p className="font-mono text-lg font-extrabold text-[#3a1900] mt-2 select-all flex items-center justify-between">
                        <span>Voy {sandboxVerb.replace('estudiar', 'aprendiendo').replace('preparar', 'preparando').replace('esperar', 'esperando').replace('trabajar', 'trabajando').replace('vivir', 'viviendo')}.</span>
                        <button onClick={() => playSpeech(`Voy ${sandboxVerb.replace('estudiar', 'aprendiendo').replace('preparar', 'preparando').replace('esperar', 'esperando').replace('trabajar', 'trabajando').replace('vivir', 'viviendo')}`)} className="p-1 bg-white border border-orange-200 rounded text-orange-600"><Volume2 className="w-4 h-4" /></button>
                      </p>
                      <p className="text-sm text-gray-700 mt-1 italic font-semibold">
                        Հայերեն՝ «Ես աստիճանաբար / կամաց-կամաց {sandboxVerb === 'estudiar español' ? 'սովորում եմ' : sandboxVerb === 'preparar la maleta' ? 'պատրաստում եմ ճամպրուկը' : sandboxVerb === 'esperar el taxi' ? 'սպասում եմ տաքսիին' : sandboxVerb === 'trabajar juntos' ? 'իրականացնում եմ աշխատանքը' : 'ճանաչում/յուրացնում եմ ապրելը'}»։
                      </p>
                      <p className="text-xs text-amber-950 mt-2 bg-amber-50 p-2 rounded border border-amber-100 font-bold">
                        <strong>Շեշտը՝</strong> Գործողության զարգացումը աստիճանաբար, քայլ առ քայլ:
                      </p>
                    </div>
                  )}
                </div>
              </div>

            </motion.div>
          )}

          {/* TAB 5: INTERACTIVE QUIZ & SCOREBOARD */}
          {activeTab === 'quiz' && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="max-w-2xl mx-auto"
            >
              {quizFinished ? (
                <div className="bg-white border-2 border-[#ebd0bc] p-8 rounded-3xl shadow-lg text-center space-y-6">
                  <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto text-orange-600">
                    <Award className="w-12 h-12" />
                  </div>
                  
                  <div>
                    <h2 className="text-2xl font-extrabold text-[#3a1900]">Քննությունն ավարտվեց:</h2>
                    <p className="text-sm text-gray-500 font-semibold mt-1">Բարի աշխատանք: Դուք հաջողությամբ անցաք Գերունդիումի թեստը:</p>
                  </div>

                  <div className="bg-orange-50/50 border border-orange-200/50 rounded-2xl p-6 inline-block min-w-[200px]">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block leading-none mb-1">Ձեր Արդյունքը</span>
                    <span className="text-4xl font-extrabold text-orange-600 font-mono">
                      {quizScore} <span className="text-gray-400 text-lg">/ {quizQuestions.length}</span>
                    </span>
                    <p className="text-xs font-black text-orange-850 mt-2 block uppercase">
                      {quizScore === quizQuestions.length ? '¡Excelente! Անթերի է' : quizScore >= Math.round(quizQuestions.length * 0.8) ? '¡Magnífico! Գերազանց' : quizScore >= Math.round(quizQuestions.length * 0.5) ? '¡Bien hecho! Լավ է' : 'Փորձեք նորից'}
                    </p>
                  </div>

                  <div className="pt-4 flex gap-3 justify-center">
                    <button
                      onClick={restartQuiz}
                      className="px-5 py-3 rounded-xl bg-[#3a1900] hover:bg-[#200e00] text-white font-bold text-sm transition-colors flex items-center gap-2 shadow"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Անցնել նորից
                    </button>
                    <button
                      onClick={() => setActiveTab('basics')}
                      className="px-5 py-3 rounded-xl bg-orange-100 hover:bg-orange-200 text-orange-900 border border-orange-200 font-bold text-sm transition-colors"
                    >
                      Վերադառնալ դասագրքին
                    </button>
                  </div>
                </div>
              ) : (
                /* Main Quiz Interface */
                <div className="bg-white border border-[#ebd0bc] p-6 rounded-3xl shadow-sm space-y-6">
                  
                  {/* Progress Header */}
                  <div className="flex items-center justify-between border-b border-[#ebd0bc]/50 pb-3">
                    <div>
                      <span className="text-xs font-bold text-orange-600 uppercase tracking-wider block font-sans">Ինտերակտիվ Քննություն</span>
                      <h3 className="text-lg font-bold text-[#4d1f00]">Հարց {currentQuestionIndex + 1} / {quizQuestions.length}</h3>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] font-bold text-gray-400 uppercase block leading-none mb-1">Ճիշտ կատարված</span>
                      <p className="text-sm font-bold text-emerald-600 font-mono">{quizScore} ճիշտ</p>
                    </div>
                  </div>

                  {/* Progress slide indicator */}
                  <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                    <div 
                      className="bg-orange-600 h-full transition-all duration-300"
                      style={{ width: `${((currentQuestionIndex) / quizQuestions.length) * 100}%` }}
                    />
                  </div>

                  {/* Question block */}
                  <div className="space-y-4 pt-2">
                    <div className="bg-amber-50/40 border border-amber-100 p-4 rounded-xl">
                      <span className="text-[10px] font-bold text-amber-800 uppercase tracking-widest block mb-0.5 font-sans">Հրահանգ</span>
                      <p className="text-sm font-bold text-amber-950 leading-relaxed font-sans">{quizQuestions[currentQuestionIndex].instruction}</p>
                    </div>

                    {/* Spanish sentence template needing insert */}
                    <div className="bg-[#fffdf9] border border-orange-100 p-6 rounded-xl text-center relative">
                      <span className="text-[10px] font-bold text-gray-400 block uppercase tracking-widest leading-none mb-1">Իսպաներեն Նախադասությունը</span>
                      <p className="font-mono text-xl font-extrabold text-[#3a1900] tracking-wide mt-2">
                        {quizQuestions[currentQuestionIndex].spanishTemplate}
                      </p>
                      
                      <div className="flex items-center justify-center gap-2 mt-4 text-[#8c3200] bg-orange-50/50 border border-orange-150 py-2 px-3 rounded-lg max-w-sm mx-auto">
                        <span className="text-xs font-bold font-serif">Հայերեն՝</span>
                        <p className="text-xs font-semibold">{quizQuestions[currentQuestionIndex].translationHint}</p>
                      </div>
                    </div>

                    {/* Selection answers or fill in blanks box depending on type */}
                    {quizQuestions[currentQuestionIndex].type === 'fill-blank' ? (
                      <div>
                        <label className="text-xs font-bold text-[#5c3e21] uppercase block mb-1">Մուտքագրեք պատասխանը (Spanish word)</label>
                        <input
                          type="text"
                          placeholder="Գրեք ճիշտ բառը իսպաներենով..."
                          value={userAnswerInput}
                          disabled={submittedAnswers[currentQuestionIndex]}
                          onChange={(e) => setUserAnswerInput(e.target.value)}
                          className="w-full bg-orange-50/20 border border-[#ebd0bc] rounded-xl px-4 py-3 text-base font-mono focus:outline-none focus:ring-2 focus:ring-orange-500"
                        />
                      </div>
                    ) : (
                      /* Selection options */
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {quizQuestions[currentQuestionIndex].options.map((option, idx) => {
                          const isSelected = selectedAnswers[currentQuestionIndex] === option;
                          const isSubmitted = submittedAnswers[currentQuestionIndex];
                          const isCorrect = option === quizQuestions[currentQuestionIndex].correctAnswer;
                          
                          let btnClass = 'bg-white border-[#ebd0bc] hover:bg-orange-50/30 text-[#3a1900]';
                          if (isSelected) {
                            btnClass = 'bg-orange-50 border-orange-400 ring-2 ring-orange-500 text-orange-950 font-bold';
                          }
                          if (isSubmitted) {
                            if (isCorrect) {
                              btnClass = 'bg-green-100 border-green-400 text-green-950 font-bold';
                            } else if (isSelected) {
                              btnClass = 'bg-red-100 border-red-400 text-red-950 font-bold';
                            } else {
                              btnClass = 'bg-gray-55 border-gray-200 text-gray-400 cursor-not-allowed';
                            }
                          }

                          return (
                            <button
                              key={idx}
                              type="button"
                              disabled={isSubmitted}
                              onClick={() => handleAnswerClick(option)}
                              className={`p-3.5 rounded-xl border text-left font-mono font-bold text-sm transition-all flex items-center justify-between ${btnClass}`}
                            >
                              <span>{option}</span>
                              {isSubmitted && isCorrect && <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 ml-2" />}
                              {isSubmitted && isSelected && !isCorrect && <XCircle className="w-4 h-4 text-red-600 shrink-0 ml-2" />}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Submit validation actions */}
                  <div className="pt-4 border-t border-[#ebd0bc]/50 flex justify-between items-center gap-4">
                    {submittedAnswers[currentQuestionIndex] ? (
                      /* Highlight response correctness */
                      <div className="flex items-center gap-2">
                        {((quizQuestions[currentQuestionIndex].type === 'fill-blank' && userAnswerInput.trim().toLowerCase() === quizQuestions[currentQuestionIndex].correctAnswer.toLowerCase()) || 
                          (quizQuestions[currentQuestionIndex].type !== 'fill-blank' && selectedAnswers[currentQuestionIndex] === quizQuestions[currentQuestionIndex].correctAnswer)) ? (
                          <span className="text-xs font-bold text-green-800 bg-green-100 border border-green-200 px-3 py-1.5 rounded-lg flex items-center gap-1 font-sans">
                            <CheckCircle2 className="w-3.5 h-3.5 animate-bounce text-green-600" /> Ճիշտ է: ¡Excelente!
                          </span>
                        ) : (
                          <span className="text-xs font-bold text-red-800 bg-red-105 bg-red-100 border border-red-200 px-3 py-1.5 rounded-lg flex items-center gap-1 font-sans">
                            <XCircle className="w-3.5 h-3.5 text-red-600" /> Սխալ է: Ճիշտ պատասխանն է՝ <strong className="font-mono">{quizQuestions[currentQuestionIndex].correctAnswer}</strong>
                          </span>
                        )}
                      </div>
                    ) : (
                      <div className="text-xs text-gray-400 italic font-sans font-semibold">Համոզվեք, որ պատասխանել եք վավերացնելուց առաջ։</div>
                    )}

                    <div className="flex gap-2">
                      {!submittedAnswers[currentQuestionIndex] ? (
                        <button
                          type="button"
                          onClick={submitAnswer}
                          disabled={
                            (quizQuestions[currentQuestionIndex].type === 'fill-blank' && !userAnswerInput.trim()) ||
                            (quizQuestions[currentQuestionIndex].type !== 'fill-blank' && !selectedAnswers[currentQuestionIndex])
                          }
                          className="px-5 py-2.5 rounded-xl font-bold text-xs bg-orange-600 hover:bg-orange-700 disabled:bg-gray-100 disabled:text-gray-400 disabled:border-transparent text-white transition-colors cursor-pointer"
                        >
                          Ստուգել
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={nextQuestion}
                          className="px-5 py-2.5 rounded-xl font-bold text-xs bg-[#3a1900] hover:bg-[#200e00] text-white transition-colors flex items-center gap-1 cursor-pointer"
                        >
                          {currentQuestionIndex < quizQuestions.length - 1 ? 'Հաջորդ հարցը' : 'Ավարտել թեստը'}
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                </div>
              )}
            </motion.div>
          )}

        </AnimatePresence>

        {/* Global Footer element */}
        <footer className="mt-16 pt-8 border-t border-[#ebd0bc] text-center text-xs text-[#5c3e21]/60 font-semibold space-y-1">
          <p>© 2026 Իսպաներենի ինտերակտիվ դասագիրք (Gerundio) - Կարևոր կառուցվածքներ</p>
          <p>Բովանդակությունը համապատասխանում է իսպաներենի քերականական ակադեմիական ծրագրին:</p>
        </footer>

      </div>
    </div>
  );
}
