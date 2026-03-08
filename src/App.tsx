/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence, useMotionValue } from 'motion/react';
import { 
  ArrowUpRight, 
  ChevronRight, 
  Layers, 
  Cpu, 
  BarChart3, 
  Globe, 
  ShieldCheck, 
  Zap,
  Menu,
  X,
  MousePointer2,
  Plus,
  Trash2,
  Edit2,
  Phone,
  Mail,
  MapPin,
  ChevronLeft
} from 'lucide-react';

// --- Types ---
interface BentoItemProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  className?: string;
  delay?: number;
}

interface ProjectProps {
  id?: string;
  title: string;
  location: string;
  year: string;
  image: string;
  category: string;
}

// --- Components ---

const LoadingScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 800);
          return 100;
        }
        return prev + 1;
      });
    }, 30);
    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      key="loading-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1, ease: [0.76, 0, 0.24, 1] } }}
      className="fixed inset-0 z-[5000] bg-obsidian flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Paper Texture Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/paper.png")' }} />
      
      <div className="relative w-full max-w-md px-12 text-center">
        {/* Interior Sketch SVG (Minimalist Chair/Room) */}
        <div className="mb-16 relative h-64 flex items-center justify-center">
          <svg viewBox="0 0 200 200" className="w-48 h-48 text-champagne/40">
            {/* Minimalist Lounge Chair Sketch */}
            <motion.path
              d="M40,140 L160,140 M60,140 L60,160 M140,140 L140,160 M50,140 C50,140 50,80 100,80 C150,80 150,140 150,140 M70,80 L70,60 C70,50 130,50 130,60 L130,80"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 2.5, ease: "easeInOut" }}
            />
            {/* Perspective Lines */}
            <motion.path
              d="M20,180 L180,180 M20,180 L60,140 M180,180 L140,140"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
              strokeDasharray="4 4"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.3 }}
              transition={{ duration: 2, delay: 0.5 }}
            />
          </svg>
          
          {/* Floating Technical Labels */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="absolute top-0 right-0 text-[8px] uppercase tracking-[0.4em] text-champagne/20 writing-mode-vertical"
          >
            Mandate: Strategic Excellence
          </motion.div>
        </div>

        <div className="space-y-6">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[10px] uppercase tracking-[0.6em] text-champagne font-bold"
          >
            Drafting Experience
          </motion.div>
          
          <div className="relative h-[1px] w-full bg-white/5 overflow-hidden">
            <motion.div 
              className="absolute top-0 left-0 h-full bg-champagne"
              style={{ width: `${progress}%` }}
            />
          </div>
          
          <div className="flex justify-between items-center text-[8px] uppercase tracking-widest text-paper/20 font-mono">
            <span>Dubai / 2026</span>
            <span>{progress}%</span>
          </div>
        </div>
      </div>

      {/* Background Technical Grid */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.02]">
        <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(#c5a35d 1px, transparent 1px), linear-gradient(90deg, #c5a35d 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>
    </motion.div>
  );
};

const CursorFollower = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('button, a, .interactive')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-[10000] hidden md:block"
      animate={{
        x: position.x,
        y: position.y,
        rotate: isHovering ? 0 : -30,
        scale: isHovering ? 0.9 : 0.7,
      }}
      transition={{ type: 'spring', damping: 35, stiffness: 400, mass: 0.4 }}
    >
      <div className="relative" style={{ originX: 0.5, originY: 0 }}>
        {/* Pencil Tip - Smaller */}
        <div className="w-0 h-0 border-l-[2px] border-l-transparent border-r-[2px] border-r-transparent border-b-[6px] border-b-[#d4b483]" />
        {/* Pencil Body - Smaller */}
        <div className="w-1 h-11 bg-champagne rounded-b-[1px] shadow-lg border-x border-obsidian/10" />
        {/* Eraser Band */}
        <div className="absolute bottom-2 left-0 w-1 h-0.5 bg-obsidian/30" />
        {/* Eraser */}
        <div className="absolute bottom-0 left-0 w-1 h-2 bg-red-400/60 rounded-b-[1px]" />
        
        {/* Hover Glow */}
        {isHovering && (
          <motion.div 
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute -top-2 -left-2 w-5 h-5 bg-champagne/15 rounded-full blur-lg -z-10"
          />
        )}
      </div>
    </motion.div>
  );
};

const MagneticButton = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => {
  const ref = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    setPosition({ x: x * 0.3, y: y * 0.3 });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', damping: 15, stiffness: 150 }}
      className={`relative px-8 py-4 bg-champagne text-obsidian font-semibold rounded-full overflow-hidden group ${className}`}
    >
      <span className="relative z-10 flex items-center gap-2">
        {children}
      </span>
      <motion.div 
        className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity"
      />
    </motion.button>
  );
};

const RevealText = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => {
  return (
    <div className={`text-reveal ${className}`}>
      <motion.div
        initial={{ y: "100%" }}
        whileInView={{ y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
};

const BentoItem = ({ title, description, icon, className = "", delay = 0 }: BentoItemProps) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay }}
    className={`bento-item group rounded-3xl ${className}`}
  >
    <div className="mb-6 text-champagne group-hover:scale-110 transition-transform duration-500">
      {icon}
    </div>
    <h3 className="text-2xl font-serif mb-3 text-white">{title}</h3>
    <p className="text-paper/60 text-sm leading-relaxed">{description}</p>
  </motion.div>
);

const ProjectCard = ({ project, onClick }: { project: ProjectProps; onClick: () => void }) => (
  <motion.div 
    className="group relative overflow-hidden rounded-3xl aspect-[4/5] glass cursor-pointer"
    initial={{ opacity: 0, scale: 0.95 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    onClick={onClick}
  >
    {project.image ? (
      <img 
        src={project.image} 
        alt={project.title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        referrerPolicy="no-referrer"
      />
    ) : (
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/5">
        <Layers className="text-champagne/20 mb-2" size={48} />
        <span className="text-[8px] uppercase tracking-widest text-paper/20">No Image</span>
      </div>
    )}
    <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent opacity-80" />
    <div className="absolute bottom-0 left-0 p-8 w-full">
      <div className="flex justify-between items-end">
        <div>
          <p className="text-champagne text-xs uppercase tracking-widest mb-2">{project.category}</p>
          <h3 className="text-3xl font-serif text-white mb-1">{project.title}</h3>
          <p className="text-paper/60 text-sm">{project.location} — {project.year}</p>
        </div>
        <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-champagne group-hover:border-champagne transition-all duration-300">
          <ArrowUpRight className="text-white group-hover:text-obsidian" size={20} />
        </div>
      </div>
    </div>
  </motion.div>
);

const Lightbox = ({ 
  project, 
  onClose, 
  onNext, 
  onPrev 
}: { 
  project: ProjectProps | null; 
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[2000] flex items-center justify-center p-4 md:p-12 bg-obsidian/98 backdrop-blur-2xl"
        onClick={onClose}
      >
        <motion.button
          className="absolute top-8 right-8 text-white/30 hover:text-white transition-colors z-50"
          onClick={onClose}
        >
          <X size={40} strokeWidth={1} />
        </motion.button>

        {/* Navigation Buttons */}
        <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between px-4 md:px-12 pointer-events-none">
          <button 
            onClick={(e) => { e.stopPropagation(); onPrev(); }}
            className="w-16 h-16 rounded-full glass flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all pointer-events-auto group"
          >
            <ChevronLeft size={32} strokeWidth={1} className="group-hover:-translate-x-1 transition-transform" />
          </button>
          <button 
            onClick={(e) => { e.stopPropagation(); onNext(); }}
            className="w-16 h-16 rounded-full glass flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all pointer-events-auto group"
          >
            <ChevronRight size={32} strokeWidth={1} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
        
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          className="relative max-w-6xl w-full aspect-[16/9] rounded-[40px] overflow-hidden glass shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {project.image ? (
            <motion.img
              key={project.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-white/5">
              <Layers className="text-champagne/10 mb-4" size={120} />
              <span className="text-xs uppercase tracking-[0.5em] text-paper/20">Conceptual Visualization Pending</span>
            </div>
          )}
          <div className="absolute bottom-0 left-0 right-0 p-10 md:p-16 bg-gradient-to-t from-obsidian/95 via-obsidian/40 to-transparent">
            <div className="flex flex-col md:flex-row justify-between items-end gap-8">
              <div className="max-w-2xl">
                <motion.p 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-champagne text-sm uppercase tracking-[0.5em] mb-6 font-semibold"
                >
                  {project.category}
                </motion.p>
                <motion.h2 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-2xl md:text-3xl font-serif text-white mb-4 leading-tight"
                >
                  {project.title}
                </motion.h2>
                <motion.p 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-paper/40 text-xl font-light"
                >
                  {project.location} — {project.year}
                </motion.p>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

const PMPDashboard = () => {
  const [count, setCount] = useState(0);
  const target = 94.8;
  const containerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        let start = 0;
        const duration = 2000;
        const startTime = performance.now();

        const animate = (currentTime: number) => {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const currentCount = progress * target;
          setCount(currentCount);

          if (progress < 1) {
            requestAnimationFrame(animate);
          }
        };
        requestAnimationFrame(animate);
      }
    }, { threshold: 0.5 });

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="glass rounded-3xl p-12 relative overflow-hidden">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-fluid-h2 mb-6">PMP Strategic Oversight</h2>
          <p className="text-paper/60 mb-8 max-w-md">
            Real-time design management analytics for ultra-luxury developments. 
            Precision-engineered workflows ensuring architectural integrity from concept to completion.
          </p>
          <div className="flex gap-8">
            <div>
              <div className="text-4xl font-serif text-champagne mb-1">{count.toFixed(1)}%</div>
              <div className="text-xs uppercase tracking-widest text-paper/40">Efficiency Rating</div>
            </div>
            <div>
              <div className="text-4xl font-serif text-champagne mb-1">300M</div>
              <div className="text-xs uppercase tracking-widest text-paper/40">Portfolio Value (AED)</div>
            </div>
          </div>
        </div>
        <div className="relative h-64 flex items-center justify-center">
          {/* 2026 Trend: Ultra-thin SVG lines */}
          <svg className="w-full h-full opacity-30" viewBox="0 0 400 200">
            <motion.path
              d="M 0 150 Q 100 50 200 150 T 400 50"
              fill="none"
              stroke="#c5a35d"
              strokeWidth="0.5"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              transition={{ duration: 2, ease: "easeInOut" }}
            />
            <motion.path
              d="M 0 100 Q 150 180 300 100 T 400 150"
              fill="none"
              stroke="#c5a35d"
              strokeWidth="0.5"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              transition={{ duration: 2.5, ease: "easeInOut", delay: 0.5 }}
            />
            {[...Array(10)].map((_, i) => (
              <motion.line
                key={`pmp-line-${i}`}
                x1={i * 40} y1="0" x2={i * 40} y2="200"
                stroke="white" strokeWidth="0.1"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 0.2 }}
                transition={{ delay: i * 0.1 }}
              />
            ))}
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-32 h-32 rounded-full border border-champagne/20 flex items-center justify-center animate-pulse">
              <div className="w-24 h-24 rounded-full border border-champagne/40 flex items-center justify-center">
                <BarChart3 className="text-champagne" size={32} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface PhaseCardProps {
  number: string;
  title: string;
  description: string;
  delay?: number;
}

