"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { getCategories, getPromptsByCategory, addPrompt, deletePrompt, updateCategory, deleteCategory, updatePromptTitle, updatePromptDetails, addCategory, type Category, type Prompt } from "@/lib/db";
import { uploadImage } from "@/lib/upload";
import { Check, Plus, ImageIcon, X, Copy, Search, MessageSquare, Send, Edit, Trash2, Home, Flame } from "lucide-react";

const formatDate = (isoString: string) => {
  return new Date(isoString).toLocaleDateString('tr-TR', { day: '2-digit', month: 'short', year: 'numeric' });
};

const GLADOS_WORDS = [
  { word: "WELCOME.", color: "text-red-500" },
  { word: "YOU", color: "text-blue-500" },
  { word: "ARE", color: "text-yellow-500" },
  { word: "IN", color: "text-green-500" },
  { word: "PROMPTVERSE", color: "text-purple-500" },
  { word: "RIGHT", color: "text-pink-500" },
  { word: "NOW.", color: "text-indigo-500" },
  { word: "PLEASE", color: "text-orange-500" },
  { word: "USE", color: "text-teal-500" },
  { word: "OUR", color: "text-cyan-500" },
  { word: "PROMPTS", color: "text-fuchsia-500" },
  { word: "TO", color: "text-rose-500" },
  { word: "MAKE", color: "text-lime-500" },
  { word: "YOURSELF", color: "text-sky-500" },
  { word: "HAPPY.", color: "text-emerald-500" },
];

const SPIDER_FONTS = [
  'sans-serif', 'serif', 'monospace', 
  'Impact, sans-serif', '"Comic Sans MS", cursive', 
  '"Courier New", monospace', '"Arial Black", sans-serif', 
  '"Times New Roman", serif'
];

const SPIDER_COLORS = [
  '#ffffff', '#ff003c', '#00e5ff', '#ffeb3b', '#cc00ff', '#39ff14'
];

function SpiderGlitchWord({ word, isHighlight = false }: { word: string, isHighlight?: boolean }) {
  const [glitching, setGlitching] = useState(false);
  const [charStyles, setCharStyles] = useState<any[]>(
    Array(word.length).fill({ fontFamily: 'sans-serif', color: 'white', transform: 'none', textShadow: 'none' })
  );

  useEffect(() => {
    let timeoutId: any;
    let intervalId: any;

    const triggerRandomGlitch = () => {
      setGlitching(true);
      let count = 0;
      const maxGlitches = 8 + Math.random() * 12; // Rastgele süre
      
      intervalId = setInterval(() => {
        setCharStyles(prev => prev.map((_, i) => {
          if (Math.random() > 0.2) {
            const isCrazy = isHighlight && Math.random() > 0.4;
            const hasColor = Math.random() > 0.3; // Bütün kelimeler renkli olabilir
            
            const color = hasColor ? SPIDER_COLORS[Math.floor(Math.random() * SPIDER_COLORS.length)] : 'white';
            const scale = isCrazy ? 1.5 + Math.random() * 1.5 : 1; // Çok daha büyük scale (3x'e kadar)
            const rot = isCrazy ? (Math.random() - 0.5) * 40 : 0;
            const tx = isCrazy ? (Math.random() - 0.5) * 15 : (Math.random() - 0.5) * 4;
            const ty = isCrazy ? (Math.random() - 0.5) * 15 : (Math.random() - 0.5) * 4;
            
            const shadowColor1 = SPIDER_COLORS[Math.floor(Math.random() * SPIDER_COLORS.length)];
            const shadowColor2 = SPIDER_COLORS[Math.floor(Math.random() * SPIDER_COLORS.length)];
            
            return {
              fontFamily: SPIDER_FONTS[Math.floor(Math.random() * SPIDER_FONTS.length)],
              color: color,
              transform: `scale(${scale}) rotate(${rot}deg) translate(${tx}px, ${ty}px)`,
              textShadow: hasColor ? `3px 3px 0px ${shadowColor1}, -3px -3px 0px ${shadowColor2}` : 'none'
            };
          }
          return { fontFamily: 'sans-serif', color: 'white', transform: 'none', textShadow: 'none' };
        }));
        
        count++;
        if (count > maxGlitches) {
          clearInterval(intervalId);
          setCharStyles(Array(word.length).fill({ fontFamily: 'sans-serif', color: 'white', transform: 'none', textShadow: 'none' }));
          setGlitching(false);
          timeoutId = setTimeout(triggerRandomGlitch, 1500 + Math.random() * 4000);
        }
      }, 60);
    };

    timeoutId = setTimeout(triggerRandomGlitch, Math.random() * 2000);
    
    return () => {
      clearTimeout(timeoutId);
      clearInterval(intervalId);
    };
  }, [word.length, isHighlight]);

  return (
    <span className={`inline-flex transition-transform duration-75 ease-in-out ${
      glitching && isHighlight ? 'mx-3 md:mx-6 z-[100]' : 'z-10'
    }`}>
      {word.split('').map((char, i) => (
        <span key={i} className="inline-block drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]" style={charStyles[i]}>
          {char}
        </span>
      ))}
    </span>
  );
}

function SpiderGlitchTitle() {
  return (
    <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter py-2 whitespace-nowrap flex items-center justify-center gap-3 md:gap-5">
      <SpiderGlitchWord word="ALTAY" />
      <SpiderGlitchWord word="MAMI" />
      <span className="flex">
        <SpiderGlitchWord word="PROMPT" isHighlight={true} />
        <SpiderGlitchWord word="VERSE" isHighlight={true} />
      </span>
    </h1>
  );
}

