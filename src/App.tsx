import React, { useState, useEffect, useRef } from 'react';
import { Play, Phone, PhoneCall, ArrowRight, ExternalLink, MessageSquare, BookOpen, User, Star, Briefcase, FileText, Maximize2, Minimize2, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- 自定义动画与样式的注入 ---
const customStyles = `
  .font-handwriting {
    font-family: 'Noto Serif SC', 'LXGW WenKai', serif;
    letter-spacing: 2px;
    font-weight: 600;
  }

  @keyframes gradientXY {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }

  .animate-bg-gradient {
    background-size: 400% 400%;
    animation: gradientXY 15s ease infinite;
  }

  @keyframes jumpChar {
    0%, 100% { transform: translateY(0); color: inherit; }
    50% { transform: translateY(-8px); color: var(--color-natural-olive); }
  }

  .jumping-text span {
    display: inline-block;
    animation: jumpChar 1.5s infinite;
  }

  .custom-scrollbar::-webkit-scrollbar {
    width: 4px;
  }
  .custom-scrollbar::-webkit-scrollbar-track {
    background: transparent;
  }
  .custom-scrollbar::-webkit-scrollbar-thumb {
    background: #d1d5db;
    border-radius: 10px;
  }

  /* 隐藏滚动条但保留功能 */
  .custom-scrollbar-hide::-webkit-scrollbar {
    display: none;
  }
  .custom-scrollbar-hide {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
`;

const dialogues = [
  { text: `在法嘉的第一天，我在和Ruby老师的对话中再一次<hl>清晰地认识自己</hl>。老师很温柔，温柔中带着<hl>超然的智慧</hl>，这种智慧是阅历世间无数积淀出来的从容不迫。老师问我："美琪，来，我们聊一聊上次在相勉课堂你提到的困惑吧。"`, speaker: 'macie' },
  { text: "我想起来我和Ruby老师<hl>初次见面</hl>的相勉课堂。在此我引用一下我在4月18日写下的日记：", speaker: 'macie' },
  { text: `于是今天，我看到本科、硕士、博士，甚至导师，在不同人生阶段有着相似或不同的困扰，我时不时抽离出来去分析在座的各位，到底是经历过什么，一张脸上才会写着"故事"二字，年轻人的痛苦到底是自己的无病呻吟还是这个社会生病了。\n\n柏老师说，<hl>人生所有的痛苦，除了病痛，都是意识的、头脑产生的。</hl>\n我们会痛，是因为我们在思考，我们焦虑，是因为我们在对比，而往往对比又是向上看而不是向下看，是向好看而不是向坏看。20世纪初的年轻人怎么会预料到有两场足以毁灭整个世界的大战。21世纪的年轻人活在人们所说的经济阵痛期，而<hl>社会的螺旋式发展的重担分摊到每个人身上却是个体的悲剧。</hl>\n\n当经过系统性的传统教育的年轻人迈进社会，尤其是深受优绩主义之害的高校人，仿佛活在学历诅咒中，<hl>脱不下的孔乙己长衫成了枷锁</hl>，当一个普通家庭的全部寄托在一个大学生身上，我们想脱也脱不掉，如果不走向相对地最好，那就是对不起几代人的托举，我们仿佛一辈子都活在愧疚当中。\n\n我每次看到都市中身着污泥的农民工，我都会无比难过，我知道他们是一些人的爸爸，也可能是我的爸爸。而我的爸爸此时此刻就在干同样的事情，而我除了沉湎于过去和幻想光鲜的未来，什么实际产出都没有。<hl>我到底要为谁而活？</hl>如果步子迈得太大，就会扯了蛋；如果迈得太小，又怕父母无法等待太久。\n\n一份体面的红圈所或者大所的工作，薪资还算不错，但是我要牺牲一生最美好的时光，看不到下午三四点的阳光，只为求得三四十岁可能拥有的话语权，而正如朱克哥说的："我好不容易赢得了吃披萨比赛，结果奖品还是披萨"。一份普通的工作，无法维系自身生活开支，更不用说对父母和爷爷辈老人的赡养。头部高校循规蹈矩准备走体制内的路径貌似能弥补以上的缺憾，但是我在那可怕的安逸中一眼望到了人生的尽头，虽然我仍然相信这是这个时代最好的选择，但社会世俗期待的幸福模板不是我的幸福模板，<hl>鹰是无法一直被圈在动物园中的。</hl>`, speaker: 'macie' },
  { text: `但是我坐在办公室，没有说出上面的话。我咧着嘴笑着跟老师说："说来有趣，我已经没有烦恼了😆。因为在我来法嘉之前去星瀚拿到实习offer了，是<hl>法律科技方向</hl>的。"`, speaker: 'macie' },
  { text: "Ruby老师笑着说，所以你的焦虑本质上是<hl>生存焦虑</hl>啊。", speaker: 'ruby' },
  { text: "于是在Ruby老师的引导下，我开始讲起我的职业的畅想，是AI For Law 还是 Law For AI，是优先选择大平台得到title还是去小所接触核心业务，是在传统法律行业深耕细作还是转行到护不死的AI产品经理......当然积累了经验之后的我是要追求创业的！", speaker: 'macie' },
  { text: "在我激情澎湃地讲完自己的天马行空的畅想和纠结，Ruby老师得到一个结论：<link>我的Personality比我的简历更加吸引人！</link>\n（我之后将把这句话放在简历页眉页脚以争取与HR老师面谈的机会😆）", speaker: 'ruby' },
  { text: "Ruby老师结合我的personality和家庭情况，娓娓道来我所提到的所有路径选择各自的优缺点，我也了解到真实的世界和自己在井底所幻想的情况是不一样的。所以我决定，<hl>了解一件事最好的行为就是去做它！</hl>绝知此事要躬行。虽然垂类大模型春天已过，我还是希望走入交叉领域，了解业务需求的同时去思考创业的可能性。", speaker: 'macie' }
];

// --- 丰富版打字机 ---
const FormattedTypewriter = ({ text, onComplete, skipTypewriter = false }: { text: string, onComplete?: () => void, skipTypewriter?: boolean }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const tokens = React.useMemo(() => {
    const result: { type: 'text' | 'hl' | 'link', content: string }[] = [];
    const regex = /(<hl>.*?<\/hl>|<link>.*?<\/link>)/g;
    const parts = text.split(regex);
    
    parts.forEach(part => {
      if (part.startsWith('<hl>')) {
        result.push({ type: 'hl', content: part.replace(/<\/?hl>/g, '') });
      } else if (part.startsWith('<link>')) {
        result.push({ type: 'link', content: part.replace(/<\/?link>/g, '') });
      } else if (part) {
        result.push({ type: 'text', content: part });
      }
    });
    return result;
  }, [text]);

  const fullPlainText = tokens.map(t => t.content).join('');

  useEffect(() => {
    if (skipTypewriter) {
      setCurrentIndex(fullPlainText.length);
      // Wait a frame to ensure completion state is sent if needed, 
      // but avoid calling onComplete during mount if it causes a loop.
    } else {
      setCurrentIndex(0);
    }
  }, [text, skipTypewriter, fullPlainText.length]);

  useEffect(() => {
    if (skipTypewriter) {
      // If we are skipping, we should just ensure onComplete is eventually recognized 
      // but if we call it here immediately it might cause double-triggering.
      return;
    }
    if (currentIndex < fullPlainText.length) {
      const timeout = setTimeout(() => {
        setCurrentIndex(prev => prev + 1);
      }, 25);
      return () => clearTimeout(timeout);
    } else if (currentIndex === fullPlainText.length && currentIndex > 0) {
      const timer = setTimeout(() => {
        onComplete?.();
      }, 50); // Small delay to avoid batching issues with the flash
      return () => clearTimeout(timer);
    }
  }, [currentIndex, fullPlainText, skipTypewriter, onComplete]);

  let charCount = 0;
  return (
    <span>
      {tokens.map((token, i) => {
        const tokenLength = token.content.length;
        const visibleFromToken = Math.max(0, Math.min(tokenLength, currentIndex - charCount));
        charCount += tokenLength;
        if (visibleFromToken <= 0) return null;
        const content = token.content.substring(0, visibleFromToken);
        if (token.type === 'hl') return <strong key={i} className="text-natural-olive underline decoration-2 underline-offset-4">{content}</strong>;
        if (token.type === 'link') return <a key={i} href="https://macie-tang-portfolio.pages.dev" target="_blank" rel="noreferrer" className="text-natural-olive font-bold underline hover:opacity-70 transition-opacity">{content}</a>;
        return <span key={i}>{content}</span>;
      })}
    </span>
  );
};

// --- 静态格式化文本 (用于已完成的行) ---
const StaticFormattedText = ({ text }: { text: string }) => {
  const tokens = React.useMemo(() => {
    const result: { type: 'text' | 'hl' | 'link', content: string }[] = [];
    const regex = /(<hl>.*?<\/hl>|<link>.*?<\/link>)/g;
    const parts = text.split(regex);
    
    parts.forEach(part => {
      if (part.startsWith('<hl>')) {
        result.push({ type: 'hl', content: part.replace(/<\/?hl>/g, '') });
      } else if (part.startsWith('<link>')) {
        result.push({ type: 'link', content: part.replace(/<\/?link>/g, '') });
      } else if (part) {
        result.push({ type: 'text', content: part });
      }
    });
    return result;
  }, [text]);

  return (
    <>
      {tokens.map((token, i) => {
        if (token.type === 'hl') return <strong key={i} className="text-natural-olive underline decoration-2 underline-offset-4">{token.content}</strong>;
        if (token.type === 'link') return <a key={i} href="https://macie-tang-portfolio.pages.dev" target="_blank" rel="noreferrer" className="text-natural-olive font-bold underline hover:opacity-70 transition-opacity">{token.content}</a>;
        return <span key={i}>{token.content}</span>;
      })}
    </>
  );
};

// --- 日记逐行打字机 ---
const DiaryTypewriter = ({ text, onComplete, skipTypewriter = false }: { text: string, onComplete?: () => void, skipTypewriter?: boolean }) => {
  const lines = text.split('\n');
  const [currentLineIndex, setCurrentLineIndex] = useState(0);

  useEffect(() => {
    if (skipTypewriter) {
      setCurrentLineIndex(lines.length);
      // Let it handle completion through state sync
    } else {
      setCurrentLineIndex(0);
    }
  }, [text, skipTypewriter, lines.length]);

  // 处理空行的自动跳转
  useEffect(() => {
    if (skipTypewriter) return;
    if (currentLineIndex < lines.length && lines[currentLineIndex].trim() === '') {
      const timer = setTimeout(() => {
        if (currentLineIndex < lines.length - 1) {
          setCurrentLineIndex(prev => prev + 1);
        } else {
          onComplete?.();
        }
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [currentLineIndex, lines, skipTypewriter, onComplete]);

  return (
    <div className="space-y-4">
      {lines.map((line, i) => {
        if (i > currentLineIndex) return null;
        
        if (i < currentLineIndex) {
          if (line.trim() === '') return <div key={i} className="h-2" />;
          return (
            <p key={i} className="leading-relaxed opacity-60 font-serif italic">
              <StaticFormattedText text={line} />
            </p>
          );
        }
        
        if (line.trim() === '') return <div key={i} className="h-2" />;

        return (
          <p key={i} className="leading-relaxed font-serif italic text-natural-ink">
            <FormattedTypewriter 
              text={line} 
              skipTypewriter={skipTypewriter}
              onComplete={() => {
                if (currentLineIndex < lines.length - 1) {
                  setTimeout(() => {
                    setCurrentLineIndex(prev => prev + 1);
                  }, 400);
                } else {
                  onComplete?.();
                }
              }} 
            />
          </p>
        );
      })}
    </div>
  );
};

const SectionWrapper = ({ children, id }: { children: React.ReactNode, id?: string }) => (
  <motion.div
    id={id}
    className="scroll-mt-32"
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.8, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

export default function App() {
  const [currentPage, setCurrentPage] = useState('landing'); // 'landing' | 'main'
  
  useEffect(() => {
    // 预加载关键资源
    const images = ['/assets/macie_avatar.jpeg', '/assets/ruby_avatar.jpg'];
    images.forEach(src => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  return (
    <>
      <style>{customStyles}</style>
      <div className="min-h-screen text-gray-800 font-sans selection:bg-purple-200">
        <AnimatePresence mode="wait">
          {currentPage === 'landing' ? (
            <motion.div
              key="landing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <LandingPage onEnter={() => setCurrentPage('main')} />
            </motion.div>
          ) : (
            <motion.div
              key="main"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <MainJourney onGoHome={() => setCurrentPage('landing')} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}

// --- 首页：相勉课堂 ---
function LandingPage({ onEnter }: { onEnter: () => void }) {
  return (
    <div id="landing-page" className="min-h-screen w-full flex flex-col items-center justify-center p-6 bg-natural-bone relative overflow-auto">
      {/* 装饰光斑 */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-natural-olive rounded-full mix-blend-multiply filter blur-3xl opacity-50"
      />
      <motion.div 
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear", delay: 5 }}
        className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-natural-sand rounded-full mix-blend-multiply filter blur-3xl opacity-50"
      />

      <div className="max-w-4xl w-full flex flex-col items-center z-10 space-y-12 py-12">
        {/* 照片墙 */}
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1 }}
          className="w-full max-w-5xl"
        >
          <div className="flex gap-8 overflow-x-auto snap-x snap-mandatory pb-10 px-4 md:px-0 custom-scrollbar-hide scroll-smooth">
            {/* 照片 1：相勉大合照 */}
            <div className="flex-shrink-0 w-[85vw] md:w-[800px] snap-center">
              <div className="relative group rounded-3xl overflow-hidden shadow-2xl border-8 border-white p-2 bg-white h-[350px] md:h-[450px]">
                <img 
                  id="group-photo"
                  src="/assets/group_photo.jpg" 
                  alt="相勉课堂大合照" 
                  className="w-full h-full object-cover rounded-2xl transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-natural-ink/40 via-transparent to-transparent flex items-end p-6">
                  <span className="bg-white/95 px-4 py-2 text-sm md:text-base font-serif italic text-natural-olive shadow-md rounded-sm">相勉课堂 • 2026 Summer</span>
                </div>
              </div>
            </div>

            {/* 照片 2：赵老师餐叙合照 */}
            <div className="flex-shrink-0 w-[85vw] md:w-[800px] snap-center">
              <div className="relative group rounded-3xl overflow-hidden shadow-2xl border-8 border-white p-2 bg-white h-[350px] md:h-[450px]">
                <img 
                  id="zhao-photo"
                  src="/assets/zhao_photo.jpg" 
                  alt="赵老师餐叙合照" 
                  className="w-full h-full object-cover rounded-2xl transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-natural-ink/40 via-transparent to-transparent flex items-end p-6">
                  <span className="bg-white/95 px-4 py-2 text-sm md:text-base font-serif italic text-natural-olive shadow-md rounded-sm">赵老师餐叙合照 • Moments</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex items-center justify-center gap-3 mt-2 opacity-30">
            <div className="w-1.5 h-1.5 rounded-full bg-natural-ink" />
            <div className="w-1.5 h-1.5 rounded-full bg-natural-stone" />
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold ml-2">Swipe to explore</span>
          </div>
        </motion.div>

        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="relative text-center px-4 md:px-12 py-8 bg-white/5 backdrop-blur-md rounded-[40px] w-full max-w-2xl border border-natural-stone/20"
        >
          <h2 className="font-handwriting text-6xl md:text-7xl text-zinc-900 mb-10 font-bold tracking-tight">我叫唐美琪</h2>
          
          <div className="grid grid-cols-2 gap-y-5 gap-x-10 text-left mb-12 font-handwriting text-xl md:text-2xl text-zinc-800/90 italic">
            <div className="flex items-center gap-2 group">
              <span className="w-2 h-2 rounded-full bg-natural-olive/40 group-hover:scale-125 transition-transform" />
              <span>复旦大学27届法硕</span>
            </div>
            <div className="flex items-center gap-2 group">
              <span className="w-2 h-2 rounded-full bg-natural-olive/40 group-hover:scale-125 transition-transform" />
              <span>本科计算机背景</span>
            </div>
            <div className="flex items-center gap-2 group">
              <span className="w-2 h-2 rounded-full bg-natural-olive/40 group-hover:scale-125 transition-transform" />
              <span>雅思裸考 7.5</span>
            </div>
            <div className="flex items-center gap-2 group">
              <span className="w-2 h-2 rounded-full bg-natural-olive/40 group-hover:scale-125 transition-transform" />
              <span>大英赛全国一等奖</span>
            </div>
            <div className="flex items-center gap-2 group">
              <span className="w-2 h-2 rounded-full bg-natural-olive/40 group-hover:scale-125 transition-transform" />
              <span>小语种自学选手</span>
            </div>
            <div className="flex items-center gap-2 group">
              <span className="w-2 h-2 rounded-full bg-natural-olive/40 group-hover:scale-125 transition-transform" />
              <span>AI工具拥护者</span>
            </div>
            <div className="flex items-center gap-2 group">
              <span className="w-2 h-2 rounded-full bg-natural-olive/40 group-hover:scale-125 transition-transform" />
              <span>ENFP 快乐小狗</span>
            </div>
            <div className="flex items-center gap-2 group">
              <span className="w-2 h-2 rounded-full bg-natural-olive/40 group-hover:scale-125 transition-transform" />
              <span>世界17国小小冒险家</span>
            </div>
          </div>

          <p className="font-handwriting text-2xl md:text-4xl text-natural-olive font-bold leading-relaxed tracking-wide space-y-2">
            <span className="block whitespace-nowrap">很高兴在相勉课堂遇见Ruby老师，</span>
            <span className="block whitespace-nowrap">成为我的斜杠青春又一个宝贵的"参考文献"～</span>
          </p>
        </motion.div>

        <motion.button 
          id="enter-btn"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onEnter}
          className="group relative px-16 py-7 bg-zinc-950 text-white rounded-full text-2xl font-sans font-black tracking-widest shadow-2xl hover:bg-natural-olive transition-all duration-300"
        >
          <div className="relative z-10 flex items-center gap-4">
            <span className="font-black">走进我的法嘉职场体验</span>
            <ArrowRight className="w-8 h-8 group-hover:translate-x-3 transition-transform" />
          </div>
        </motion.button>
      </div>
    </div>
  );
}

// --- 第二页：职场体验动态长页 ---
function MainJourney({ onGoHome }: { onGoHome: () => void }) {
  return (
    <div className="min-h-screen bg-natural-bone text-natural-ink pb-32">
      <header className="sticky top-0 w-full bg-natural-bone/80 backdrop-blur-md z-50 px-10 py-6 border-b border-natural-stone flex justify-between items-center">
        <div 
          onClick={onGoHome}
          className="flex items-center gap-4 cursor-pointer group hover:opacity-80 transition-all"
        >
          <div className="w-10 h-10 rounded-full bg-natural-olive flex items-center justify-center text-white font-serif italic text-xl group-hover:scale-110 transition-transform">M</div>
          <h1 className="text-lg font-serif font-semibold tracking-wide uppercase">Macie's Journey</h1>
        </div>
        <nav className="hidden md:flex gap-8 text-xs uppercase tracking-widest font-medium">
          <button 
            onClick={() => document.getElementById('dialogue-section')?.scrollIntoView({ behavior: 'smooth' })}
            className="opacity-60 hover:opacity-100 hover:text-natural-olive transition-all cursor-pointer outline-none"
          >
            Dialogue
          </button>
          <button 
            onClick={() => document.getElementById('phone-section')?.scrollIntoView({ behavior: 'smooth' })}
            className="opacity-60 hover:opacity-100 hover:text-natural-olive transition-all cursor-pointer outline-none"
          >
            Insights
          </button>
          <button 
            onClick={() => document.getElementById('tasks-section')?.scrollIntoView({ behavior: 'smooth' })}
            className="opacity-60 hover:opacity-100 hover:text-natural-olive transition-all cursor-pointer outline-none"
          >
            Tasks
          </button>
          <button 
            onClick={() => document.getElementById('red-section')?.scrollIntoView({ behavior: 'smooth' })}
            className="opacity-60 hover:opacity-100 hover:text-natural-olive transition-all cursor-pointer outline-none"
          >
            Social
          </button>
          <button 
            onClick={() => document.getElementById('portfolio-section')?.scrollIntoView({ behavior: 'smooth' })}
            className="opacity-60 hover:opacity-100 hover:text-natural-olive transition-all cursor-pointer outline-none"
          >
            Resume
          </button>
        </nav>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-16 space-y-40">
        <SectionWrapper id="dialogue-section">
          <Section1Dialogue />
        </SectionWrapper>
        <SectionWrapper id="phone-section">
          <Section2PhoneCall />
        </SectionWrapper>
        <SectionWrapper id="tasks-section">
          <Section3Tasks />
        </SectionWrapper>
        <SectionWrapper id="red-section">
          <Section4Masterclass />
        </SectionWrapper>
        <SectionWrapper id="portfolio-section">
          <Section5Portfolio />
        </SectionWrapper>
      </div>
    </div>
  );
}

// 版块一：NPC对话系统
function Section1Dialogue() {
  const [step, setStep] = useState(0);
  const [maxStep, setMaxStep] = useState(0);
  const [isTypingComplete, setIsTypingComplete] = useState(false);

  const handleNext = () => {
    if (step < dialogues.length - 1) {
      const nextStep = step + 1;
      setStep(nextStep);
      setMaxStep(prev => Math.max(prev, nextStep));
      setIsTypingComplete(false);
    }
  };

  const handlePrev = () => {
    if (step > 0) {
      setStep(prev => prev - 1);
      setIsTypingComplete(true); // Revisited steps should be marked as complete
    }
  };

  const currentSpeaker = dialogues[step].speaker;

  const handleTypewriterComplete = React.useCallback(() => {
    setIsTypingComplete(true);
  }, []);

  return (
    <div>
      <div className="flex items-center gap-4 mb-8">
        <div className="w-8 h-8 rounded-full bg-natural-stone flex items-center justify-center">
          <MessageSquare className="w-4 h-4 text-natural-olive" />
        </div>
        <h2 className="text-xs font-bold uppercase tracking-widest text-natural-olive">第一板块：在法嘉的深刻对话</h2>
      </div>

      <div className="bg-white p-6 md:p-12 rounded-[40px] shadow-sm border border-natural-stone relative flex flex-col min-h-[600px] transition-[height] duration-500 ease-in-out">
        {/* 背景装饰 */}
        <div className="absolute top-0 right-0 p-8 opacity-[0.03] select-none pointer-events-none">
          <MessageSquare className="w-48 h-48 text-natural-ink" />
        </div>

        <div className="flex-1 flex flex-col items-center justify-center text-center max-w-2xl mx-auto w-full py-6">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={step}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col items-center gap-6 w-full"
            >
              {/* 头像与名称 */}
              <div className="flex flex-col items-center gap-3">
                <div 
                  className={`w-20 h-20 rounded-full border-4 border-white shadow-lg overflow-hidden bg-white flex-shrink-0 ${currentSpeaker === 'ruby' ? 'ring-2 ring-natural-stone' : 'ring-2 ring-natural-sand'}`}
                >
                  <img 
                    src={currentSpeaker === 'ruby' ? "/assets/ruby_avatar.jpg" : "/assets/macie_avatar.jpeg"} 
                    alt={currentSpeaker} 
                    className="w-full h-full object-cover object-top" 
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      e.currentTarget.parentElement!.innerHTML = `<div class="w-full h-full flex items-center justify-center text-2xl font-bold italic text-natural-ink/30">${currentSpeaker === 'ruby' ? 'R' : 'M'}</div>`;
                    }}
                  />
                </div>
                <div className="text-center">
                  <span className="text-[10px] font-bold text-natural-ink uppercase tracking-wider">{currentSpeaker === 'ruby' ? 'Ruby 老师' : 'Macie (Me)'}</span>
                </div>
              </div>

              {/* 对话内容 - 保持高度稳定 */}
              <div className="w-full text-lg md:text-xl text-natural-ink leading-relaxed font-serif italic min-h-[340px] flex items-center justify-center custom-scrollbar">
                {step === 2 ? (
                  <div className="text-left w-full text-sm md:text-base not-italic font-sans py-4">
                    <DiaryTypewriter 
                      text={dialogues[step].text} 
                      skipTypewriter={step < maxStep}
                      onComplete={handleTypewriterComplete} 
                    />
                  </div>
                ) : (
                  <p className="max-w-xl text-center">
                    <FormattedTypewriter 
                      text={dialogues[step].text} 
                      skipTypewriter={step < maxStep}
                      onComplete={handleTypewriterComplete} 
                    />
                  </p>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-6 border-t border-natural-stone pt-8 mt-auto">
          <div className="flex gap-3">
            {dialogues.map((_, i) => (
              <div key={i} className={`h-1.5 rounded-full transition-all duration-700 ${i === step ? 'bg-natural-olive w-8' : i < step ? 'bg-natural-olive/30 w-4' : 'bg-natural-stone w-2'}`} />
            ))}
          </div>

          <div className="flex items-center gap-4">
            {step > 0 && (
              <button 
                onClick={handlePrev}
                className="flex items-center gap-2 px-6 py-3 rounded-full text-xs uppercase font-bold tracking-widest border border-natural-stone text-natural-ink hover:bg-natural-bone transition-all"
              >
                Previous
              </button>
            )}

            {step < dialogues.length - 1 && (
              <div className="min-w-[120px] flex justify-center">
                <AnimatePresence mode="wait">
                  {isTypingComplete ? (
                    <motion.button 
                      key="continue"
                      id="next-step-btn"
                      initial={{ opacity: 0, x: 5 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -5 }}
                      onClick={handleNext}
                      className="flex items-center gap-2 px-6 py-3 rounded-full text-xs uppercase font-bold tracking-widest border border-natural-stone text-natural-ink hover:bg-natural-bone transition-all"
                    >
                      Continue <ArrowRight className="w-3 h-3" />
                    </motion.button>
                  ) : (
                    <motion.div 
                      key="thinking"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-3 px-6 py-3 rounded-full border border-natural-stone/30 opacity-40"
                    >
                      <div className="flex gap-1.5">
                        {[0, 1, 2].map(i => (
                          <motion.div 
                            key={i}
                            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 1, 0.3] }}
                            transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
                            className="w-1.5 h-1.5 bg-natural-olive rounded-full"
                          />
                        ))}
                      </div>
                      <span className="text-xs font-bold uppercase tracking-widest text-natural-olive">Thinking</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            {step === dialogues.length - 1 && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-[10px] font-bold uppercase tracking-widest text-natural-olive/60 bg-natural-bone px-4 py-2 rounded-full border border-natural-stone"
              >
                Dialogue Concluded
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// 版块二：打电话模块
function Section2PhoneCall() {
  const [isConnected, setIsConnected] = useState(false);
  const [dots, setDots] = useState('...');

  useEffect(() => {
    let interval: any;
    if (isConnected) {
      interval = setInterval(() => {
        setDots(prev => (prev.length >= 3 ? '.' : prev + '.'));
      }, 500);
    } else {
      setDots('...');
    }
    return () => clearInterval(interval);
  }, [isConnected]);

  return (
    <div>
      <div className="flex items-center gap-4 mb-8">
        <div className="w-8 h-8 rounded-full bg-natural-stone flex items-center justify-center">
          <PhoneCall className="w-4 h-4 text-natural-olive" />
        </div>
        <h2 className="text-xs font-bold uppercase tracking-widest text-natural-olive">第二个板块：连线周老师</h2>
      </div>

      <div className="flex flex-col md:flex-row gap-12 items-start bg-white p-10 rounded-[40px] shadow-sm border border-natural-stone">
        {/* 左侧：手机模拟 */}
        <div id="phone-mock" className="w-[280px] h-[550px] bg-gray-900 rounded-[40px] p-2 shadow-2xl relative flex-shrink-0 border-4 border-gray-800 sticky top-24">
          <div className="h-8 w-full flex justify-between px-6 pt-4 absolute top-0 z-10">
            <span className="text-[10px] text-white">9:41</span>
            <div className="flex gap-1">
              <div className="w-3 h-3 rounded-full border border-white/30"></div>
              <div className="w-3 h-3 rounded-full bg-white/80"></div>
            </div>
          </div>
          
          <div className="w-full h-full bg-gradient-to-b from-gray-800 to-black rounded-[32px] overflow-hidden relative flex flex-col items-center justify-between py-12">
            <div className="flex flex-col items-center mt-8 space-y-4">
              <div className="w-24 h-24 bg-gray-700 rounded-full flex items-center justify-center border-2 border-gray-600 text-white text-3xl">
                <span>👩🏻‍🏫</span>
              </div>
              <div className="text-white text-center">
                <h3 className="text-2xl font-normal tracking-wider">周老师</h3>
                <p className="text-gray-400 mt-1 text-[10px] uppercase tracking-widest min-w-[120px]">
                  {isConnected ? (
                    <span className="inline-flex">正在通话{dots}</span>
                  ) : (
                    '法律科技探索者'
                  )}
                </p>
              </div>
            </div>

            {!isConnected ? (
              <div className="flex gap-12 w-full px-12 justify-center mb-8">
                <button className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center text-white hover:bg-red-600 transition shadow-lg shadow-red-500/40 outline-none">
                  <Phone className="w-8 h-8 rotate-[135deg]" />
                </button>
                <button 
                  id="call-accept-btn"
                  onClick={() => setIsConnected(true)}
                  className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center text-white hover:bg-green-600 transition shadow-lg shadow-green-500/40 animate-bounce outline-none"
                >
                  <Phone className="w-8 h-8" />
                </button>
              </div>
            ) : (
               <div className="mb-8 w-full flex justify-center">
                  <button 
                    id="call-end-btn"
                    onClick={() => setIsConnected(false)}
                    className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center text-white hover:bg-red-600 transition shadow-lg shadow-red-500/40 outline-none"
                  >
                    <Phone className="w-8 h-8 rotate-[135deg]" />
                  </button>
               </div>
            )}
          </div>
        </div>

        {/* 右侧：通话内容 */}
        <div className="flex-1">
          <AnimatePresence mode="wait">
            {isConnected ? (
              <motion.div 
                key="connected"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-8"
              >
                <div className="bg-natural-bone/30 p-6 md:p-8 rounded-[32px] border border-natural-stone/50 h-auto max-h-[550px] overflow-y-auto custom-scrollbar relative">
                  <div className="pb-4 mb-6 border-b border-natural-stone">
                    <h3 className="text-xl font-serif italic font-bold text-natural-olive flex items-center gap-2">
                       🎙️ 周老师的业务分享与深度启发
                    </h3>
                  </div>

                  <div className="space-y-8 text-natural-ink text-sm md:text-base leading-relaxed">
                    <div className="bg-white/50 p-6 rounded-2xl border border-natural-stone/30">
                      <h4 className="font-bold flex items-center gap-2 mb-4 text-xs tracking-widest uppercase opacity-60">01. 行业痛点与切入点</h4>
                      <p>这是一个敏捷的法律AI产品小团队，精准切中了当下的行业痛点：<span className="font-bold text-natural-olive underline decoration-natural-stone decoration-dotted">律师预算收缩、急需寻找第二增长曲线、打破认知边界</span>。其产品的核心使命在于解决用户的认知盲区。</p>
                    </div>

                    <div className="bg-white/50 p-6 rounded-2xl border border-natural-stone/30">
                      <h4 className="font-bold flex items-center gap-2 mb-4 text-xs tracking-widest uppercase opacity-60">02. 核心产品与商业模式</h4>
                      <ul className="list-disc list-inside space-y-3 opacity-80 font-serif italic text-sm">
                        <li>已实现：合同智能审查、知识助手。</li>
                        <li>商业模式：不仅是卖数据库，而是"找合作+带货+供应商"。</li>
                        <li>专家蒸馏 Skill：将名师书籍总结并输出。最终实现：<span className="text-natural-olive font-bold">知识开源 ——&gt; 知识赋利</span>。</li>
                      </ul>
                    </div>

                    <div className="bg-natural-bone p-8 rounded-3xl border border-natural-stone italic font-serif">
                       <span className="font-bold text-natural-olive not-italic block mb-3 uppercase text-[10px] tracking-widest opacity-60">My Deep Insights</span>
                       AI不会替代人，只会让聪明的人極大地提高效率。创业的核心路径：<strong className="text-natural-olive">找痛点摸需求识别用户意图 —— 利用专业知识和技术实现产品化 —— 做课程找投资发展壮大。</strong>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="disconnected"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full flex flex-col items-center justify-center text-natural-ink/40 italic font-serif py-32"
              >
                <div className="w-16 h-16 rounded-full border border-dashed border-natural-stone flex items-center justify-center mb-4">
                  <Phone className="w-6 h-6 opacity-20" />
                </div>
                <span>Waiting for connection...</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

// 版块三：实习实践
function Section3Tasks() {
  return (
    <div>
       <div className="flex items-center gap-4 mb-4">
        <div className="w-8 h-8 rounded-full bg-natural-stone flex items-center justify-center">
          <Briefcase className="w-4 h-4 text-natural-olive" />
        </div>
        <h2 className="text-xs font-bold uppercase tracking-widest text-natural-olive">第三个板块：实习实践</h2>
      </div>
      <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-natural-olive/40 mb-8 ml-12">全女团队，氛围轻快又高效！</p>

      <div className="grid md:grid-cols-2 gap-10">
        <div className="bg-white p-10 rounded-[40px] shadow-sm border border-natural-stone transition-all duration-300 hover:shadow-md md:col-span-2 overflow-hidden">
          <div className="flex items-center justify-between mb-6">
             <h3 className="text-xs font-black uppercase tracking-widest text-natural-ink">📌 任务一：抓取与信息萃取</h3>
             <Star className="text-natural-sand fill-current w-5 h-5"/>
          </div>
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="flex-1 space-y-6">
              <p className="text-sm font-serif italic text-natural-ink/60 leading-relaxed bg-natural-bone p-4 rounded-2xl border border-natural-stone">
                在各大律所公众号中搜索2026年全球经贸格局重构相关专业文章，并分析其对于公司合规的影响。
              </p>
              <p className="text-sm text-natural-ink leading-relaxed">
                我利用 <span className="font-bold text-natural-olive underline">workbuddy</span> 写了一个公众号文章抓取skill，概括总结内容，并通过添加严谨的约束条件使得输出无幻觉。
              </p>
              
              <div className="space-y-4">
                <h4 className="text-[10px] font-black uppercase tracking-widest text-natural-olive">研报摘要 (2026.04)</h4>
                <div className="text-xs text-natural-ink/70 space-y-3 font-serif line-clamp-6 hover:line-clamp-none cursor-pointer transition-all">
                  <p>2026年，全球经贸格局正经历深刻重构。美国方面，最高法院裁定IEEPA关税违宪，但随即启动了122临时关税等新态势。同时，美国对外投资限制规则（OIR/COINS法案）完成升级。</p>
                  <p>中国方面，密集发布《国务院关于产业链供应链安全的规定》（834号令）与《反外国不当域外管辖条例》（835号令），标志着中国反制制度的全面升级。</p>
                  <p>法务工作的核心议题，已从传统的"商业合规"全面升级为关乎企业生存与国家安全的"战略合规"。本报告归纳为三大核心主题：经贸摩擦应对、产业安全与反制、合规建设与出海指引。</p>
                </div>
              </div>
              
              <a 
                href="/assets/report_article.pdf" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-natural-olive hover:underline"
              >
                Read Full Report <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            
            <div className="lg:w-64 flex-shrink-0">
              <div className="group relative">
                <div className="aspect-[1/1.414] bg-natural-bone border border-natural-stone rounded-xl overflow-hidden shadow-sm relative transition-all duration-300 hover:shadow-md">
                  {/* Real PDF iframe for full document embedding */}
                  <iframe 
                    src="/assets/report_article.pdf#toolbar=0" 
                    className="w-full h-full border-none"
                    title="2026 经贸格局重构研报"
                  />
                  
                  {/* Security/Blocking fallback link */}
                  <div className="absolute inset-0 bg-natural-ink/5 pointer-events-none" />
                  
                  {/* Action overlay */}
                  <a 
                    href="/assets/report_article.pdf" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="absolute inset-x-0 bottom-0 py-3 bg-white/90 backdrop-blur-sm border-t border-natural-stone flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300"
                  >
                    <span className="text-[9px] font-black uppercase tracking-widest text-natural-ink">Full View</span>
                    <ExternalLink className="w-2.5 h-2.5 text-natural-olive" />
                  </a>
                </div>
                
                <div className="mt-3 flex items-center justify-between px-1">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-natural-olive rounded-full" />
                    <span className="text-[8px] font-bold uppercase tracking-widest text-natural-ink/40">PDF Embed Mode</span>
                  </div>
                  <FileText className="w-3 h-3 text-natural-stone" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-10 rounded-[40px] shadow-sm border border-natural-stone flex flex-col h-full transition-all duration-300 hover:shadow-md md:col-span-2">
          <div className="flex items-center justify-between mb-6">
             <h3 className="text-xs font-black uppercase tracking-widest text-natural-ink">📌 任务二：法务精英四力测评系统</h3>
             <div className="w-2 h-2 bg-natural-olive rounded-full"></div>
          </div>
          <p className="text-sm text-natural-ink leading-relaxed mb-8">
            通过集成 <span className="font-bold text-natural-olive underline">飞书多维表格</span> 与 Webhook，实现调研数据的实时流转与自动化存档。这款专为法务从业者设计的测评系统，可自动计算维度得分并生成可视化报告，助力职业能力规划。
          </p>
          
          <div className="mt-auto overflow-hidden rounded-3xl border border-natural-stone bg-natural-bone flex-1 min-h-[500px] relative transition-all duration-500">
             <div className="w-full h-full rounded-2xl overflow-hidden border border-natural-stone shadow-inner">
               <div className="h-8 bg-white flex items-center px-4 gap-2 border-b border-natural-stone">
                 <div className="w-2 h-2 rounded-full bg-red-400"></div>
                 <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
                 <div className="w-2 h-2 rounded-full bg-green-400"></div>
                 <span className="ml-4 text-[9px] font-bold text-natural-ink/30 tracking-widest uppercase">Lark Integration Interface</span>
               </div>
               <iframe 
                src="https://qcn9lk8o2ohu.aiforce.cloud/app/app_4k109w9ewcuhb" 
                className="w-full h-full border-0 pointer-events-auto" 
                title="飞书集成预览" 
               />
             </div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 flex items-center justify-center"
          >
            <a 
              href="https://qcn9lk8o2ohu.aiforce.cloud/app/app_4k109w9ewcuhb" 
              target="_blank" 
              rel="noreferrer"
              className="text-[9px] font-bold uppercase tracking-widest text-natural-olive hover:underline flex items-center gap-1.5"
            >
              Open in new tab for full screen <ExternalLink className="w-2.5 h-2.5" />
            </a>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

// 版块四：小红书分享
function Section4Masterclass() {
  const xhsLink = "http://xhslink.com/o/951i69BJl3h";

  return (
    <div>
       <div className="flex items-center gap-4 mb-8">
        <div className="w-8 h-8 rounded-full bg-natural-stone flex items-center justify-center">
          <BookOpen className="w-4 h-4 text-natural-olive" />
        </div>
        <h2 className="text-xs font-bold uppercase tracking-widest text-natural-olive">第四个板块：大师班与分享</h2>
      </div>

      <div className="bg-white p-10 rounded-[40px] shadow-sm border border-natural-stone flex flex-col h-full transition-all duration-300 hover:shadow-md">
        <div className="flex flex-col md:flex-row gap-10 items-center">
          {/* 左侧说明 */}
          <div className="flex-1 space-y-6">
            <h3 className="text-xl font-serif italic font-bold text-natural-ink leading-tight">
              法律人的人文关怀<br />
              <span className="text-natural-olive">在小红书记录成长</span>
            </h3>
            <p className="text-sm text-natural-ink/70 leading-relaxed">
              大师班的学习不仅仅是法律条文的积累，更是对职业身份与社会责任的深度思辨。我将这些细碎的闪光点记录在小红书，与大家一同探讨法律人的"孔乙己长衫"与职业边界。
            </p>
            
            <div className="pt-4 flex items-center gap-4">
              <a 
                href={xhsLink} 
                target="_blank" 
                rel="noreferrer" 
                className="bg-[#EE6723] text-white px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-transform flex items-center gap-2 shadow-lg shadow-[#EE6723]/20"
              >
                查看完整笔记 <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            
            <div className="flex items-start gap-3 p-4 bg-natural-bone/50 rounded-2xl border border-dashed border-natural-stone">
              <div className="w-1.5 h-1.5 rounded-full bg-[#EE6723] mt-1.5" />
              <p className="text-[10px] text-natural-ink/50 leading-relaxed font-medium">
                注：小红书页面因安全限制无法直接在网页内开启，点击右侧手机屏幕即可跳转至原帖查看。
              </p>
            </div>
          </div>

          {/* 右侧手机模拟器预览 */}
          <div className="w-full max-w-[320px] aspect-[9/16] bg-natural-bone rounded-[3.5rem] border-[8px] border-natural-stone shadow-2xl overflow-hidden relative group cursor-pointer">
            {/* 灵动岛/听筒区域模拟 */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-6 bg-natural-stone rounded-b-2xl z-40" />

            {/* 内容预览区 */}
            <div className="h-full overflow-y-auto bg-white custom-scrollbar-hide">
              {/* 图片区域 */}
              <div className="w-full aspect-[4/5] bg-natural-bone relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="法律专业封面" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-transparent" />
                <div className="absolute top-10 left-6 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[9px] font-black text-[#EE6723] tracking-widest shadow-sm">
                  NEW NOTE
                </div>
              </div>

              {/* 笔记详情页内容模拟 */}
              <div className="p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-natural-bone border border-natural-stone flex items-center justify-center text-[10px] font-bold italic text-natural-olive overflow-hidden">
                       <img src="/assets/macie_avatar.jpeg" alt="Avatar" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[10px] font-black text-natural-ink">Macie Tang</span>
                      <span className="text-[8px] text-natural-ink/40 font-medium">刚刚发布</span>
                    </div>
                  </div>
                  <button className="text-[9px] font-bold text-[#EE6723] border border-[#EE6723]/30 px-3 py-1 rounded-full">关注</button>
                </div>
                
                <h4 className="text-sm font-bold leading-relaxed text-natural-ink italic">一堂课打破我作为打工人的认知边界 ⚖️</h4>
                
                <div className="space-y-2">
                  <p className="text-[11px] text-natural-ink leading-relaxed">
                    1️⃣ 面试时，老板在想什么？我们总在A4纸上塞满"高大上"的项目经历，但无论怎么包装，这些久经职场的前辈们总能一眼看出我们的弱点。
                  </p>
                  <p className="text-[11px] text-natural-ink leading-relaxed">
                    不再为了孔乙己的长衫而束缚自己，去探索 AI + Law 的边界，去寻找那些不被定义的可能性...
                  </p>
                  <p className="text-[10px] text-[#2D5DA1] font-medium pt-1">
                    #法务成长 #职场碎碎念 #大师班心得
                  </p>
                </div>

                {/* 模拟互动状态 */}
                <div className="pt-6 border-t border-natural-bone/50 flex items-center justify-between">
                  <div className="flex gap-5">
                    <div className="flex items-center gap-1.5">
                      <Heart className="w-4 h-4 text-red-500 fill-current" />
                      <span className="text-[9px] font-bold text-natural-ink/60">521</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MessageSquare className="w-3.5 h-3.5 text-natural-ink/30" />
                      <span className="text-[9px] font-bold text-natural-ink/60">32</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Star className="w-3.5 h-3.5 text-natural-ink/30" />
                      <span className="text-[9px] font-bold text-natural-ink/60">88</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 叠加点击层效果 */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500 z-20" />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-30">
               <div className="bg-white/95 backdrop-blur-xl px-6 py-3 rounded-full border border-natural-stone shadow-2xl scale-90 group-hover:scale-100 transition-transform duration-500">
                 <span className="text-[10px] font-black text-[#EE6723] uppercase tracking-[0.2em]">Open Original Post</span>
               </div>
            </div>
            
            {/* 点击层 */}
            <a 
              href={xhsLink} 
              target="_blank" 
              rel="noreferrer" 
              className="absolute inset-0 z-40"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

// 版块五：个人网站
function Section5Portfolio() {
  return (
    <div className="text-center mt-20 relative">
      <h2 className="text-5xl font-black text-natural-ink mb-8 font-handwriting">经过老师启发，最终呈现的我：</h2>
      <motion.a 
        href="https://macie-tang-portfolio.pages.dev" 
        target="_blank" 
        rel="noreferrer" 
        className="inline-block relative group"
        whileHover={{ scale: 1.02 }}
      >
        <div className="absolute -inset-2 bg-natural-olive/10 rounded-[40px] blur-xl opacity-0 group-hover:opacity-100 transition duration-1000"></div>
        <div className="relative px-16 py-10 bg-white border border-natural-stone rounded-[40px] flex items-center justify-center space-x-10 hover:border-natural-olive transition-all duration-500">
          <div className="flex-shrink-0">
            <div className="w-20 h-20 bg-natural-bone rounded-2xl border border-natural-stone overflow-hidden shadow-sm flex items-center justify-center">
              <img 
                src="/assets/macie_avatar.jpeg" 
                alt="Macie Avatar" 
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.parentElement!.innerHTML = `<div class="w-full h-full flex items-center justify-center text-2xl font-bold italic text-natural-ink/30">M</div>`;
                }}
              />
            </div>
          </div>
          <div className="text-left">
            <span className="block text-[10px] uppercase tracking-[0.3em] font-bold text-natural-olive mb-1">点击查看我的简历</span>
            <span className="block text-2xl font-serif font-black text-natural-ink group-hover:translate-x-1 transition-transform">Visit Portfolio Website ↗</span>
          </div>
        </div>
      </motion.a>
    </div>
  );
}