const PhaseCard = ({ number, title, description, delay = 0 }: PhaseCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.8 }}
    className="group relative flex flex-col p-8 glass rounded-3xl border-t border-white/5 hover:border-champagne/30 transition-all duration-500 overflow-hidden"
  >
    {/* Subtle Background Pattern */}
    <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-32 h-32 bg-champagne/5 rounded-full blur-3xl group-hover:bg-champagne/10 transition-colors" />
    
    <div className="relative z-10">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-8 h-[1px] bg-champagne/30 group-hover:w-12 transition-all duration-500" />
        <span className="text-[10px] font-mono text-champagne tracking-[0.4em] uppercase">
          {number}
        </span>
      </div>
      <h4 className="text-xl font-display font-medium text-white mb-4 tracking-wide group-hover:text-champagne transition-colors">
        {title}
      </h4>
      <p className="text-paper/40 text-xs leading-relaxed font-light group-hover:text-paper/60 transition-colors">
        {description}
      </p>
    </div>
    
    {/* Corner Accent */}
    <div className="absolute top-0 right-0 w-8 h-8 pointer-events-none">
      <div className="absolute top-0 right-0 w-[1px] h-4 bg-champagne/20 group-hover:h-6 transition-all" />
      <div className="absolute top-0 right-0 h-[1px] w-4 bg-champagne/20 group-hover:w-6 transition-all" />
    </div>
  </motion.div>
);

interface AddProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (project: any) => void;
  isUploading: boolean;
  setIsUploading: (val: boolean) => void;
}