export default function ZenLightVault() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [prompts, setPrompts] = useState<Prompt[]>([]);
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);
  
  // Glados Intro State
  const [introIndex, setIntroIndex] = useState(0);

  // Category Editing
  const [editingCategoryId, setEditingCategoryId] = useState<string | null>(null);
  const [editCategoryName, setEditCategoryName] = useState("");

  // Prompt Title Editing
  const [editingPromptId, setEditingPromptId] = useState<string | null>(null);
  const [editPromptTitleText, setEditPromptTitleText] = useState("");

  // Full Prompt Editing
  const [editingFullPromptId, setEditingFullPromptId] = useState<string | null>(null);
  const [editPromptTitle, setEditPromptTitle] = useState("");
  const [editPromptText, setEditPromptText] = useState("");
  const [editPromptImage, setEditPromptImage] = useState<File | null>(null);
  const [editPromptImagePreview, setEditPromptImagePreview] = useState<string | null>(null);

  // Search
  const [searchQuery, setSearchQuery] = useState("");

  // Form State (Adding)
  const [isAddingPrompt, setIsAddingPrompt] = useState(false);
  const [newPromptTitle, setNewPromptTitle] = useState("");
  const [newPromptText, setNewPromptText] = useState("");
  const [newPromptImage, setNewPromptImage] = useState<File | null>(null);
  const [newPromptImagePreview, setNewPromptImagePreview] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [modalImage, setModalImage] = useState<string | null>(null);

  // Chat Bot State
  const [isBotOpen, setIsBotOpen] = useState(false);
  const [botInput, setBotInput] = useState("");
  const [showCommandMenu, setShowCommandMenu] = useState(false);
  const [selectedBotCategory, setSelectedBotCategory] = useState<Category | null>(null);
  const [botCommandMenuIndex, setBotCommandMenuIndex] = useState(0);

  const botInputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const editFileInputRef = useRef<HTMLInputElement>(null);
  const promptsScrollRef = useRef<HTMLDivElement>(null);
  const matrixCanvasRef = useRef<HTMLCanvasElement>(null);

  // Crystalline Matrix Rain Animation
  useEffect(() => {
    const canvas = matrixCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    const DOT_GAP = 22;
    const DOT_R = 4;
    const TAIL_LEN = 12;
    const COLORS = [
      [255, 51, 102], [255, 102, 51], [51, 204, 102],
      [51, 136, 255], [204, 51, 255], [255, 51, 102],
    ];

    let mouseX = -1000;
    let mouseY = -1000;
    let pmouseX = -1000;
    let pmouseY = -1000;
    let mouseVx = 0;
    let mouseVy = 0;

    function handleMouseMove(e: MouseEvent) {
      pmouseX = mouseX === -1000 ? e.clientX : mouseX;
      pmouseY = mouseY === -1000 ? e.clientY : mouseY;
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      // Calculate raw velocity
      mouseVx = mouseX - pmouseX;
      mouseVy = mouseY - pmouseY;
    }
    
    function handleMouseLeave() {
      mouseX = -1000;
      mouseY = -1000;
    }

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    function resize() {
      canvas!.width = window.innerWidth;
      canvas!.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const cols = Math.ceil(window.innerWidth / DOT_GAP) + 2;
    const rows = Math.ceil(window.innerHeight / DOT_GAP) + 2;

    // Each column has its own rain drop
    const drops = Array.from({ length: cols }, () => ({
      y: Math.random() * rows * 2 - rows, // start at random positions
      speed: 0.05 + Math.random() * 0.1, // Daha yavaş akış
      colorIdx: Math.floor(Math.random() * COLORS.length),
    }));

    function lerpColor(c1: number[], c2: number[], t: number) {
      return c1.map((v, i) => Math.round(v + (c2[i] - v) * t));
    }

    // Helper to draw a crystal/diamond shape
    function drawCrystal(cx: number, cy: number, r: number) {
      ctx!.moveTo(cx, cy - r * 1.5); // Taller top
      ctx!.lineTo(cx + r, cy);
      ctx!.lineTo(cx, cy + r * 1.5); // Taller bottom
      ctx!.lineTo(cx - r, cy);
      ctx!.closePath();
    }

    function draw() {
      ctx!.clearRect(0, 0, canvas!.width, canvas!.height);

      // Dampen mouse velocity smoothly over time
      mouseVx *= 0.85;
      mouseVy *= 0.85;

      for (let col = 0; col < cols; col++) {
        const drop = drops[col];
        const xBase = col * DOT_GAP;

        for (let row = 0; row < rows; row++) {
          const isOffset = row % 2 === 1;
          let x = xBase + (isOffset ? DOT_GAP / 2 : 0);
          let y = row * DOT_GAP;

          // Distance from the rain drop head
          const dist = drop.y - row;

          if (dist >= 0 && dist < TAIL_LEN) {
            
            // Mouse Interaction
            const dx = x - mouseX;
            const dy = y - mouseY;
            const distanceToMouse = Math.sqrt(dx * dx + dy * dy);
            const repelRadius = 250; // Büyütülmüş etki alanı
            
            let extraGlow = 0;

            if (distanceToMouse < repelRadius) {
              // Smooth falloff curve
              const force = Math.pow((repelRadius - distanceToMouse) / repelRadius, 1.5);
              
              // 1. Static Repulsion (Push away from cursor)
              const pushX = (dx / (distanceToMouse || 1)) * force * 50;
              const pushY = (dy / (distanceToMouse || 1)) * force * 50;
              
              // 2. Kinetic Drag (Follow mouse direction)
              const dragX = mouseVx * force * 1.8;
              const dragY = mouseVy * force * 1.8;

              x += pushX + dragX;
              y += pushY + dragY;
              
              extraGlow = force; // Light up when disturbed
            }

            const t = dist / TAIL_LEN;
            const baseAlpha = Math.max(0, (1 - t) * 0.6);
            const finalAlpha = Math.min(1, baseAlpha + extraGlow * 0.8);
            
            const c1 = COLORS[drop.colorIdx % COLORS.length];
            const c2 = COLORS[(drop.colorIdx + 1) % COLORS.length];
            const c = lerpColor(c1, c2, t);

            // Draw core crystal
            ctx!.beginPath();
            drawCrystal(x, y, DOT_R * (1 + extraGlow * 0.6));
            ctx!.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},${finalAlpha})`;
            ctx!.fill();

            // Draw outer glow
            if (dist < 2 || extraGlow > 0.3) {
              ctx!.beginPath();
              drawCrystal(x, y, (DOT_R + 4) * (1 + extraGlow * 0.8));
              ctx!.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},${(baseAlpha * 0.3) + extraGlow * 0.4})`;
              ctx!.fill();
            }
          }
        }

        // Move drop down
        drop.y += drop.speed;
        if (drop.y > rows + TAIL_LEN + 5) {
          drop.y = -Math.random() * 10;
          drop.speed = 0.05 + Math.random() * 0.1; // Daha yavaş akış
          drop.colorIdx = (drop.colorIdx + 1) % COLORS.length;
        }
      }

      animId = requestAnimationFrame(draw);
    }

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  useEffect(() => {
    getCategories().then(setCategories);
  }, []);

  // Glados Typewriter Effect
  useEffect(() => {
    if (!activeCategoryId && introIndex < GLADOS_WORDS.length) {
      const timer = setTimeout(() => {
        setIntroIndex(prev => prev + 1);
      }, 300); // 300ms per word
      return () => clearTimeout(timer);
    }
  }, [introIndex, activeCategoryId]);

  useEffect(() => {
    if (activeCategoryId) {
      getPromptsByCategory(activeCategoryId).then(data => {
        const sorted = data.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
        setPrompts(sorted);
        setIsAddingPrompt(false);
        setSearchQuery("");
      });
    } else {
      // Reset intro when returning to home
      setIntroIndex(0);
    }
  }, [activeCategoryId]);

  const handleCategoryRename = async (id: string) => {
    if (editCategoryName.trim()) {
      await updateCategory(id, editCategoryName);
      setCategories(categories.map(c => c.id === id ? { ...c, name: editCategoryName } : c));
    }
    setEditingCategoryId(null);
  };

  const handleDeleteCategory = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation(); // Prevent category selection
    if (confirm("Bu kategoriyi silmek istediğine emin misin? (İçindeki promptlar da silinebilir)")) {
      await deleteCategory(id);
      setCategories(categories.filter(c => c.id !== id));
      if (activeCategoryId === id) {
        setActiveCategoryId(null);
      }
    }
  };

  const handleAddNewCategory = async () => {
    const newCat = await addCategory("?");
    setCategories([...categories, newCat]);
    setEditingCategoryId(newCat.id);
    setEditCategoryName("?");
  };

  const handlePromptRename = async (id: string) => {
    if (editPromptTitleText.trim()) {
      await updatePromptTitle(id, editPromptTitleText);
      setPrompts(prompts.map(p => p.id === id ? { ...p, title: editPromptTitleText } : p));
    }
    setEditingPromptId(null);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>, isEdit: boolean = false) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (isEdit) {
          setEditPromptImage(file);
          setEditPromptImagePreview(reader.result as string);
        } else {
          setNewPromptImage(file);
          setNewPromptImagePreview(reader.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddPrompt = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeCategoryId || !newPromptTitle.trim() || !newPromptText.trim()) return;
    
    setIsUploading(true);
    let imageUrl = undefined;
    
    if (newPromptImage) {
      const formData = new FormData();
      formData.append('image', newPromptImage);
      imageUrl = await uploadImage(formData);
    }

    const p = await addPrompt(activeCategoryId, newPromptTitle, newPromptText, imageUrl);
    setPrompts([...prompts, p]);
    
    setNewPromptTitle("");
    setNewPromptText("");
    setNewPromptImage(null);
    setNewPromptImagePreview(null);
    setIsAddingPrompt(false);
    setIsUploading(false);

    setTimeout(() => {
      if (promptsScrollRef.current) {
        promptsScrollRef.current.scrollTop = promptsScrollRef.current.scrollHeight;
      }
    }, 100);
  };

  const handleUpdatePrompt = async (e: React.FormEvent, id: string) => {
    e.preventDefault();
    if (!editPromptTitle.trim() || !editPromptText.trim()) return;
    
    setIsUploading(true);
    let imageUrl = undefined;
    
    if (editPromptImage) {
      const formData = new FormData();
      formData.append('image', editPromptImage);
      imageUrl = await uploadImage(formData);
    }

    await updatePromptDetails(id, editPromptTitle, editPromptText, imageUrl);
    
    setPrompts(prompts.map(p => {
      if (p.id === id) {
        return {
          ...p,
          title: editPromptTitle,
          promptText: editPromptText,
          imageUrl: imageUrl || p.imageUrl 
        };
      }
      return p;
    }));
    
    setEditingFullPromptId(null);
    setIsUploading(false);
  };

  const handleDeletePrompt = async (id: string) => {
    if (confirm("Bu promptu silmek istediğine emin misin?")) {
      await deletePrompt(id);
      setPrompts(prompts.filter(p => p.id !== id));
    }
  };

  const openEditPrompt = (p: Prompt) => {
    setEditingFullPromptId(p.id);
    setEditPromptTitle(p.title);
    setEditPromptText(p.promptText);
    setEditPromptImagePreview(p.imageUrl || null);
    setEditPromptImage(null);
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const scrollToPrompt = (id: string) => {
    const element = document.getElementById(`prompt-${id}`);
    if (element && promptsScrollRef.current) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // --- BOT LOGIC ---
  const handleBotInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setBotInput(val);
    
    const lowerVal = val.toLowerCase();
    
    if (selectedBotCategory && lowerVal.startsWith(`/${selectedBotCategory.name.toLowerCase()} `)) {
      setShowCommandMenu(false);
      return;
    }

    if (val.startsWith("/")) {
      const query = val.slice(1).toLowerCase();
      const exactMatch = categories.find(c => query.startsWith(c.name.toLowerCase() + " "));
      
      if (exactMatch) {
        setSelectedBotCategory(exactMatch);
        setShowCommandMenu(false);
      } else {
        setSelectedBotCategory(null);
        if (val.includes(" ")) {
          setShowCommandMenu(false);
        } else {
          setShowCommandMenu(true);
          setBotCommandMenuIndex(0);
        }
      }
    } else {
      setShowCommandMenu(false);
      setSelectedBotCategory(null);
    }
  };

  const filteredBotCategories = categories.filter(c => {
    if (!botInput.startsWith("/")) return false;
    const query = botInput.slice(1).toLowerCase();
    return c.name.toLowerCase().startsWith(query);
  });

  const handleBotKeyDown = (e: React.KeyboardEvent) => {
    if (showCommandMenu && filteredBotCategories.length > 0) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setBotCommandMenuIndex(prev => (prev + 1) % filteredBotCategories.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setBotCommandMenuIndex(prev => (prev - 1 + filteredBotCategories.length) % filteredBotCategories.length);
      } else if (e.key === "Enter" || e.key === "Tab") {
        e.preventDefault();
        selectBotCategory(filteredBotCategories[botCommandMenuIndex]);
      }
    }
  };

  const selectBotCategory = (cat: Category) => {
    setSelectedBotCategory(cat);
    setBotInput(`/${cat.name} `);
    setShowCommandMenu(false);
    botInputRef.current?.focus();
  };

  const submitBotPrompt = async (e: React.FormEvent) => {
    e.preventDefault();
    let targetCatId = null;
    let promptText = "";
    let targetCatName = "";

    const lowerInput = botInput.toLowerCase();

    if (selectedBotCategory && lowerInput.startsWith(`/${selectedBotCategory.name.toLowerCase()} `)) {
      targetCatId = selectedBotCategory.id;
      targetCatName = selectedBotCategory.name;
      promptText = botInput.slice(1 + selectedBotCategory.name.length + 1).trim();
    } else if (botInput.startsWith("/")) {
      const query = botInput.slice(1).toLowerCase();
      const match = categories.find(c => query.startsWith(c.name.toLowerCase() + " "));
      if (match) {
        targetCatId = match.id;
        targetCatName = match.name;
        promptText = botInput.slice(1 + match.name.length + 1).trim();
      }
    }

    if (!targetCatId || !promptText) return;

    const defaultTitle = `Yeni ${targetCatName}`;
    const p = await addPrompt(targetCatId, defaultTitle, promptText);
    
    setBotInput("");
    setSelectedBotCategory(null);
    setShowCommandMenu(false);
    
    if (activeCategoryId === targetCatId) {
      setPrompts([...prompts, p]);
      setTimeout(() => {
        if (promptsScrollRef.current) {
          promptsScrollRef.current.scrollTop = promptsScrollRef.current.scrollHeight;
        }
      }, 100);
    } else {
      setActiveCategoryId(targetCatId);
    }
  };

  const filteredPrompts = prompts.filter(p => p.title.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className={`relative font-sans text-gray-900 selection:bg-black/10 flex flex-col ${activeCategoryId ? "h-screen overflow-hidden" : "min-h-screen overflow-x-hidden"}`}>
      
      {/* SYMBIOTIC MATRIX BACKGROUND */}
      <div className="fixed inset-0 z-[-1] overflow-hidden bg-black">
        <div className={`absolute inset-0 transition-all duration-1000 pointer-events-none ${
          activeCategoryId ? 'bg-[#f5f5f5]' : 'bg-[#0a0a0a]'
        }`} />
        {/* Matrix Scale Rain Canvas */}
        <canvas 
          ref={matrixCanvasRef}
          className={`absolute inset-0 pointer-events-none transition-opacity duration-1000 ${activeCategoryId ? 'opacity-5' : 'opacity-100'}`}
        />
        {/* White fade top */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-transparent to-transparent pointer-events-none" />
      </div>

      {/* FULL SCREEN IMAGE MODAL */}
      <AnimatePresence>
        {modalImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalImage(null)}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 cursor-zoom-out"
          >
            <img src={modalImage} alt="Fullscreen Preview" className="max-w-full max-h-full object-contain rounded-lg shadow-2xl" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* TOP / CENTER CATEGORIES */}
      <motion.div 
        layout
        className={`w-full flex flex-col items-center justify-center z-10 transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] ${
          activeCategoryId 
            ? "shrink-0 py-4 px-4 border-b border-black/5 bg-white/30 backdrop-blur-md h-auto" 
            : "flex-1 min-h-screen px-4 relative"
        }`}
      >
        {/* If Active, show HOME button top left */}
        {activeCategoryId && (
          <div className="absolute top-4 left-4 z-50">
            <button 
              onClick={() => setActiveCategoryId(null)}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-black/10 rounded-xl hover:bg-gray-100 transition-all shadow-sm font-bold text-gray-700 hover:text-black"
            >
              <Home className="h-5 w-5" /> Ana Sayfa
            </button>
          </div>
        )}

        {/* GLADOS 8-BIT INTRO & BRANDING (Only on Home) */}
        {!activeCategoryId && (
          <div className="flex flex-col items-center mb-0 mt-[-15vh] text-center select-none w-full px-4 relative z-10">
            
            {/* 8-bit Glados text & Pixel Fire in Comic Box */}
            <div className="relative flex flex-col items-center mb-2 mt-8 z-10 w-full max-w-3xl mx-auto">
              
              {/* Comic Book Style Box */}
              <div className="relative w-full p-6 md:p-8 rounded-xl border-[4px] border-white/80 bg-[#050B14] shadow-[8px_8px_0px_0px_rgba(59,130,246,0.5)] transform -rotate-1 overflow-hidden transition-transform hover:rotate-0 duration-300">
                
                {/* Inline Styles for Navy Rain */}
                <style>{`
                  @keyframes navy-rain-drop {
                    0% { transform: translateY(-100px); opacity: 0; }
                    10% { opacity: 1; }
                    90% { opacity: 1; }
                    100% { transform: translateY(200px); opacity: 0; }
                  }
                `}</style>
                
                {/* Navy Rain Elements */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                  {/* Subtle dark gradient overlay for depth */}
                  <div className="absolute inset-0 bg-gradient-to-b from-[#050B14] via-transparent to-[#050B14] z-0" />
                  
                  {/* Rain drops */}
                  {Array.from({length: 35}).map((_, i) => (
                    <div 
                      key={i} 
                      className="absolute w-[2px] h-16 bg-gradient-to-b from-transparent via-blue-500/60 to-transparent z-0" 
                      style={{
                        left: `${(i * 27.13) % 100}%`,
                        top: '-20px',
                        animation: `navy-rain-drop ${0.6 + ((i * 19) % 15) / 10}s linear infinite`,
                        animationDelay: `${((i * 31) % 25) / 10}s`
                      }} 
                    />
                  ))}
                </div>

                {/* Content */}
                <div className="relative z-10 flex items-center gap-4 md:gap-6 justify-center w-full">
                  <Flame className="w-8 h-8 md:w-10 md:h-10 text-red-500 animate-pulse shrink-0 drop-shadow-[0_0_12px_rgba(255,0,0,0.8)]" strokeWidth={2.5} />
                  
                  <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-3 text-sm md:text-base font-bold leading-relaxed" style={{ fontFamily: "'Press Start 2P', monospace" }}>
                    {GLADOS_WORDS.map((item, i) => (
                      <span 
                        key={i} 
                        className={`transition-opacity duration-300 drop-shadow-[2px_2px_0px_rgba(0,0,0,1)] ${i < introIndex ? 'opacity-100 scale-100 ' + item.color : 'opacity-0 scale-90'}`}
                      >
                        {item.word}
                      </span>
                    ))}
                  </div>

                  <Flame className="w-8 h-8 md:w-10 md:h-10 text-red-500 animate-pulse transform scale-x-[-1] shrink-0 drop-shadow-[0_0_12px_rgba(255,0,0,0.8)]" strokeWidth={2.5} />
                </div>
              </div>
            </div>

            {/* SPIDER-VERSE TITLE */}
            <div className="relative flex flex-col items-center w-full max-w-5xl mx-auto z-50 mb-6 mt-2">
              <SpiderGlitchTitle />
            </div>

            {/* CATEGORY TABS (Moved Here on Home) */}
            <div className="flex items-center gap-4 flex-wrap justify-center w-full max-w-7xl mb-8 z-40 relative">
              {categories.map(cat => (
                <div key={cat.id} className="relative group">
                  {editingCategoryId === cat.id ? (
                    <input
                      autoFocus
                      value={editCategoryName}
                      onChange={e => setEditCategoryName(e.target.value)}
                      onBlur={() => handleCategoryRename(cat.id)}
                      onKeyDown={e => e.key === 'Enter' && handleCategoryRename(cat.id)}
                      className="px-6 py-4 rounded-2xl border-2 border-black bg-white text-xl md:text-2xl font-bold text-center w-36 focus:outline-none"
                    />
                  ) : (
                    <button
                      onClick={() => setActiveCategoryId(cat.id)}
                      onDoubleClick={() => {
                        setEditingCategoryId(cat.id);
                        setEditCategoryName(cat.name);
                      }}
                      className="px-6 py-4 md:px-8 md:py-5 rounded-2xl md:rounded-3xl border-2 transition-all duration-300 shadow-sm relative overflow-hidden bg-white/10 text-white border-white/20 backdrop-blur-md hover:bg-white/20 hover:border-white/40 hover:shadow-lg"
                    >
                      <span className="font-bold tracking-tight whitespace-nowrap text-2xl">
                        {cat.name}
                      </span>
                    </button>
                  )}

                  {/* DELETE CATEGORY 'X' BUTTON */}
                  <button
                    onClick={(e) => handleDeleteCategory(e, cat.id)}
                    title="Kategoriyi Sil"
                    className="absolute -top-2 -right-2 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:scale-110 shadow-lg z-20"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
              <button 
                onClick={handleAddNewCategory}
                className="rounded-2xl md:rounded-3xl border-2 border-dashed border-white/20 flex items-center justify-center hover:bg-white/20 transition-all text-white/50 hover:text-white shrink-0 h-20 w-20"
                title="Yeni Kategori Ekle"
              >
                <Plus className="h-8 w-8" />
              </button>
            </div>

            {/* VENOM EYES */}
            <div className="relative w-40 h-14 mb-0" style={{ animation: 'venom-blink 6s ease-in-out infinite' }}>
              <div className="absolute inset-[-24px] bg-[#0a0a0a]/90 rounded-[50%] blur-xl" />
              <svg viewBox="0 0 200 70" className="relative w-full h-full drop-shadow-[0_0_20px_rgba(255,255,255,0.4)]">
                <path d="M 20,15 Q 40,65 80,40 Q 58,8 20,15 Z" fill="white" />
                <path d="M 180,15 Q 160,65 120,40 Q 142,8 180,15 Z" fill="white" />
              </svg>
            </div>
          </div>
        )}

        {/* CATEGORY TABS (For Category View) */}
        {activeCategoryId && (
          <div className="flex items-center gap-4 flex-wrap justify-center w-full max-w-7xl mt-0">
            {categories.map(cat => (
              <div key={cat.id} className="relative group">
                {editingCategoryId === cat.id ? (
                  <input
                    autoFocus
                    value={editCategoryName}
                    onChange={e => setEditCategoryName(e.target.value)}
                    onBlur={() => handleCategoryRename(cat.id)}
                    onKeyDown={e => e.key === 'Enter' && handleCategoryRename(cat.id)}
                    className="px-6 py-4 rounded-2xl border-2 border-black bg-white text-xl md:text-2xl font-bold text-center w-36 focus:outline-none"
                  />
                ) : (
                  <button
                    onClick={() => setActiveCategoryId(cat.id)}
                    onDoubleClick={() => {
                      setEditingCategoryId(cat.id);
                      setEditCategoryName(cat.name);
                    }}
                    className={`px-6 py-4 md:px-8 md:py-5 rounded-2xl md:rounded-3xl border-2 transition-all duration-300 shadow-sm relative overflow-hidden ${
                      activeCategoryId === cat.id 
                        ? 'bg-white text-black border-white shadow-xl' 
                        : 'bg-white/80 text-black border-black/10 hover:border-black/30 hover:bg-white hover:shadow-md'
                    }`}
                  >
                    <span className={`font-bold tracking-tight whitespace-nowrap ${activeCategoryId ? 'text-lg' : 'text-2xl'}`}>
                      {cat.name}
                    </span>
                  </button>
                )}
              </div>
            ))}
            <button 
              onClick={handleAddNewCategory}
              className="rounded-2xl md:rounded-3xl border-2 border-dashed border-black/20 flex items-center justify-center hover:bg-white hover:border-black/40 transition-all text-black/50 hover:text-black shrink-0 h-14 w-14"
              title="Yeni Kategori Ekle"
            >
              <Plus className="h-6 w-6" />
            </button>
          </div>
        )}
      </motion.div>

      {/* MIDDLE: CONTENT AREA */}
      <AnimatePresence>
        {activeCategoryId && (
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.4 }}
            className="flex-1 overflow-hidden flex w-full max-w-7xl mx-auto px-4 py-6 gap-8"
          >
            
            {/* LEFT PANEL */}
            <div className="w-64 shrink-0 flex flex-col gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Başlıklarda ara..."
                  className="w-full pl-10 pr-4 py-3 bg-white/70 border border-black/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-black/10 focus:bg-white transition-all shadow-sm font-medium text-gray-700"
                />
              </div>
              
              <div className="flex-1 overflow-y-auto no-scrollbar space-y-2 pb-10">
                {filteredPrompts.map((p, i) => (
                  <button 
                    key={p.id}
                    onClick={() => scrollToPrompt(p.id)}
                    className="w-full text-left px-4 py-3 rounded-xl hover:bg-white hover:shadow-sm border border-transparent hover:border-black/5 transition-all truncate text-gray-600 font-medium hover:text-black flex items-center gap-2"
                  >
                    <span className="text-gray-300 font-bold text-xs">{i+1}.</span>
                    <span className="truncate">{p.title}</span>
                  </button>
                ))}
                {filteredPrompts.length === 0 && (
                  <div className="text-gray-400 text-sm p-4">Sonuç bulunamadı.</div>
                )}
              </div>
            </div>

            {/* RIGHT PANEL: SCROLLABLE PROMPTS */}
            <div ref={promptsScrollRef} className="flex-1 overflow-y-auto no-scrollbar pb-32 scroll-smooth px-2">
              <div className="flex flex-col gap-10">
                
                {filteredPrompts.map((prompt, index) => {
                  
                  if (editingFullPromptId === prompt.id) {
                    return (
                      <form key={prompt.id} onSubmit={(e) => handleUpdatePrompt(e, prompt.id)} className="bg-white/90 backdrop-blur-xl border border-blue-500/50 shadow-2xl rounded-[2rem] p-8 flex flex-col gap-6 relative">
                        <div className="flex justify-between items-center mb-2">
                          <h3 className="text-2xl font-bold text-blue-600">Promptu Düzenle</h3>
                          <button type="button" onClick={() => setEditingFullPromptId(null)} className="text-gray-400 hover:text-black transition-colors">
                            <X className="h-8 w-8" />
                          </button>
                        </div>
                        <div className="flex flex-col lg:flex-row gap-6">
                          <div className="flex-1 flex flex-col gap-4">
                            <input 
                              type="text"
                              value={editPromptTitle}
                              onChange={e => setEditPromptTitle(e.target.value)}
                              className="w-full bg-transparent border-b-2 border-black/10 text-2xl pb-2 focus:outline-none focus:border-black transition-colors font-bold text-black"
                              required
                            />
                            <textarea 
                              value={editPromptText}
                              onChange={e => setEditPromptText(e.target.value)}
                              className="flex-1 min-h-[150px] bg-gray-50 border border-black/5 rounded-2xl p-5 text-lg font-mono text-gray-800 resize-none focus:outline-none focus:ring-2 focus:ring-black/10 transition-all"
                              required
                            />
                          </div>
                          <div 
                            onClick={() => editFileInputRef.current?.click()}
                            className={`w-full lg:w-1/3 min-h-[200px] shrink-0 rounded-2xl border-4 border-dashed border-black/10 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 hover:border-black/30 transition-all relative overflow-hidden ${editPromptImagePreview ? 'border-none shadow-md' : ''}`}
                          >
                            {editPromptImagePreview ? (
                              <img src={editPromptImagePreview} alt="Preview" className="w-full h-full object-cover" />
                            ) : (
                              <>
                                <ImageIcon className="h-10 w-10 text-gray-300 mb-2" />
                                <span className="font-bold text-gray-400">Resmi Değiştir</span>
                              </>
                            )}
                            <input type="file" ref={editFileInputRef} onChange={(e) => handleImageChange(e, true)} accept="image/*" className="hidden" />
                          </div>
                        </div>
                        <div className="flex justify-end border-t border-black/5 pt-6">
                          <button 
                            type="submit" 
                            disabled={isUploading} 
                            className="px-10 py-4 bg-blue-600 text-white text-xl font-bold rounded-full hover:bg-blue-700 hover:scale-105 active:scale-95 transition-all disabled:opacity-50 shadow-lg"
                          >
                            {isUploading ? 'Kaydediliyor...' : 'Güncelle'}
                          </button>
                        </div>
                      </form>
                    );
                  }

                  return (
                    <div id={`prompt-${prompt.id}`} key={prompt.id} className="relative bg-white/80 backdrop-blur-xl border border-black/5 rounded-[2rem] p-8 flex flex-col gap-6 shadow-sm hover:shadow-xl transition-all duration-300">
                      
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-4 flex-1">
                          <span className="text-3xl font-black text-gray-200 select-none">{index + 1}</span>
                          
                          {editingPromptId === prompt.id ? (
                            <input 
                              autoFocus
                              value={editPromptTitleText}
                              onChange={e => setEditPromptTitleText(e.target.value)}
                              onBlur={() => handlePromptRename(prompt.id)}
                              onKeyDown={e => e.key === 'Enter' && handlePromptRename(prompt.id)}
                              className="text-3xl font-bold text-black tracking-tight bg-white border-b-2 border-black focus:outline-none px-2 w-full max-w-lg"
                            />
                          ) : (
                            <h2 
                              onDoubleClick={() => {
                                setEditingPromptId(prompt.id);
                                setEditPromptTitleText(prompt.title);
                              }}
                              className="text-3xl font-bold text-black tracking-tight cursor-text hover:bg-black/5 rounded-lg px-2 -ml-2 transition-colors"
                            >
                              {prompt.title}
                            </h2>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-col lg:flex-row gap-4 items-stretch h-[280px]">
                        
                        <div className="flex-1 flex flex-col">
                          <div className="bg-gray-50 hover:bg-gray-100 border border-black/5 rounded-2xl p-6 relative group/box transition-colors h-full flex flex-col">
                            <div className="overflow-y-auto no-scrollbar flex-1 pr-2">
                              <p 
                                onClick={() => handleCopy(prompt.id, prompt.promptText)}
                                className="font-mono text-gray-700 text-lg leading-relaxed whitespace-pre-wrap select-none group-hover/box:text-black cursor-pointer min-h-full"
                              >
                                {prompt.promptText}
                              </p>
                            </div>
                            
                            <div className={`absolute inset-0 flex items-center justify-center bg-white/90 backdrop-blur-sm transition-all duration-300 rounded-2xl pointer-events-none ${copiedId === prompt.id ? 'opacity-100 scale-100' : 'opacity-0 scale-105'}`}>
                              <div className="flex flex-col items-center gap-3">
                                <div className="h-20 w-20 rounded-full bg-green-500 flex items-center justify-center shadow-lg shadow-green-500/30">
                                  <Check className="h-10 w-10 text-white" strokeWidth={3} />
                                </div>
                                <span className="font-bold text-2xl text-black tracking-tight">Kopyalandı</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-col justify-center gap-3 shrink-0">
                          <button 
                            onClick={() => openEditPrompt(prompt)}
                            title="Düzenle"
                            className="h-12 w-12 rounded-xl bg-white border border-black/10 flex items-center justify-center text-gray-600 hover:text-black hover:border-black/30 hover:bg-gray-50 hover:scale-105 transition-all shadow-sm"
                          >
                            <Edit className="h-5 w-5" />
                          </button>
                          
                          <button 
                            onClick={() => handleCopy(prompt.id, prompt.promptText)}
                            title="Kopyala"
                            className={`h-12 w-12 rounded-xl border flex items-center justify-center transition-all hover:scale-105 shadow-sm ${
                              copiedId === prompt.id 
                                ? 'bg-green-500 border-green-500 text-white shadow-md' 
                                : 'bg-white border-black/10 text-gray-600 hover:text-black hover:border-black/30 hover:bg-gray-50'
                            }`}
                          >
                            {copiedId === prompt.id ? <Check className="h-5 w-5" /> : <Copy className="h-5 w-5" />}
                          </button>

                          <button 
                            onClick={() => handleDeletePrompt(prompt.id)}
                            title="Sil"
                            className="h-12 w-12 rounded-xl bg-white border border-red-100 flex items-center justify-center text-red-400 hover:text-red-600 hover:border-red-300 hover:bg-red-50 hover:scale-105 transition-all shadow-sm"
                          >
                            <Trash2 className="h-5 w-5" />
                          </button>
                        </div>

                        <div className="flex flex-col gap-2 w-full lg:w-1/3 shrink-0 h-[280px]">
                          {prompt.imageUrl ? (
                            <div className="w-full flex-1 overflow-hidden rounded-2xl border border-black/5 shadow-md relative group">
                              <img 
                                src={prompt.imageUrl} 
                                alt={prompt.title} 
                                onClick={() => setModalImage(prompt.imageUrl!)}
                                className="w-full h-full object-cover cursor-zoom-in hover:opacity-90 transition-opacity" 
                              />
                            </div>
                          ) : (
                            <div className="w-full flex-1 rounded-2xl border-2 border-dashed border-black/5 flex items-center justify-center opacity-50">
                              <ImageIcon className="h-8 w-8 text-gray-300" />
                            </div>
                          )}
                          <div className="w-full text-center text-gray-400 font-medium text-sm shrink-0">
                            {formatDate(prompt.createdAt)}
                          </div>
                        </div>

                      </div>
                    </div>
                  );
                })}

                {/* ADD PROMPT SECTION */}
                {!isAddingPrompt ? (
                  <button
                    onClick={() => setIsAddingPrompt(true)}
                    className="w-full py-8 rounded-[2rem] border-4 border-dashed border-black/10 text-gray-400 hover:text-black hover:border-black/30 hover:bg-white/50 transition-all flex items-center justify-center gap-3 text-2xl font-bold backdrop-blur-sm"
                  >
                    <Plus className="h-8 w-8" /> Yeni Ekle
                  </button>
                ) : (
                  <form onSubmit={handleAddPrompt} className="bg-white/90 backdrop-blur-xl border border-black/10 shadow-2xl rounded-[2rem] p-8 flex flex-col gap-6 relative">
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="text-2xl font-bold">Yeni Prompt Ekle</h3>
                      <button type="button" onClick={() => setIsAddingPrompt(false)} className="text-gray-400 hover:text-black transition-colors">
                        <X className="h-8 w-8" />
                      </button>
                    </div>

                    <div className="flex flex-col lg:flex-row gap-6">
                      <div className="flex-1 flex flex-col gap-4">
                        <input 
                          type="text"
                          value={newPromptTitle}
                          onChange={e => setNewPromptTitle(e.target.value)}
                          placeholder="Başlık (örn: Siberpunk Karakter)"
                          className="w-full bg-transparent border-b-2 border-black/10 text-2xl pb-2 focus:outline-none focus:border-black transition-colors font-bold text-black"
                          required
                          autoFocus
                        />
                        <textarea 
                          value={newPromptText}
                          onChange={e => setNewPromptText(e.target.value)}
                          placeholder="Prompt metnini buraya yapıştır..."
                          className="flex-1 min-h-[150px] bg-gray-50 border border-black/5 rounded-2xl p-5 text-lg font-mono text-gray-800 resize-none focus:outline-none focus:ring-2 focus:ring-black/10 transition-all"
                          required
                        />
                      </div>

                      <div 
                        onClick={() => fileInputRef.current?.click()}
                        className={`w-full lg:w-1/3 min-h-[200px] shrink-0 rounded-2xl border-4 border-dashed border-black/10 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 hover:border-black/30 transition-all relative overflow-hidden ${newPromptImagePreview ? 'border-none shadow-md' : ''}`}
                      >
                        {newPromptImagePreview ? (
                          <img src={newPromptImagePreview} alt="Preview" className="w-full h-full object-cover" />
                        ) : (
                          <>
                            <ImageIcon className="h-10 w-10 text-gray-300 mb-2" />
                            <span className="font-bold text-gray-400">Resim Ekle</span>
                          </>
                        )}
                        <input type="file" ref={fileInputRef} onChange={(e) => handleImageChange(e, false)} accept="image/*" className="hidden" />
                      </div>
                    </div>

                    <div className="flex justify-end border-t border-black/5 pt-6">
                      <button 
                        type="submit" 
                        disabled={isUploading} 
                        className="px-10 py-4 bg-black text-white text-xl font-bold rounded-full hover:bg-gray-800 hover:scale-105 active:scale-95 transition-all disabled:opacity-50 shadow-lg"
                      >
                        {isUploading ? 'Kaydediliyor...' : 'Kaydet'}
                      </button>
                    </div>
                  </form>
                )}

              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* QUICK COMMAND CHAT BOT */}
      <div className="fixed bottom-8 right-8 z-[100] flex flex-col items-end gap-4">
        <AnimatePresence>
          {isBotOpen && (
            <motion.div 
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="bg-white/90 backdrop-blur-xl border border-black/10 shadow-2xl rounded-[2rem] p-6 w-[350px] md:w-[400px]"
            >
              <h4 className="font-bold text-xl mb-4 text-black flex items-center gap-2">
                Hızlı Ekle ⚡
              </h4>
              <p className="text-gray-500 text-sm mb-4">
                "/" ile başla, yön tuşlarıyla seç.
              </p>
              
              <div className="relative">
                {showCommandMenu && filteredBotCategories.length > 0 && (
                  <div className="absolute bottom-full mb-2 left-0 w-full bg-white border border-black/10 rounded-2xl shadow-xl overflow-hidden z-10 flex flex-col-reverse">
                    {filteredBotCategories.map((cat, idx) => (
                      <button 
                        key={cat.id} 
                        onClick={() => selectBotCategory(cat)}
                        className={`w-full text-left px-4 py-3 transition-colors text-sm font-bold border-b border-black/5 last:border-0 ${
                          idx === botCommandMenuIndex ? 'bg-black text-white' : 'hover:bg-gray-100 text-black'
                        }`}
                      >
                        /{cat.name}
                      </button>
                    ))}
                  </div>
                )}
                
                <form onSubmit={submitBotPrompt} className="relative flex items-center">
                  <input 
                    ref={botInputRef}
                    type="text"
                    value={botInput}
                    onChange={handleBotInputChange}
                    onKeyDown={handleBotKeyDown}
                    placeholder="/karakter cyberpunk girl..."
                    className="w-full bg-gray-50 border border-black/10 rounded-full pl-5 pr-12 py-4 focus:outline-none focus:ring-2 focus:ring-black/20 font-mono text-sm"
                  />
                  <button 
                    type="submit"
                    className="absolute right-2 top-1/2 -translate-y-1/2 h-10 w-10 bg-black text-white rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-all"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button 
          onClick={() => {
            setIsBotOpen(!isBotOpen);
            if (!isBotOpen) {
              setTimeout(() => botInputRef.current?.focus(), 100);
            }
          }}
          className={`h-16 w-16 rounded-full shadow-2xl flex items-center justify-center transition-all hover:scale-110 active:scale-95 ${
            isBotOpen ? 'bg-red-500 text-white hover:bg-red-600' : 'bg-black text-white'
          }`}
        >
          {isBotOpen ? <X className="h-7 w-7" /> : <MessageSquare className="h-7 w-7" />}
        </button>
      </div>

    </div>
  );
}