const AddProjectModal = ({ isOpen, onClose, onAdd, isUploading, setIsUploading }: AddProjectModalProps) => {
  const [formData, setFormData] = useState({
    title: '',
    location: '',
    year: new Date().getFullYear().toString(),
    category: 'Residential',
    image: ''
  });

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const data = new FormData();
    data.append('file', file);

    try {
      const res = await fetch('/api/upload', { method: 'POST', body: data });
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({ error: 'Unknown server error' }));
        throw new Error(errorData.error || `Upload failed with status ${res.status}`);
      }
      const result = await res.json();
      setFormData(prev => ({ ...prev, image: result.url }));
    } catch (err: any) {
      console.error('Upload failed', err);
      alert(err.message || 'Image upload failed');
    } finally {
      setIsUploading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <motion.div
      key="add-project-modal-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[4000] flex items-center justify-center bg-obsidian/95 backdrop-blur-xl p-6 overflow-y-auto"
    >
      <motion.div
        key="add-project-modal-content"
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="glass p-8 md:p-12 rounded-[2rem] max-w-2xl w-full my-auto"
      >
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-3xl font-serif text-white">Add New Project</h3>
          <button onClick={onClose} className="text-paper/40 hover:text-white transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="text-[10px] uppercase tracking-widest text-paper/40 mb-2 block">Project Title</label>
              <input 
                type="text" 
                value={formData.title}
                onChange={e => setFormData(prev => ({ ...prev, title: e.target.value }))}
                placeholder="e.g. The Obsidian Tower"
                className="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white focus:border-champagne outline-none transition-all"
              />
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-widest text-paper/40 mb-2 block">Location</label>
              <input 
                type="text" 
                value={formData.location}
                onChange={e => setFormData(prev => ({ ...prev, location: e.target.value }))}
                placeholder="e.g. Business Bay, Dubai"
                className="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white focus:border-champagne outline-none transition-all"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] uppercase tracking-widest text-paper/40 mb-2 block">Year</label>
                <input 
                  type="text" 
                  value={formData.year}
                  onChange={e => setFormData(prev => ({ ...prev, year: e.target.value }))}
                  className="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white focus:border-champagne outline-none transition-all"
                />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-widest text-paper/40 mb-2 block">Category</label>
                <select 
                  value={formData.category}
                  onChange={e => setFormData(prev => ({ ...prev, category: e.target.value }))}
                  className="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white focus:border-champagne outline-none transition-all appearance-none"
                >
                  <option value="Residential">Residential</option>
                  <option value="Public">Public</option>
                  <option value="Commercial">Commercial</option>
                  <option value="Hospitality">Hospitality</option>
                  <option value="Luxury Living">Luxury Living</option>
                </select>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-[10px] uppercase tracking-widest text-paper/40 mb-2 block">Project Image</label>
            <div className="relative aspect-[4/5] bg-white/5 border-2 border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center overflow-hidden group">
              {formData.image ? (
                <>
                  <img src={formData.image} alt="Preview" className="absolute inset-0 w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button 
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setFormData(prev => ({ ...prev, image: '' }));
                      }}
                      className="bg-red-500 text-white p-3 rounded-full hover:scale-110 transition-transform"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </>
              ) : (
                <div className="text-center p-6">
                  {isUploading ? (
                    <div className="flex flex-col items-center gap-4">
                      <div className="w-8 h-8 border-2 border-champagne border-t-transparent rounded-full animate-spin" />
                      <p className="text-xs text-paper/40 uppercase tracking-widest">Uploading...</p>
                    </div>
                  ) : (
                    <>
                      <Plus className="text-paper/20 mx-auto mb-4" size={40} />
                      <p className="text-xs text-paper/40 uppercase tracking-widest mb-4">Drag & drop or</p>
                      <label className="bg-white/10 hover:bg-white/20 text-white px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest cursor-pointer transition-all">
                        Browse Files
                        <input type="file" className="hidden" onChange={handleFileChange} accept="image/*" />
                      </label>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex gap-4 mt-12">
          <button 
            onClick={onClose}
            className="flex-1 py-4 text-paper/40 hover:text-white transition-colors uppercase tracking-widest text-xs font-bold"
          >
            Cancel
          </button>
          <button 
            disabled={!formData.title || isUploading}
            onClick={() => onAdd(formData)}
            className="flex-1 py-4 bg-champagne text-obsidian rounded-2xl uppercase tracking-widest text-xs font-bold hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-[0_0_30px_rgba(197,163,93,0.2)]"
          >
            Create Project
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

const EditProjectModal = ({ isOpen, onClose, onEdit, project, isUploading, setIsUploading }: { isOpen: boolean, onClose: () => void, onEdit: (data: any) => void, project: ProjectProps | null, isUploading: boolean, setIsUploading: (v: boolean) => void }) => {
  const [formData, setFormData] = useState<ProjectProps | null>(null);

  useEffect(() => {
    if (project) setFormData(project);
  }, [project]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const data = new FormData();
    data.append('file', file);

    try {
      const res = await fetch('/api/upload', { method: 'POST', body: data });
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({ error: 'Unknown server error' }));
        throw new Error(errorData.error || `Upload failed with status ${res.status}`);
      }
      const result = await res.json();
      setFormData(prev => prev ? ({ ...prev, image: result.url }) : null);
    } catch (err: any) {
      console.error('Upload failed', err);
      alert(err.message || 'Image upload failed');
    } finally {
      setIsUploading(false);
    }
  };

  if (!isOpen || !formData) return null;

  return (
    <motion.div
      key="edit-project-modal-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[4000] flex items-center justify-center bg-obsidian/95 backdrop-blur-xl p-6 overflow-y-auto"
    >
      <motion.div
        key="edit-project-modal-content"
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="glass p-8 md:p-12 rounded-[2rem] max-w-2xl w-full my-auto"
      >
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-3xl font-serif text-white">Edit Project</h3>
          <button onClick={onClose} className="text-paper/40 hover:text-white transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="text-[10px] uppercase tracking-widest text-paper/40 mb-2 block">Project Title</label>
              <input 
                type="text" 
                value={formData.title}
                onChange={e => setFormData(prev => prev ? ({ ...prev, title: e.target.value }) : null)}
                className="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white focus:border-champagne outline-none transition-all"
              />
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-widest text-paper/40 mb-2 block">Location</label>
              <input 
                type="text" 
                value={formData.location}
                onChange={e => setFormData(prev => prev ? ({ ...prev, location: e.target.value }) : null)}
                className="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white focus:border-champagne outline-none transition-all"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] uppercase tracking-widest text-paper/40 mb-2 block">Year</label>
                <input 
                  type="text" 
                  value={formData.year}
                  onChange={e => setFormData(prev => prev ? ({ ...prev, year: e.target.value }) : null)}
                  className="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white focus:border-champagne outline-none transition-all"
                />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-widest text-paper/40 mb-2 block">Category</label>
                <select 
                  value={formData.category}
                  onChange={e => setFormData(prev => prev ? ({ ...prev, category: e.target.value }) : null)}
                  className="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white focus:border-champagne outline-none transition-all appearance-none"
                >
                  <option value="Residential">Residential</option>
                  <option value="Public">Public</option>
                  <option value="Commercial">Commercial</option>
                  <option value="Hospitality">Hospitality</option>
                  <option value="Luxury Living">Luxury Living</option>
                </select>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-[10px] uppercase tracking-widest text-paper/40 mb-2 block">Project Image</label>
            <div className="relative aspect-[4/5] bg-white/5 border-2 border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center overflow-hidden group">
              {formData.image ? (
                <>
                  <img src={formData.image} alt="Preview" className="absolute inset-0 w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button 
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setFormData(prev => prev ? ({ ...prev, image: '' }) : null);
                      }}
                      className="bg-red-500 text-white p-3 rounded-full hover:scale-110 transition-transform"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </>
              ) : (
                <div className="text-center p-6">
                  {isUploading ? (
                    <div className="flex flex-col items-center gap-4">
                      <div className="w-8 h-8 border-2 border-champagne border-t-transparent rounded-full animate-spin" />
                      <p className="text-xs text-paper/40 uppercase tracking-widest">Uploading...</p>
                    </div>
                  ) : (
                    <>
                      <Plus className="text-paper/20 mx-auto mb-4" size={40} />
                      <p className="text-xs text-paper/40 uppercase tracking-widest mb-4">Drag & drop or</p>
                      <label className="bg-white/10 hover:bg-white/20 text-white px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest cursor-pointer transition-all">
                        Browse Files
                        <input type="file" className="hidden" onChange={handleFileChange} accept="image/*" />
                      </label>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex gap-4 mt-12">
          <button 
            onClick={onClose}
            className="flex-1 py-4 text-paper/40 hover:text-white transition-colors uppercase tracking-widest text-xs font-bold"
          >
            Cancel
          </button>
          <button 
            disabled={!formData.title || isUploading}
            onClick={() => onEdit(formData)}
            className="flex-1 py-4 bg-champagne text-obsidian rounded-2xl uppercase tracking-widest text-xs font-bold hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-[0_0_30px_rgba(197,163,93,0.2)]"
          >
            Save Changes
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

// --- Main App ---

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  // Parallax Hero Effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 45, stiffness: 50 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  // Subtle intensities for multi-layered parallax
  const imgX = useTransform(springX, [-0.5, 0.5], [-15, 15]);
  const imgY = useTransform(springY, [-0.5, 0.5], [-15, 15]);
  const frameX = useTransform(springX, [-0.5, 0.5], [8, -8]);
  const frameY = useTransform(springY, [-0.5, 0.5], [8, -8]);
  
  // Subtle rotation for enhanced depth
  const rotateX = useTransform(springY, [-0.5, 0.5], [3, -3]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-3, 3]);
  
  const handleHeroMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    mouseX.set(clientX / innerWidth - 0.5);
    mouseY.set(clientY / innerHeight - 0.5);
  };

  const [selectedProject, setSelectedProject] = useState<ProjectProps | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isAddProjectModalOpen, setIsAddProjectModalOpen] = useState(false);
  const [isEditProjectModalOpen, setIsEditProjectModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<ProjectProps | null>(null);
  const [loginError, setLoginError] = useState("");
  const [projects, setProjects] = useState<ProjectProps[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [siteContent, setSiteContent] = useState({
    executiveMandateImage: "https://picsum.photos/seed/mandate/1200/1600",
    executiveMandateTitle: "Executive Mandate",
    executiveMandateSubtitle: "Design Management",
    conceptSpecialistText: "I’m Rohith Raghunathan, an Interior Designer and Concept Specialist with over 14 years of experience shaping thoughtful interior environments. Based in Dubai, I work across residential, hospitality, and commercial projects, combining creative design thinking with technical expertise.",
    conceptSpecialistImages: [
      "https://picsum.photos/seed/interior1/800/1000",
      "https://picsum.photos/seed/interior2/800/800",
      "https://picsum.photos/seed/interior3/800/800",
      "https://picsum.photos/seed/interior4/800/1000"
    ],
    executiveProjectsText: "A systematic approach to architectural excellence, ensuring every project is delivered with surgical precision and uncompromising luxury standards.",
    socialLinks: {
      linkedin: "https://linkedin.com",
      instagram: "https://instagram.com"
    },
    contactInfo: {
      phone: "+971 50 507 6760",
      email: "info@3idstudio.com",
      location: "Dubai, UAE",
      headline: "Ready to Orchestrate Your Next Masterpiece?",
      subheadline: "Currently accepting executive design management mandates for ultra-luxury developments in the MENA region."
    },
    careerChronology: [] as any[],
    executiveProjectLists: {
      hospitality: [] as any[],
      residential: [] as any[],
      commercial: [] as any[]
    },
    heroContent: {
      tagline: "Interior Design Management Executive",
      name: "ROHITH RAGHUNATHAN",
      subtagline: "Breathing life in Design Concepts",
      credentials: [] as string[]
    },
    documents: [] as { id: string, title: string, url: string, type: string }[]
  });
  const [isEditContentModalOpen, setIsEditContentModalOpen] = useState(false);
  const [editingSection, setEditingSection] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("All");

  useEffect(() => {
    fetchProjects();
    fetchContent();
    const token = localStorage.getItem("admin-token");
    if (token) setIsAdmin(true);
  }, []);

  const fetchContent = async () => {
    try {
      const res = await fetch("/api/content");
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      const data = await res.json();
      if (Object.keys(data).length > 0) setSiteContent(prev => ({ ...prev, ...data }));
    } catch (err) {
      console.error("Failed to fetch content", err);
    }
  };

  const handleUpdateContent = async (newContent: any) => {
    try {
      const res = await fetch("/api/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newContent)
      });
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      const data = await res.json();
      setSiteContent(prev => ({ ...prev, ...data }));
      setIsEditContentModalOpen(false);
      setEditingSection(null);
    } catch (err) {
      console.error("Failed to update content", err);
      alert("Failed to update content");
    }
  };

  const fetchProjects = async () => {
    try {
      const res = await fetch("/api/projects");
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      const data = await res.json();
      setProjects(data);
    } catch (err) {
      console.error("Failed to fetch projects", err);
    }
  };

  const handleLogin = async (password: string) => {
    setLoginError("");
    
    // Client-side fallback for static deployments (e.g. Vercel)
    // This allows the admin mode to work even if the backend is unavailable
    const clientAdminPassword = import.meta.env.VITE_ADMIN_PASSWORD || "admin123";
    
    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password })
      });
      
      if (res.ok) {
        const data = await res.json();
        if (data.success) {
          setIsAdmin(true);
          localStorage.setItem("admin-token", data.token);
          setIsLoginModalOpen(false);
          return;
        }
      }
      
      // If API fails or returns error, check client-side password as fallback
      // This is useful for static hosts like Vercel where the Express server might not be running
      if (password === clientAdminPassword) {
        setIsAdmin(true);
        localStorage.setItem("admin-token", "client-token");
        setIsLoginModalOpen(false);
      } else {
        setLoginError("Invalid password");
      }
    } catch (err) {
      console.error("Login API error, trying fallback", err);
      if (password === clientAdminPassword) {
        setIsAdmin(true);
        localStorage.setItem("admin-token", "client-token");
        setIsLoginModalOpen(false);
      } else {
        setLoginError("Invalid password");
      }
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (!confirm("Are you sure you want to delete this project?")) return;
    try {
      const res = await fetch(`/api/projects/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      fetchProjects();
    } catch (err) {
      console.error("Delete failed", err);
      alert("Failed to delete project");
    }
  };

  const handleEditProject = async (projectData: any) => {
    try {
      const res = await fetch(`/api/projects/${projectData.id}`, {
        method: "POST", // The server uses POST for adding, but I should check if it handles updates
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(projectData)
      });
      if (!res.ok) throw new Error("Update failed");
      fetchProjects();
      setIsEditProjectModalOpen(false);
      setEditingProject(null);
    } catch (err) {
      console.error("Failed to update project", err);
      alert("Failed to update project");
    }
  };

  const handleAddProject = async (projectData: any) => {
    try {
      await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(projectData)
      });
      fetchProjects();
      setIsAddProjectModalOpen(false);
    } catch (err) {
      console.error("Failed to add project", err);
      alert("Failed to add project");
    }
  };

  const handleNextProject = () => {
    if (!selectedProject) return;
    const currentIndex = projects.findIndex(p => p.id === selectedProject.id);
    const nextIndex = (currentIndex + 1) % projects.length;
    setSelectedProject(projects[nextIndex]);
  };

  const handlePrevProject = () => {
    if (!selectedProject) return;
    const currentIndex = projects.findIndex(p => p.id === selectedProject.id);
    const prevIndex = (currentIndex - 1 + projects.length) % projects.length;
    setSelectedProject(projects[prevIndex]);
  };

  return (
    <div className="relative min-h-screen selection:bg-champagne selection:text-obsidian" onMouseMove={handleHeroMouseMove}>
      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      {/* 2026 Design Trend: Film Grain Overlay */}
      <div className="film-grain" />
      
      <CursorFollower />
      
      <Lightbox 
        project={selectedProject} 
        onClose={() => setSelectedProject(null)} 
        onNext={handleNextProject}
        onPrev={handlePrevProject}
      />

      <AnimatePresence>
        {isLoginModalOpen && (
          <motion.div
            key="login-modal-container"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[3000] flex items-center justify-center bg-obsidian/90 backdrop-blur-md p-6"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="glass p-12 rounded-3xl max-w-md w-full"
            >
              <h3 className="text-2xl font-serif text-white mb-6">Admin Access</h3>
              <input 
                type="password" 
                placeholder="Enter Admin Password"
                className={`w-full bg-white/5 border ${loginError ? 'border-red-500' : 'border-white/10'} p-4 rounded-xl text-white mb-2 focus:border-champagne outline-none transition-all`}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleLogin(e.currentTarget.value);
                }}
              />
              {loginError && (
                <p className="text-red-500 text-xs mb-4">{loginError}</p>
              )}
              <div className="flex gap-4 mt-4">
                <button 
                  onClick={() => setIsLoginModalOpen(false)}
                  className="flex-1 py-3 text-paper/40 hover:text-white transition-colors uppercase tracking-widest text-xs font-bold"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => {
                    const input = document.querySelector('input[type="password"]') as HTMLInputElement;
                    handleLogin(input.value);
                  }}
                  className="flex-1 py-3 bg-champagne text-obsidian rounded-xl uppercase tracking-widest text-xs font-bold hover:brightness-110 transition-all"
                >
                  Login
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        <AddProjectModal 
          isOpen={isAddProjectModalOpen}
          onClose={() => setIsAddProjectModalOpen(false)}
          onAdd={handleAddProject}
          isUploading={isUploading}
          setIsUploading={setIsUploading}
        />
        <EditProjectModal 
          isOpen={isEditProjectModalOpen}
          onClose={() => {
            setIsEditProjectModalOpen(false);
            setEditingProject(null);
          }}
          onEdit={handleEditProject}
          project={editingProject}
          isUploading={isUploading}
          setIsUploading={setIsUploading}
        />
      </AnimatePresence>

      <AnimatePresence>
        {isEditContentModalOpen && (
          <motion.div
            key="edit-content-modal-container"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[4500] flex items-center justify-center bg-obsidian/95 backdrop-blur-xl p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="glass p-8 md:p-12 rounded-[2rem] max-w-2xl w-full my-auto"
            >
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-3xl font-serif text-white">Edit Site Content</h3>
                <button onClick={() => setIsEditContentModalOpen(false)} className="text-paper/40 hover:text-white transition-colors">
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-8">
                {editingSection === "executiveMandate" && (
                  <div key="edit-mandate" className="space-y-6">
                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-paper/40 mb-2 block">Title</label>
                      <input 
                        type="text"
                        value={siteContent.executiveMandateTitle}
                        onChange={(e) => setSiteContent(prev => ({ ...prev, executiveMandateTitle: e.target.value }))}
                        className="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white focus:border-champagne outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-paper/40 mb-2 block">Subtitle</label>
                      <input 
                        type="text"
                        value={siteContent.executiveMandateSubtitle}
                        onChange={(e) => setSiteContent(prev => ({ ...prev, executiveMandateSubtitle: e.target.value }))}
                        className="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white focus:border-champagne outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-paper/40 mb-4 block">Executive Mandate Image</label>
                      <div className="relative aspect-video bg-white/5 border-2 border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center overflow-hidden group">
                        {siteContent.executiveMandateImage ? (
                          <>
                            <img src={siteContent.executiveMandateImage} alt="Preview" className="absolute inset-0 w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                              <label className="bg-champagne text-obsidian px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest cursor-pointer transition-all hover:scale-105">
                                Change Image
                                <input 
                                  type="file" 
                                  className="hidden" 
                                  onChange={async (e) => {
                                    const file = e.target.files?.[0];
                                    if (!file) return;
                                    setIsUploading(true);
                                    const data = new FormData();
                                    data.append('file', file);
                                    try {
                                      const res = await fetch('/api/upload', { method: 'POST', body: data });
                                      const result = await res.json();
                                      handleUpdateContent({ executiveMandateImage: result.url });
                                    } catch (err) {
                                      console.error('Upload failed', err);
                                    } finally {
                                      setIsUploading(false);
                                    }
                                  }} 
                                  accept="image/*" 
                                />
                              </label>
                              <button 
                                type="button"
                                onClick={() => handleUpdateContent({ executiveMandateImage: "" })}
                                className="bg-red-500 text-white p-2 rounded-full hover:scale-110 transition-all"
                                title="Remove Image"
                              >
                                <Trash2 size={18} />
                              </button>
                            </div>
                          </>
                        ) : (
                          <div className="text-center">
                            <Plus className="text-paper/20 mx-auto mb-4" size={40} />
                            <label className="bg-white/10 hover:bg-white/20 text-white px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest cursor-pointer transition-all">
                              Upload Image
                              <input type="file" className="hidden" onChange={async (e) => {
                                    const file = e.target.files?.[0];
                                    if (!file) return;
                                    setIsUploading(true);
                                    const data = new FormData();
                                    data.append('file', file);
                                    try {
                                      const res = await fetch('/api/upload', { method: 'POST', body: data });
                                      const result = await res.json();
                                      handleUpdateContent({ executiveMandateImage: result.url });
                                    } catch (err) {
                                      console.error('Upload failed', err);
                                    } finally {
                                      setIsUploading(false);
                                    }
                                  }} accept="image/*" />
                            </label>
                          </div>
                        )}
                      </div>
                    </div>
                    <button 
                      onClick={() => handleUpdateContent({ 
                        executiveMandateTitle: siteContent.executiveMandateTitle,
                        executiveMandateSubtitle: siteContent.executiveMandateSubtitle,
                        executiveMandateImage: siteContent.executiveMandateImage
                      })}
                      className="w-full py-4 bg-champagne text-obsidian rounded-2xl uppercase tracking-widest text-xs font-bold hover:brightness-110 transition-all"
                    >
                      Save Changes
                    </button>
                  </div>
                )}

                {editingSection === "conceptSpecialist" && (
                  <div key="edit-specialist" className="space-y-6">
                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-paper/40 mb-2 block">Bio Text</label>
                      <textarea 
                        value={siteContent.conceptSpecialistText}
                        onChange={(e) => setSiteContent(prev => ({ ...prev, conceptSpecialistText: e.target.value }))}
                        className="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white focus:border-champagne outline-none transition-all h-32 resize-none"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-paper/40 mb-4 block">Bio Images (4)</label>
                      <div className="grid grid-cols-4 gap-4">
                        {siteContent.conceptSpecialistImages.map((img, idx) => (
                          <div key={`bio-img-${idx}`} className="relative aspect-square bg-white/5 border border-white/10 rounded-xl overflow-hidden group">
                            {img ? (
                              <>
                                <img src={img} alt={`Bio ${idx}`} className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                  <label className="p-2 bg-champagne text-obsidian rounded-full cursor-pointer hover:scale-110 transition-transform">
                                    <Plus size={16} />
                                    <input 
                                      type="file" 
                                      className="hidden" 
                                      onChange={async (e) => {
                                        const file = e.target.files?.[0];
                                        if (!file) return;
                                        setIsUploading(true);
                                        const data = new FormData();
                                        data.append('file', file);
                                        try {
                                          const res = await fetch('/api/upload', { method: 'POST', body: data });
                                          const result = await res.json();
                                          const newImages = [...siteContent.conceptSpecialistImages];
                                          newImages[idx] = result.url;
                                          setSiteContent(prev => ({ ...prev, conceptSpecialistImages: newImages }));
                                        } catch (err) {
                                          console.error('Upload failed', err);
                                        } finally {
                                          setIsUploading(false);
                                        }
                                      }} 
                                      accept="image/*" 
                                    />
                                  </label>
                                  <button 
                                    type="button"
                                    onClick={() => {
                                      const newImages = [...siteContent.conceptSpecialistImages];
                                      newImages[idx] = "";
                                      setSiteContent(prev => ({ ...prev, conceptSpecialistImages: newImages }));
                                    }}
                                    className="p-2 bg-red-500 text-white rounded-full hover:scale-110 transition-transform"
                                  >
                                    <Trash2 size={16} />
                                  </button>
                                </div>
                              </>
                            ) : (
                              <div className="w-full h-full flex items-center justify-center">
                                <label className="p-4 bg-white/5 border border-dashed border-white/20 rounded-full cursor-pointer hover:bg-white/10 transition-colors">
                                  <Plus size={24} className="text-paper/40" />
                                  <input 
                                    type="file" 
                                    className="hidden" 
                                    onChange={async (e) => {
                                      const file = e.target.files?.[0];
                                      if (!file) return;
                                      setIsUploading(true);
                                      const data = new FormData();
                                      data.append('file', file);
                                      try {
                                        const res = await fetch('/api/upload', { method: 'POST', body: data });
                                        const result = await res.json();
                                        const newImages = [...siteContent.conceptSpecialistImages];
                                        newImages[idx] = result.url;
                                        setSiteContent(prev => ({ ...prev, conceptSpecialistImages: newImages }));
                                      } catch (err) {
                                        console.error('Upload failed', err);
                                      } finally {
                                        setIsUploading(false);
                                      }
                                    }} 
                                    accept="image/*" 
                                  />
                                </label>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                    <button 
                      onClick={() => handleUpdateContent({ 
                        conceptSpecialistText: siteContent.conceptSpecialistText,
                        conceptSpecialistImages: siteContent.conceptSpecialistImages
                      })}
                      className="w-full py-4 bg-champagne text-obsidian rounded-2xl uppercase tracking-widest text-xs font-bold hover:brightness-110 transition-all"
                    >
                      Save Changes
                    </button>
                  </div>
                )}

                {editingSection === "executiveProjects" && (
                  <div key="edit-projects" className="space-y-6">
                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-paper/40 mb-2 block">Section Description</label>
                      <textarea 
                        value={siteContent.executiveProjectsText}
                        onChange={(e) => setSiteContent(prev => ({ ...prev, executiveProjectsText: e.target.value }))}
                        className="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white focus:border-champagne outline-none transition-all h-32 resize-none"
                      />
                    </div>
                    
                    <div className="space-y-4">
                      <label className="text-[10px] uppercase tracking-widest text-paper/40 mb-2 block">Project Lists</label>
                      {(['hospitality', 'residential', 'commercial'] as const).map(cat => (
                        <div key={cat} className="glass p-4 rounded-xl border border-white/5">
                          <h4 className="text-xs font-bold uppercase tracking-widest text-champagne mb-4">{cat}</h4>
                          <div className="space-y-2">
                            {siteContent.executiveProjectLists[cat].map((proj, idx) => (
                              <div key={`${cat}-${idx}`} className="flex gap-2">
                                <input 
                                  value={proj.name}
                                  onChange={(e) => {
                                    const newList = [...siteContent.executiveProjectLists[cat]];
                                    newList[idx].name = e.target.value;
                                    setSiteContent(prev => ({
                                      ...prev,
                                      executiveProjectLists: { ...prev.executiveProjectLists, [cat]: newList }
                                    }));
                                  }}
                                  className="flex-1 bg-white/5 border border-white/10 p-2 rounded-lg text-xs text-white"
                                />
                                <input 
                                  value={proj.location}
                                  onChange={(e) => {
                                    const newList = [...siteContent.executiveProjectLists[cat]];
                                    newList[idx].location = e.target.value;
                                    setSiteContent(prev => ({
                                      ...prev,
                                      executiveProjectLists: { ...prev.executiveProjectLists, [cat]: newList }
                                    }));
                                  }}
                                  className="w-32 bg-white/5 border border-white/10 p-2 rounded-lg text-xs text-white"
                                />
                                <button 
                                  onClick={() => {
                                    const newList = siteContent.executiveProjectLists[cat].filter((_, i) => i !== idx);
                                    setSiteContent(prev => ({
                                      ...prev,
                                      executiveProjectLists: { ...prev.executiveProjectLists, [cat]: newList }
                                    }));
                                  }}
                                  className="text-red-500 p-2"
                                >
                                  <Trash2 size={14} />
                                </button>
                              </div>
                            ))}
                            <button 
                              onClick={() => {
                                const newList = [...siteContent.executiveProjectLists[cat], { name: 'New Project', location: 'Location' }];
                                setSiteContent(prev => ({
                                  ...prev,
                                  executiveProjectLists: { ...prev.executiveProjectLists, [cat]: newList }
                                }));
                              }}
                              className="w-full py-2 border border-dashed border-white/10 rounded-lg text-[10px] uppercase tracking-widest text-paper/40 hover:text-white transition-colors"
                            >
                              + Add Project
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    <button 
                      onClick={() => handleUpdateContent({ 
                        executiveProjectsText: siteContent.executiveProjectsText,
                        executiveProjectLists: siteContent.executiveProjectLists
                      })}
                      className="w-full py-4 bg-champagne text-obsidian rounded-2xl uppercase tracking-widest text-xs font-bold hover:brightness-110 transition-all"
                    >
                      Save Changes
                    </button>
                  </div>
                )}

                {editingSection === "socialLinks" && (
                  <div key="edit-social" className="space-y-6">
                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-paper/40 mb-2 block">LinkedIn URL</label>
                      <input 
                        type="text"
                        value={siteContent.socialLinks.linkedin}
                        onChange={(e) => setSiteContent(prev => ({ ...prev, socialLinks: { ...prev.socialLinks, linkedin: e.target.value } }))}
                        className="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white focus:border-champagne outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-paper/40 mb-2 block">Instagram URL</label>
                      <input 
                        type="text"
                        value={siteContent.socialLinks.instagram}
                        onChange={(e) => setSiteContent(prev => ({ ...prev, socialLinks: { ...prev.socialLinks, instagram: e.target.value } }))}
                        className="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white focus:border-champagne outline-none transition-all"
                      />
                    </div>
                    <button 
                      onClick={() => handleUpdateContent({ socialLinks: siteContent.socialLinks })}
                      className="w-full py-4 bg-champagne text-obsidian rounded-2xl uppercase tracking-widest text-xs font-bold hover:brightness-110 transition-all"
                    >
                      Save Changes
                    </button>
                  </div>
                )}

                {editingSection === "contactInfo" && (
                  <div key="edit-contact" className="space-y-6">
                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-paper/40 mb-2 block">Headline</label>
                      <input 
                        type="text"
                        value={siteContent.contactInfo.headline}
                        onChange={(e) => setSiteContent(prev => ({ ...prev, contactInfo: { ...prev.contactInfo, headline: e.target.value } }))}
                        className="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white focus:border-champagne outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-paper/40 mb-2 block">Subheadline</label>
                      <textarea 
                        value={siteContent.contactInfo.subheadline}
                        onChange={(e) => setSiteContent(prev => ({ ...prev, contactInfo: { ...prev.contactInfo, subheadline: e.target.value } }))}
                        className="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white focus:border-champagne outline-none transition-all h-24 resize-none"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] uppercase tracking-widest text-paper/40 mb-2 block">Phone</label>
                        <input 
                          type="text"
                          value={siteContent.contactInfo.phone}
                          onChange={(e) => setSiteContent(prev => ({ ...prev, contactInfo: { ...prev.contactInfo, phone: e.target.value } }))}
                          className="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white focus:border-champagne outline-none transition-all"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] uppercase tracking-widest text-paper/40 mb-2 block">Email</label>
                        <input 
                          type="text"
                          value={siteContent.contactInfo.email}
                          onChange={(e) => setSiteContent(prev => ({ ...prev, contactInfo: { ...prev.contactInfo, email: e.target.value } }))}
                          className="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white focus:border-champagne outline-none transition-all"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-paper/40 mb-2 block">Location</label>
                      <input 
                        type="text"
                        value={siteContent.contactInfo.location}
                        onChange={(e) => setSiteContent(prev => ({ ...prev, contactInfo: { ...prev.contactInfo, location: e.target.value } }))}
                        className="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white focus:border-champagne outline-none transition-all"
                      />
                    </div>
                    <button 
                      onClick={() => handleUpdateContent({ contactInfo: siteContent.contactInfo })}
                      className="w-full py-4 bg-champagne text-obsidian rounded-2xl uppercase tracking-widest text-xs font-bold hover:brightness-110 transition-all"
                    >
                      Save Changes
                    </button>
                  </div>
                )}

                {editingSection === "heroContent" && (
                  <div key="edit-hero" className="space-y-6">
                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-paper/40 mb-2 block">Hero Tagline</label>
                      <input 
                        type="text"
                        value={siteContent.heroContent.tagline}
                        onChange={(e) => setSiteContent(prev => ({ ...prev, heroContent: { ...prev.heroContent, tagline: e.target.value } }))}
                        className="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white focus:border-champagne outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-paper/40 mb-2 block">Name</label>
                      <input 
                        type="text"
                        value={siteContent.heroContent.name}
                        onChange={(e) => setSiteContent(prev => ({ ...prev, heroContent: { ...prev.heroContent, name: e.target.value } }))}
                        className="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white focus:border-champagne outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-paper/40 mb-2 block">Subtagline</label>
                      <input 
                        type="text"
                        value={siteContent.heroContent.subtagline}
                        onChange={(e) => setSiteContent(prev => ({ ...prev, heroContent: { ...prev.heroContent, subtagline: e.target.value } }))}
                        className="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white focus:border-champagne outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-paper/40 mb-2 block">Credentials</label>
                      <div className="space-y-2">
                        {siteContent.heroContent.credentials.map((cred, idx) => (
                          <div key={`cred-edit-${idx}`} className="flex gap-2">
                            <input 
                              value={cred}
                              onChange={(e) => {
                                const newCreds = [...siteContent.heroContent.credentials];
                                newCreds[idx] = e.target.value;
                                setSiteContent(prev => ({ ...prev, heroContent: { ...prev.heroContent, credentials: newCreds } }));
                              }}
                              className="flex-1 bg-white/5 border border-white/10 p-2 rounded-lg text-xs text-white"
                            />
                            <button 
                              onClick={() => {
                                const newCreds = siteContent.heroContent.credentials.filter((_, i) => i !== idx);
                                setSiteContent(prev => ({ ...prev, heroContent: { ...prev.heroContent, credentials: newCreds } }));
                              }}
                              className="text-red-500 p-2"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        ))}
                        <button 
                          onClick={() => {
                            const newCreds = [...siteContent.heroContent.credentials, "New Credential"];
                            setSiteContent(prev => ({ ...prev, heroContent: { ...prev.heroContent, credentials: newCreds } }));
                          }}
                          className="w-full py-2 border border-dashed border-white/10 rounded-lg text-[10px] uppercase tracking-widest text-paper/40 hover:text-white transition-colors"
                        >
                          + Add Credential
                        </button>
                      </div>
                    </div>
                    <button 
                      onClick={() => handleUpdateContent({ heroContent: siteContent.heroContent })}
                      className="w-full py-4 bg-champagne text-obsidian rounded-2xl uppercase tracking-widest text-xs font-bold hover:brightness-110 transition-all"
                    >
                      Save Changes
                    </button>
                  </div>
                )}

                {editingSection === "careerChronology" && (
                  <div key="edit-chronology" className="space-y-6">
                    <label className="text-[10px] uppercase tracking-widest text-paper/40 mb-2 block">Timeline Entries</label>
                    <div className="space-y-8">
                      {siteContent.careerChronology.map((entry, idx) => (
                        <div key={`edit-chron-${entry.id ? `id-${entry.id}` : `idx-${idx}`}`} className="glass p-6 rounded-2xl border border-white/10 space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="text-[8px] uppercase tracking-widest text-paper/30 mb-1 block">Period</label>
                              <input 
                                value={entry.period}
                                onChange={(e) => {
                                  const newList = [...siteContent.careerChronology];
                                  newList[idx].period = e.target.value;
                                  setSiteContent(prev => ({ ...prev, careerChronology: newList }));
                                }}
                                className="w-full bg-white/5 border border-white/10 p-2 rounded-lg text-xs text-white"
                              />
                            </div>
                            <div>
                              <label className="text-[8px] uppercase tracking-widest text-paper/30 mb-1 block">Company</label>
                              <input 
                                value={entry.company}
                                onChange={(e) => {
                                  const newList = [...siteContent.careerChronology];
                                  newList[idx].company = e.target.value;
                                  setSiteContent(prev => ({ ...prev, careerChronology: newList }));
                                }}
                                className="w-full bg-white/5 border border-white/10 p-2 rounded-lg text-xs text-white"
                              />
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="text-[8px] uppercase tracking-widest text-paper/30 mb-1 block">Location</label>
                              <input 
                                value={entry.location}
                                onChange={(e) => {
                                  const newList = [...siteContent.careerChronology];
                                  newList[idx].location = e.target.value;
                                  setSiteContent(prev => ({ ...prev, careerChronology: newList }));
                                }}
                                className="w-full bg-white/5 border border-white/10 p-2 rounded-lg text-xs text-white"
                              />
                            </div>
                            <div>
                              <label className="text-[8px] uppercase tracking-widest text-paper/30 mb-1 block">Role</label>
                              <input 
                                value={entry.role}
                                onChange={(e) => {
                                  const newList = [...siteContent.careerChronology];
                                  newList[idx].role = e.target.value;
                                  setSiteContent(prev => ({ ...prev, careerChronology: newList }));
                                }}
                                className="w-full bg-white/5 border border-white/10 p-2 rounded-lg text-xs text-white"
                              />
                            </div>
                          </div>
                          <div>
                            <label className="text-[8px] uppercase tracking-widest text-paper/30 mb-1 block">Bullets (One per line)</label>
                            <textarea 
                              value={entry.bullets.join('\n')}
                              onChange={(e) => {
                                const newList = [...siteContent.careerChronology];
                                newList[idx].bullets = e.target.value.split('\n');
                                setSiteContent(prev => ({ ...prev, careerChronology: newList }));
                              }}
                              className="w-full bg-white/5 border border-white/10 p-2 rounded-lg text-xs text-white h-24 resize-none"
                            />
                          </div>
                          <button 
                            onClick={() => {
                              const newList = siteContent.careerChronology.filter((_, i) => i !== idx);
                              setSiteContent(prev => ({ ...prev, careerChronology: newList }));
                            }}
                            className="text-red-500 text-[10px] uppercase tracking-widest font-bold"
                          >
                            Remove Entry
                          </button>
                        </div>
                      ))}
                      <button 
                        onClick={() => {
                          const newList = [...siteContent.careerChronology, { id: Date.now().toString() + Math.random().toString(36).substr(2, 9), period: 'Year', company: 'Company', location: 'Location', role: 'Role', bullets: ['Bullet 1'] }];
                          setSiteContent(prev => ({ ...prev, careerChronology: newList }));
                        }}
                        className="w-full py-4 border border-dashed border-white/10 rounded-2xl text-[10px] uppercase tracking-widest text-paper/40 hover:text-white transition-colors"
                      >
                        + Add Timeline Entry
                      </button>
                    </div>
                    <button 
                      onClick={() => handleUpdateContent({ careerChronology: siteContent.careerChronology })}
                      className="w-full py-4 bg-champagne text-obsidian rounded-2xl uppercase tracking-widest text-xs font-bold hover:brightness-110 transition-all"
                    >
                      Save Changes
                    </button>
                  </div>
                )}

                {editingSection === "documents" && (
                  <div key="edit-documents" className="space-y-6">
                    <div className="space-y-4">
                      <label className="text-[10px] uppercase tracking-widest text-paper/40 mb-2 block">Manage Documents (PDF/DOCX)</label>
                      {siteContent.documents.map((doc, idx) => (
                        <div key={doc.id || idx} className="glass p-4 rounded-xl border border-white/5 space-y-3">
                          <div className="flex gap-2">
                            <input 
                              placeholder="Document Title"
                              value={doc.title}
                              onChange={(e) => {
                                const newDocs = [...siteContent.documents];
                                newDocs[idx].title = e.target.value;
                                setSiteContent(prev => ({ ...prev, documents: newDocs }));
                              }}
                              className="flex-1 bg-white/5 border border-white/10 p-2 rounded-lg text-xs text-white"
                            />
                            <span className="bg-champagne/10 text-champagne px-2 py-1 rounded text-[8px] font-bold self-center">
                              {doc.type || 'FILE'}
                            </span>
                            <button 
                              onClick={() => {
                                const newDocs = siteContent.documents.filter((_, i) => i !== idx);
                                setSiteContent(prev => ({ ...prev, documents: newDocs }));
                              }}
                              className="text-red-500 p-2"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                          <div className="flex items-center gap-2">
                            <input 
                              readOnly
                              value={doc.url}
                              className="flex-1 bg-white/5 border border-white/10 p-2 rounded-lg text-[10px] text-paper/40 italic"
                            />
                            <label className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest cursor-pointer transition-all">
                              Replace
                              <input 
                                type="file" 
                                className="hidden" 
                                onChange={async (e) => {
                                  const file = e.target.files?.[0];
                                  if (!file) return;
                                  setIsUploading(true);
                                  const data = new FormData();
                                  data.append('file', file);
                                  try {
                                    const res = await fetch('/api/upload', { method: 'POST', body: data });
                                    const result = await res.json();
                                    const newDocs = [...siteContent.documents];
                                    newDocs[idx].url = result.url;
                                    newDocs[idx].type = result.type;
                                    setSiteContent(prev => ({ ...prev, documents: newDocs }));
                                  } catch (err) {
                                    console.error('Upload failed', err);
                                  } finally {
                                    setIsUploading(false);
                                  }
                                }} 
                              />
                            </label>
                          </div>
                        </div>
                      ))}
                      <button 
                        onClick={() => {
                          const newDocs = [...siteContent.documents, { id: Date.now().toString(), title: 'New Document', url: '', type: 'PDF' }];
                          setSiteContent(prev => ({ ...prev, documents: newDocs }));
                        }}
                        className="w-full py-3 border border-dashed border-white/10 rounded-xl text-[10px] uppercase tracking-widest text-paper/40 hover:text-white transition-colors"
                      >
                        + Add Document
                      </button>
                    </div>
                    <button 
                      onClick={() => handleUpdateContent({ documents: siteContent.documents })}
                      className="w-full py-4 bg-champagne text-obsidian rounded-2xl uppercase tracking-widest text-xs font-bold hover:brightness-110 transition-all"
                    >
                      Save All Documents
                    </button>
                  </div>
                )}

                {editingSection === "uploadGuide" && (
                  <div key="edit-guide" className="space-y-6 text-paper/60 text-sm leading-relaxed">
                    <h4 className="text-white font-serif text-xl mb-4">Step-by-Step Upload Process</h4>
                    <ol className="list-decimal list-inside space-y-4">
                      <li>
                        <strong className="text-champagne">Prepare your files:</strong> Ensure images are in JPG/PNG format and documents are PDF or DOCX. Recommended image width is 1200px+.
                      </li>
                      <li>
                        <strong className="text-champagne">Navigate to Admin:</strong> Click the "Admin" link in the footer and enter the password <code className="bg-white/5 px-2 py-1 rounded">admin123</code>.
                      </li>
                      <li>
                        <strong className="text-champagne">Select Section:</strong> Hover over any section (Hero, About, Projects) and click the <Edit2 size={12} className="inline" /> icon.
                      </li>
                      <li>
                        <strong className="text-champagne">Upload/Replace:</strong> Click "Browse Files" or "Replace" to select a file from your computer.
                      </li>
                      <li>
                        <strong className="text-champagne">Wait for Confirmation:</strong> A spinner will appear during upload. Once finished, the preview will update automatically.
                      </li>
                      <li>
                        <strong className="text-champagne">Save Changes:</strong> Crucially, click the <span className="text-white font-bold">"Save Changes"</span> button at the bottom of the modal to persist your updates to the server.
                      </li>
                    </ol>
                    <div className="p-4 bg-champagne/5 border border-champagne/20 rounded-xl mt-6 space-y-2">
                      <p className="text-xs italic">Note: All uploaded files are securely saved in the <code className="text-champagne">/uploads</code> folder on the server and are automatically renamed with a timestamp to prevent overwriting.</p>
                      <p className="text-[10px] text-red-400/60 leading-tight">
                        <strong>Vercel Deployment Note:</strong> Vercel is a static/serverless host and does not support persistent local file storage. Uploads and content changes made via this admin panel will NOT persist on Vercel. For a fully functional admin panel on a live site, consider hosting on a persistent platform like Render, Railway, or DigitalOcean.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-champagne origin-left z-[1001]"
        style={{ scaleX }}
      />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-[1000] px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center glass px-8 py-4 rounded-full">
          <div className="flex flex-col">
            <div className="text-2xl font-serif font-bold tracking-tighter text-white">
              3ID Studio<span className="text-champagne">.</span>
            </div>
            <div className="hidden sm:block text-[8px] uppercase tracking-[0.2em] text-champagne/60 -mt-1">
              Breathing life in Design Concepts
            </div>
          </div>
          
          <div className="hidden md:flex gap-8 text-xs uppercase tracking-[0.2em] font-medium">
            {['About', 'Project', 'History', 'Portfolio', 'Documents', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-champagne transition-colors">
                {item}
              </a>
            ))}
          </div>

          <button 
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-[999] bg-obsidian/95 backdrop-blur-2xl pt-32 px-12"
          >
            <div className="flex flex-col gap-8 text-4xl font-serif">
              {['About', 'Project', 'History', 'Portfolio', 'Documents', 'Contact'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`} 
                  onClick={() => setIsMenuOpen(false)}
                  className="hover:text-champagne transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden pt-20 px-6">
        {/* Technical Grid Background */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]">
          <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(#c5a35d 1px, transparent 1px), linear-gradient(90deg, #c5a35d 1px, transparent 1px)', backgroundSize: '100px 100px' }} />
        </div>

        <div className="max-w-7xl w-full grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-7 z-10 relative">
            {isAdmin && (
              <button 
                onClick={() => {
                  setEditingSection("heroContent");
                  setIsEditContentModalOpen(true);
                }}
                className="absolute -top-12 left-0 z-50 bg-champagne text-obsidian px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest"
              >
                Edit Hero Content
              </button>
            )}
            <div className="flex items-center gap-4 mb-8">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: 40 }}
                transition={{ duration: 1 }}
                className="h-[1px] bg-champagne"
              />
              <RevealText>
                <span className="text-[10px] uppercase tracking-[0.6em] text-champagne font-bold">
                  {siteContent.heroContent.tagline}
                </span>
              </RevealText>
            </div>
            
            <RevealText>
              <h1 className="font-display font-normal text-fluid-h1 leading-[0.85] tracking-tighter mb-10 text-white">
                {siteContent.heroContent.name.split(' ').map((part, i) => (
                  <React.Fragment key={`hero-name-part-${i}`}>
                    {part}{i === 0 && <br />}
                  </React.Fragment>
                ))}
              </h1>
            </RevealText>
            <RevealText>
              <p className="text-champagne text-sm uppercase tracking-[0.4em] mb-12 -mt-6">
                {siteContent.heroContent.subtagline}
              </p>
            </RevealText>

            <div className="grid grid-cols-12 gap-8 items-start">
              <div className="col-span-1 hidden md:block">
                <div className="writing-mode-vertical text-[10px] uppercase tracking-[0.4em] text-paper/20 whitespace-nowrap origin-top-left rotate-180">
                  EST. 2026 / DUBAI
                </div>
              </div>
              <div className="col-span-11 md:col-span-10">
                <RevealText>
                  <ul className="text-paper/60 text-sm md:text-base mb-12 space-y-2 font-light list-none">
                    {siteContent.heroContent.credentials.map((cred, i) => (
                      <li key={`hero-cred-${i}`} className="flex items-start gap-2">
                        <span className="text-champagne mt-1.5 w-1.5 h-1.5 rounded-full bg-champagne shrink-0" />
                        {cred}
                      </li>
                    ))}
                  </ul>
                </RevealText>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 }}
                  className="flex items-center gap-8"
                >
                  <a 
                    href="https://docs.google.com/forms/d/e/1FAIpQLSdrotRYK_q8VS41OVtqmUdjNg1m8tFBnrD79EasIGbqW-KZOQ/viewform?hl=en" 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    <MagneticButton className="rounded-full border border-champagne/30 bg-champagne/5 text-champagne px-8 py-4 hover:bg-champagne hover:text-obsidian transition-all duration-500 backdrop-blur-sm shadow-[0_0_20px_rgba(197,163,93,0.1)] group">
                      <span className="flex items-center gap-3 uppercase tracking-[0.2em] text-[11px] font-bold text-champagne group-hover:text-obsidian transition-colors">
                        Suppliers' Registry 
                        <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </span>
                    </MagneticButton>
                  </a>
                  <div className="hidden sm:block">
                    <div className="text-[10px] uppercase tracking-[0.2em] text-paper/30 mb-1">Status</div>
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-xs font-medium text-paper/60">Available for Mandates</span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
          
          <div className="md:col-span-5 relative aspect-[3/4] md:h-[75vh] overflow-hidden rounded-3xl glass group" style={{ perspective: "1000px" }}>
            <motion.div 
              className="absolute inset-4 border border-champagne/20 rounded-2xl z-20 pointer-events-none"
              style={{ x: frameX, y: frameY }}
            />
            {/* Edge Fade Effect */}
            <div className="absolute inset-0 z-10 pointer-events-none shadow-[inset_0_0_120px_rgba(10,10,10,0.9)]" />
            {siteContent.executiveMandateImage ? (
              <motion.img
                src={siteContent.executiveMandateImage}
                alt="Rohith Raghunathan"
                className="w-full h-full object-cover brightness-90"
                style={{
                  x: imgX,
                  y: imgY,
                  rotateX,
                  rotateY,
                  scale: 1.1
                }}
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-full h-full bg-white/5 flex items-center justify-center">
                <Layers className="text-champagne/10" size={120} />
              </div>
            )}
            {isAdmin && (
              <button 
                onClick={() => {
                  setEditingSection("executiveMandate");
                  setIsEditContentModalOpen(true);
                }}
                className="absolute top-4 left-4 z-50 bg-champagne text-obsidian p-2 rounded-full shadow-lg hover:scale-110 transition-transform"
              >
                <Plus size={16} />
              </button>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent opacity-60" />
            
            {/* Technical Coordinates Overlay */}
            <motion.div 
              className="absolute top-8 right-8 z-30 text-right"
              style={{ x: frameX, y: frameY }}
            >
              <div className="text-[10px] font-mono text-champagne/40">25.2048° N</div>
              <div className="text-[10px] font-mono text-champagne/40">55.2708° E</div>
            </motion.div>

            <motion.div 
              className="absolute bottom-10 left-10 z-30"
              style={{ x: frameX, y: frameY }}
            >
              <div className="text-[10px] uppercase tracking-[0.3em] text-champagne font-bold mb-2">{siteContent.executiveMandateTitle || "Executive Mandate"}</div>
              <div className="text-2xl font-display font-medium text-white">{siteContent.executiveMandateSubtitle || "Design Management"}</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section id="about" className="py-32 px-6 relative overflow-hidden bg-obsidian/50 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-16 items-center">
          <div className="md:col-span-5 relative">
            {isAdmin && (
              <button 
                onClick={() => {
                  setEditingSection("conceptSpecialist");
                  setIsEditContentModalOpen(true);
                }}
                className="absolute -top-12 right-0 z-50 bg-champagne text-obsidian px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest"
              >
                Edit Bio & Images
              </button>
            )}
            <RevealText>
              <h2 className="text-fluid-h2 mb-8">Concept <br /><span className="italic">Specialist</span></h2>
            </RevealText>
            <div className="w-24 h-[1px] bg-champagne/30 mb-8" />
            <RevealText>
              <div className="space-y-6 text-paper/60 text-lg font-light leading-relaxed">
                {siteContent.conceptSpecialistText.split('\n\n').map((para, i) => (
                  <p key={`bio-para-${i}`}>{para}</p>
                ))}
              </div>
            </RevealText>
          </div>
          <div className="md:col-span-7 grid grid-cols-2 gap-4">
            <div className="space-y-4 pt-12">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden glass p-1">
                {siteContent.conceptSpecialistImages[0] ? (
                  <img src={siteContent.conceptSpecialistImages[0]} alt="Interior Sketch" className="w-full h-full object-cover rounded-xl opacity-30 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-700" referrerPolicy="no-referrer" />
                ) : (
                  <div className="w-full h-full bg-white/5 rounded-xl flex items-center justify-center">
                    <Edit2 className="text-white/5" size={32} />
                  </div>
                )}
              </div>
              <div className="aspect-square rounded-2xl overflow-hidden glass p-1">
                {siteContent.conceptSpecialistImages[1] ? (
                  <img src={siteContent.conceptSpecialistImages[1]} alt="Detailing" className="w-full h-full object-cover rounded-xl opacity-30 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-700" referrerPolicy="no-referrer" />
                ) : (
                  <div className="w-full h-full bg-white/5 rounded-xl flex items-center justify-center">
                    <Edit2 className="text-white/5" size={32} />
                  </div>
                )}
              </div>
            </div>
            <div className="space-y-4">
              <div className="aspect-square rounded-2xl overflow-hidden glass p-1">
                {siteContent.conceptSpecialistImages[2] ? (
                  <img src={siteContent.conceptSpecialistImages[2]} alt="Visualization" className="w-full h-full object-cover rounded-xl opacity-30 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-700" referrerPolicy="no-referrer" />
                ) : (
                  <div className="w-full h-full bg-white/5 rounded-xl flex items-center justify-center">
                    <Edit2 className="text-white/5" size={32} />
                  </div>
                )}
              </div>
              <div className="aspect-[4/5] rounded-2xl overflow-hidden glass p-1">
                {siteContent.conceptSpecialistImages[3] ? (
                  <img src={siteContent.conceptSpecialistImages[3]} alt="Concept" className="w-full h-full object-cover rounded-xl opacity-30 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-700" referrerPolicy="no-referrer" />
                ) : (
                  <div className="w-full h-full bg-white/5 rounded-xl flex items-center justify-center">
                    <Edit2 className="text-white/5" size={32} />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Design Methodology Section (Merged to Home Page Flow) */}
      <section id="methodology" className="py-32 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20">
            <RevealText>
              <h2 className="text-fluid-h2 mb-8">
                Design <span className="text-champagne italic">Methodology</span>
              </h2>
            </RevealText>
            <RevealText>
              <p className="text-paper/40 max-w-2xl text-lg font-light">
                A systematic approach to architectural excellence, ensuring every project is delivered with surgical precision and uncompromising luxury standards.
              </p>
            </RevealText>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            <PhaseCard 
              number="PHASE 01"
              title="INITIATION"
              description="Feasibility studies, stakeholder alignment, and project charter development."
              delay={0.1}
            />
            <PhaseCard 
              number="PHASE 02"
              title="CONCEPT"
              description="Functional Design layout that aligns with the client's needs and the purpose of the space."
              delay={0.2}
            />
            <PhaseCard 
              number="PHASE 03"
              title="PLANNING"
              description="Budget control, FF&E scheduling, and consultant pre-qualification."
              delay={0.3}
            />
            <PhaseCard 
              number="PHASE 04"
              title="EXECUTION"
              description="Design QA/QC, vendor management, and luxury standard site supervision."
              delay={0.4}
            />
            <PhaseCard 
              number="PHASE 05"
              title="CLOSURE"
              description="Snag list resolution, project handover, and post-occupancy evaluation."
              delay={0.5}
            />
          </div>
        </div>
      </section>

      {/* Project Section */}
      <section id="project" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20">
            <RevealText>
              <h2 className="text-fluid-h2 mb-8">
                Executive <span className="text-champagne italic">Projects</span>
              </h2>
            </RevealText>
            <div className="relative">
              {isAdmin && (
                <button 
                  onClick={() => {
                    setEditingSection("executiveProjects");
                    setIsEditContentModalOpen(true);
                  }}
                  className="absolute -top-12 right-0 z-50 bg-champagne text-obsidian px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest"
                >
                  Edit Text
                </button>
              )}
              <RevealText>
                <p className="text-paper/40 max-w-2xl text-lg font-light">
                  {siteContent.executiveProjectsText}
                </p>
              </RevealText>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {/* Hospitality */}
            <div className="glass p-8 rounded-3xl border-t-2 border-t-champagne/40">
              <h3 className="text-2xl font-serif text-white mb-8 flex items-center gap-3">
                <span className="text-xs font-mono text-champagne opacity-40">01</span>
                Hospitality
              </h3>
              <ul className="space-y-4">
                {siteContent.executiveProjectLists.hospitality.map((item, i) => (
                  <li key={`hosp-item-${i}`} className="flex justify-between items-baseline gap-4 text-sm text-paper/50 hover:text-champagne transition-colors cursor-default border-b border-white/5 pb-2 last:border-0">
                    <span className="text-left">{item.name}</span>
                    <span className="text-right text-[10px] uppercase tracking-wider opacity-60 shrink-0">{item.location}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Residential */}
            <div className="glass p-8 rounded-3xl border-t-2 border-t-champagne/40">
              <h3 className="text-2xl font-serif text-white mb-8 flex items-center gap-3">
                <span className="text-xs font-mono text-champagne opacity-40">02</span>
                Residential
              </h3>
              <ul className="space-y-4">
                {siteContent.executiveProjectLists.residential.map((item, i) => (
                  <li key={`res-item-${i}`} className="flex justify-between items-baseline gap-4 text-sm text-paper/50 hover:text-champagne transition-colors cursor-default border-b border-white/5 pb-2 last:border-0">
                    <span className="text-left">{item.name}</span>
                    <span className="text-right text-[10px] uppercase tracking-wider opacity-60 shrink-0">{item.location}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Commercial */}
            <div className="glass p-8 rounded-3xl border-t-2 border-t-champagne/40">
              <h3 className="text-2xl font-serif text-white mb-8 flex items-center gap-3">
                <span className="text-xs font-mono text-champagne opacity-40">03</span>
                Commercial
              </h3>
              <ul className="space-y-4">
                {siteContent.executiveProjectLists.commercial.map((item, i) => (
                  <li key={`comm-item-${i}`} className="flex justify-between items-baseline gap-4 text-sm text-paper/50 hover:text-champagne transition-colors cursor-default border-b border-white/5 pb-2 last:border-0">
                    <span className="text-left">{item.name}</span>
                    <span className="text-right text-[10px] uppercase tracking-wider opacity-60 shrink-0">{item.location}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Career Chronology Section */}
      <section id="history" className="py-32 px-6 bg-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-20">
            <div>
              <span className="text-xs uppercase tracking-[0.4em] text-champagne font-semibold mb-4 block">Timeline</span>
              <h2 className="text-fluid-h2">Career Chronology</h2>
            </div>
            {isAdmin && (
              <button 
                onClick={() => {
                  setEditingSection("careerChronology");
                  setIsEditContentModalOpen(true);
                }}
                className="bg-champagne text-obsidian px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest"
              >
                Edit Timeline
              </button>
            )}
          </div>

          <div className="relative space-y-24">
            {/* Vertical Timeline Line */}
            <div className="absolute left-[15px] md:left-[12.5%] top-0 bottom-0 w-[1px] bg-gradient-to-b from-champagne/50 via-champagne/10 to-transparent hidden md:block" />

            {siteContent.careerChronology.map((entry, idx) => (
              <motion.div 
                key={`career-entry-${entry.id ? `id-${entry.id}` : `idx-${idx}`}`}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="grid md:grid-cols-12 gap-8 group relative"
              >
                <div className="md:col-span-3 flex md:flex-col items-center md:items-start gap-4 md:gap-0">
                  <div className="w-8 h-8 rounded-full bg-obsidian border border-champagne flex items-center justify-center z-10 shrink-0">
                    <div className="w-2 h-2 rounded-full bg-champagne animate-pulse" />
                  </div>
                  <div className="md:mt-4">
                    <div className="text-2xl font-serif text-white mb-1">{entry.period}</div>
                    <div className="text-[10px] uppercase tracking-widest text-champagne font-bold">{entry.company}</div>
                    <div className="text-[10px] text-paper/30 mt-1">{entry.location}</div>
                  </div>
                </div>
                <div className="md:col-span-9 glass p-8 rounded-3xl border-l-2 border-l-champagne/20 group-hover:border-l-champagne transition-all duration-500">
                  <h4 className="text-xl font-display text-white mb-6 uppercase tracking-wider">{entry.role}</h4>
                  <ul className="space-y-4">
                    {entry.bullets.map((bullet: string, i: number) => (
                      <li key={`bullet-${idx}-${i}`} className="flex items-start gap-3 text-paper/50 text-sm leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-champagne/40 mt-1.5 shrink-0" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Dashboard Section */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <PMPDashboard />
        </div>
      </section>

      {/* Project Portfolio (Bento Grid) */}
      <section id="portfolio" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
            <div>
              <span className="text-xs uppercase tracking-[0.4em] text-champagne font-semibold mb-4 block">Archive</span>
              <h2 className="text-fluid-h2 mb-8">Selected Works</h2>
              
              <div className="flex flex-wrap gap-3">
                {["All", ...Array.from(new Set(projects.map(p => p.category)))].map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all border ${
                      activeCategory === cat 
                        ? "bg-champagne text-obsidian border-champagne" 
                        : "bg-transparent text-paper/40 border-white/10 hover:border-paper/20"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex gap-4">
              {isAdmin && (
                <button 
                  onClick={() => setIsAddProjectModalOpen(true)}
                  className="flex items-center gap-2 bg-champagne text-obsidian px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:brightness-110 transition-all"
                >
                  Add Project <Plus size={16} />
                </button>
              )}
              <motion.a 
                href="#" 
                className="flex items-center gap-2 text-champagne uppercase tracking-widest text-xs font-bold hover:gap-4 transition-all"
              >
                View Full Portfolio <ChevronRight size={16} />
              </motion.a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects.filter(p => activeCategory === "All" || p.category === activeCategory).length > 0 ? (
              <>
                {projects
                  .filter(p => activeCategory === "All" || p.category === activeCategory)
                  .map((p, i) => {
                  // Create a 3-column cluster pattern
                  // Pattern: 1st spans 2 cols, others span 1. Or alternating.
                  let colSpan = "md:col-span-1";
                  if (i % 4 === 0) colSpan = "md:col-span-2";
                  
                  return (
                    <div key={`project-grid-item-${p.id ? `id-${p.id}` : `idx-${i}`}`} className={`${colSpan} relative group`}>
                      <ProjectCard 
                        project={p} 
                        onClick={() => setSelectedProject(p)} 
                      />
                      {isAdmin && (
                        <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-all z-30">
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              setEditingProject(p);
                              setIsEditProjectModalOpen(true);
                            }}
                            className="bg-champagne text-obsidian p-2 rounded-full hover:scale-110 transition-all"
                          >
                            <Edit2 size={16} />
                          </button>
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteProject(p.id!);
                            }}
                            className="bg-red-500 text-white p-2 rounded-full hover:scale-110 transition-all"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </>
            ) : (
              <div className="col-span-3 text-center py-20 text-paper/20 italic">
                No projects found in this category.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Documents Section */}
      <section id="documents" className="py-32 px-6 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-16">
            <div>
              <span className="text-xs uppercase tracking-[0.4em] text-champagne font-semibold mb-4 block">Resources</span>
              <h2 className="text-fluid-h2">Executive Documents</h2>
            </div>
            {isAdmin && (
              <button 
                onClick={() => {
                  setEditingSection("documents");
                  setIsEditContentModalOpen(true);
                }}
                className="bg-champagne text-obsidian px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:brightness-110 transition-all"
              >
                Manage Documents <Edit2 size={16} className="inline ml-2" />
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {siteContent.documents && siteContent.documents.length > 0 ? (
              siteContent.documents.map((doc, idx) => (
                <motion.a
                  key={doc.id || idx}
                  href={doc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="glass p-8 rounded-3xl border border-white/5 hover:border-champagne/30 transition-all group flex flex-col justify-between aspect-square"
                >
                  <div className="flex justify-between items-start">
                    <div className="w-12 h-12 rounded-2xl bg-champagne/10 flex items-center justify-center group-hover:bg-champagne group-hover:text-obsidian transition-all">
                      <Globe size={24} />
                    </div>
                    <span className="text-[10px] font-mono text-champagne/40 uppercase tracking-widest">{doc.type || 'PDF'}</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-serif text-white mb-2 group-hover:text-champagne transition-colors">{doc.title}</h3>
                    <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-paper/30 group-hover:text-paper/60 transition-colors">
                      Download Resource <ArrowUpRight size={12} />
                    </div>
                  </div>
                </motion.a>
              ))
            ) : (
              <div className="col-span-full text-center py-12 text-paper/20 italic">No documents available.</div>
            )}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-champagne rounded-full blur-[120px]" />
        </div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          {isAdmin && (
            <button 
              onClick={() => {
                setEditingSection("contactInfo");
                setIsEditContentModalOpen(true);
              }}
              className="absolute -top-12 right-0 z-50 bg-champagne text-obsidian px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest"
            >
              Edit Contact Content
            </button>
          )}
          <RevealText className="inline-block">
            <h2 className="text-fluid-h2 mb-8">{siteContent.contactInfo.headline}</h2>
          </RevealText>
          <RevealText>
            <p className="text-paper/60 text-xl mb-12 max-w-2xl mx-auto">
              {siteContent.contactInfo.subheadline}
            </p>
          </RevealText>
          
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="glass p-8 rounded-3xl border-t border-white/5">
              <div className="w-12 h-12 rounded-full bg-champagne/10 flex items-center justify-center mx-auto mb-6">
                <Phone className="text-champagne" size={20} />
              </div>
              <div className="text-[10px] uppercase tracking-widest text-paper/30 mb-2">Mobile</div>
              <a href={`tel:${siteContent.contactInfo.phone.replace(/\s/g, '')}`} className="text-lg text-white hover:text-champagne transition-colors">{siteContent.contactInfo.phone}</a>
            </div>
            <div className="glass p-8 rounded-3xl border-t border-white/5">
              <div className="w-12 h-12 rounded-full bg-champagne/10 flex items-center justify-center mx-auto mb-6">
                <Mail className="text-champagne" size={20} />
              </div>
              <div className="text-[10px] uppercase tracking-widest text-paper/30 mb-2">Email</div>
              <button 
                onClick={() => window.location.href = `mailto:${siteContent.contactInfo.email}`}
                className="text-lg text-white hover:text-champagne transition-colors"
              >
                {siteContent.contactInfo.email}
              </button>
            </div>
            <div className="glass p-8 rounded-3xl border-t border-white/5">
              <div className="w-12 h-12 rounded-full bg-champagne/10 flex items-center justify-center mx-auto mb-6">
                <MapPin className="text-champagne" size={20} />
              </div>
              <div className="text-[10px] uppercase tracking-widest text-paper/30 mb-2">Location</div>
              <div className="text-lg text-white">{siteContent.contactInfo.location}</div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a 
              href="https://docs.google.com/forms/d/e/1FAIpQLSdrotRYK_q8VS41OVtqmUdjNg1m8tFBnrD79EasIGbqW-KZOQ/viewform?hl=en" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full sm:w-auto"
            >
              <MagneticButton className="w-full rounded-full border border-champagne/30 bg-champagne/5 text-champagne px-10 py-5 hover:bg-champagne hover:text-obsidian transition-all duration-500 backdrop-blur-sm shadow-[0_0_30px_rgba(197,163,93,0.15)] group">
                <span className="flex items-center gap-4 uppercase tracking-[0.3em] text-xs font-bold text-champagne group-hover:text-obsidian transition-colors">
                  Suppliers' Registry 
                  <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </span>
              </MagneticButton>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start">
            <div className="text-xl font-serif font-bold tracking-tighter text-white">
              3ID Studio<span className="text-champagne">.</span>
            </div>
            <div className="text-[7px] uppercase tracking-[0.2em] text-champagne/40 -mt-1">
              Breathing life in Design Concepts
            </div>
          </div>
          
          <div className="flex gap-8 text-[10px] uppercase tracking-[0.3em] text-paper/40 relative">
            {isAdmin && (
              <button 
                onClick={() => {
                  setEditingSection("socialLinks");
                  setIsEditContentModalOpen(true);
                }}
                className="absolute -top-10 left-1/2 -translate-x-1/2 z-50 bg-champagne text-obsidian px-3 py-1 rounded-full text-[8px] font-bold uppercase tracking-widest"
              >
                Edit Links
              </button>
            )}
            <a href={siteContent.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-champagne transition-colors">LinkedIn</a>
            <a href={siteContent.socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-champagne transition-colors">Instagram</a>
            {isAdmin && (
              <button 
                onClick={() => {
                  setEditingSection("uploadGuide");
                  setIsEditContentModalOpen(true);
                }}
                className="text-champagne hover:underline transition-all"
              >
                Upload Guide
              </button>
            )}
            <button 
              onClick={() => {
                if (isAdmin) {
                  setIsAdmin(false);
                  localStorage.removeItem("admin-token");
                } else {
                  setIsLoginModalOpen(true);
                }
              }}
              className="hover:text-champagne transition-colors"
            >
              {isAdmin ? "Logout" : "Admin Login"}
            </button>
          </div>

          <div className="text-[10px] uppercase tracking-[0.2em] text-paper/20">
            © 2026 3ID Studio | Rohith Raghunathan. All Rights Reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
