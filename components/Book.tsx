import React, { useState, useEffect, useRef } from 'react';
import { DiaryEntry } from '../types';
import { TypingEffect } from './TypingEffect';

// --- Cover Component ---
interface CoverProps {
  className?: string;
  style?: React.CSSProperties;
}

const Cover: React.FC<CoverProps> = ({ className = "", style = {} }) => {
  return (
    <div 
      className={`absolute inset-0 bg-[#0f0f0f] rounded-[4px] md:rounded-[6px] overflow-hidden shadow-2xl flex flex-col items-center justify-center backface-hidden ${className}`}
      style={{
        ...style,
        borderTopRightRadius: '1.5rem',
        borderBottomRightRadius: '1.5rem',
        borderTopLeftRadius: '0.2rem',
        borderBottomLeftRadius: '0.2rem',
        // Enhanced Shadows for Premium Depth: Inset highlights (top/left) and deep shadows (bottom/right)
        boxShadow: `
            inset -3px 0 8px rgba(0,0,0,0.8), 
            inset 1px 1px 2px rgba(255,255,255,0.1), 
            inset 0 0 40px rgba(0,0,0,0.9),
            5px 10px 20px rgba(0,0,0,0.6),
            20px 30px 60px rgba(0,0,0,0.5)
        `
      }}
    >
        {/* === Material Layers === */}

        {/* 1. Base Noise Texture (Ultra Matte Leather Grain - High Def) */}
        <div className="absolute inset-0 opacity-60 z-0 pointer-events-none" 
             style={{ 
                filter: 'contrast(150%) brightness(60%) sepia(10%)', 
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.5'/%3E%3C/svg%3E")`,
                backgroundSize: '150px 150px'
             }}>
        </div>

        {/* 2. Advanced Lighting (Volumetric matte feel) */}
        
        {/* Top Light Source (Diffused) */}
        <div className="absolute inset-0 z-0 pointer-events-none"
             style={{
               background: 'radial-gradient(circle at 10% 10%, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.02) 40%, rgba(0,0,0,0) 70%)',
               mixBlendMode: 'overlay'
             }}>
        </div>
        
        {/* Diagonal Sheen (Subtle leather reflection) */}
        <div className="absolute inset-0 z-0 pointer-events-none"
             style={{
                 background: 'linear-gradient(115deg, transparent 30%, rgba(255,255,255,0.04) 45%, rgba(255,255,255,0.01) 50%, transparent 65%)',
                 mixBlendMode: 'soft-light'
             }}>
        </div>

        {/* Bottom-right Deep Vignette */}
        <div className="absolute inset-0 z-0 pointer-events-none bg-gradient-to-br from-transparent via-black/30 to-black/90"></div>

        {/* 3. Spine Definition (Left Side) - Rounded 3D feel */}
        <div className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
             style={{ 
               background: 'linear-gradient(to right, rgba(5,5,5,0.95) 0%, rgba(40,40,40,0.5) 15%, rgba(10,10,10,0.9) 25%, rgba(0,0,0,0) 50%)',
             }}>
        </div>
        
        {/* Spine Groove (Indentation) - Sharpened */}
        <div className="absolute left-6 top-0 bottom-0 w-[2px] z-10 opacity-70"
             style={{
                 background: 'rgba(0,0,0,0.9)',
                 boxShadow: '1px 0 1px rgba(255,255,255,0.08)'
             }}>
        </div>

        {/* Edge Highlighting (Simulated Bevel) */}
        <div className="absolute inset-[1px] z-20 pointer-events-none rounded-[inherit] border border-white/5 opacity-50"></div>
        <div className="absolute inset-0 z-20 pointer-events-none rounded-[inherit] shadow-[inset_1px_1px_4px_rgba(255,255,255,0.05),inset_-2px_-2px_4px_rgba(0,0,0,0.8)]"></div>

        {/* === Stitching === */}
        <div className="absolute inset-4 md:inset-6 z-10 pointer-events-none rounded-r-[1.2rem] rounded-l-sm border border-dashed border-[#ffffff]/10 opacity-70"
             style={{ 
                 filter: 'drop-shadow(0 1px 1px rgba(0,0,0,0.9))' 
             }}></div>

        {/* === Content === */}
        <div className="relative z-20 flex flex-col items-center justify-center w-full h-full pb-8 pr-2">
            
            {/* Logo / Icon - Pressed Leather Effect - GEMINI Row */}
            <div className="mb-14 opacity-90 flex gap-2 md:gap-3">
                 {['G', 'E', 'M', 'I', 'N', 'I'].map((char, index) => (
                     <div key={index} className="w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center bg-[#151515] shadow-[inset_0_2px_4px_rgba(0,0,0,1),0_1px_0_rgba(255,255,255,0.08)] group cursor-default hover:scale-105 transition-transform duration-300 border border-white/5">
                        <span className="text-[#666] font-serif font-bold text-xs md:text-sm group-hover:text-[#888] transition-colors duration-500 text-shadow-sm">{char}</span>
                     </div>
                 ))}
            </div>

            {/* Title Block */}
            <div className="flex flex-col items-center transform translate-x-1">
                {/* Cursive Title - Pinyon Script with Deep Emboss */}
                <h1 className="cursive-title text-5xl md:text-7xl text-[#d4d4d4] font-normal tracking-wide transform -rotate-2"
                    style={{ 
                        // Complex shadow for "stamped" gold/silver foil look
                        textShadow: '0px -1px 1px rgba(0,0,0,0.9), 0px 1px 2px rgba(255,255,255,0.1)',
                        opacity: 0.95
                    }}>
                    Reflection
                </h1>

                {/* Separator - Etched line */}
                <div className="w-16 h-[1px] bg-[#555] my-7 shadow-[0_1px_0_rgba(255,255,255,0.05)]"></div>

                {/* Year - Gold/Bronze Foil Debossed */}
                <span className="serif-title text-xl md:text-2xl text-[#a89b80] tracking-[0.5em] font-light"
                      style={{ 
                          textShadow: '0 1px 2px rgba(0,0,0,1), 0 -1px 0 rgba(0,0,0,0.5)' 
                      }}>
                    2026
                </span>
            </div>

        </div>

        {/* === Footer === */}
        <div className="absolute bottom-8 z-20 opacity-50">
            <span className="text-[8px] md:text-[9px] text-[#666] font-sans tracking-[0.3em] uppercase font-semibold drop-shadow-sm">
                Experiment by Shahnab
            </span>
        </div>
    </div>
  );
};

// --- Single Page Component ---
interface PageProps {
  entry: DiaryEntry | undefined;
  pageNumber: number | string;
  isLoading: boolean;
  isTyping: boolean;
  onTypingComplete?: () => void;
  className?: string;
  style?: React.CSSProperties;
  isUnderneath?: boolean;
}

const Page: React.FC<PageProps> = ({ 
  entry, 
  pageNumber, 
  isLoading, 
  isTyping, 
  onTypingComplete,
  className = "",
  style = {},
  isUnderneath = false
}) => {
  const displayDate = entry 
    ? new Date(entry.id).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).replace(new Date().getFullYear().toString(), '2026')
    : "Loading...";

  return (
    <div 
      className={`absolute inset-0 bg-[#fdf6e3] rounded-r-[6px] rounded-l-[2px] overflow-hidden shadow-sm flex flex-col backface-hidden ${className}`}
      style={style}
    >
        {/* Organic Paper Texture Overlay (Replaces dot pattern with turbulence) */}
        <div className="absolute inset-0 pointer-events-none opacity-40 z-0 mix-blend-multiply" 
             style={{ 
               backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.3'/%3E%3C/svg%3E")`,
               backgroundSize: '200px 200px'
             }}>
        </div>
        
        {/* Side Gradient for spine (Inner Shadow) */}
        <div className="absolute left-0 top-0 bottom-0 w-10 bg-gradient-to-r from-black/10 via-black/5 to-transparent pointer-events-none z-0"></div>

        {/* Depth Shadow when underneath another page */}
        {isUnderneath && (
             <div className="absolute inset-0 bg-black/20 z-50 pointer-events-none transition-opacity duration-300" 
                  style={{ mixBlendMode: 'multiply' }}></div>
        )}

        {/* HEADER */}
        <div className="relative z-10 flex justify-between items-end px-6 md:px-10 pt-10 md:pt-12 pb-4 border-b-2 border-[#d3cec4] flex-shrink-0">
            <h1 className="font-serif text-3xl md:text-5xl text-[#2c2c2c] tracking-tight">Page</h1>
            <span className="font-serif text-3xl md:text-5xl text-[#b0aba0]">{pageNumber}</span>
        </div>

        {/* CONTENT CONTAINER - Scrollable */}
        <div 
            className="relative flex-1 px-6 md:px-10 py-6 overflow-y-auto custom-scrollbar"
            style={{
                // Creates lines that scroll with the text
                backgroundImage: 'repeating-linear-gradient(transparent, transparent 2.45rem, rgba(168, 209, 255, 0.3) 2.45rem, rgba(168, 209, 255, 0.3) 2.5rem)',
                backgroundAttachment: 'local',
                backgroundPosition: '0 1.5rem', // Aligns lines to match margin/padding
                backgroundSize: '100% 2.5rem'
            }}
        >
            
            {/* TEXT */}
            <div className="relative z-10 diary-font text-[#333] mt-2">
                {isLoading ? (
                    <div className="flex items-center space-x-3 text-gray-500 font-sans text-sm mt-4 pl-2">
                        <div className="animate-spin w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full"></div>
                        <span className="tracking-widest uppercase text-[10px]">Retrieving...</span>
                    </div>
                ) : entry ? (
                    <>
                        {/* Date Tag - Sticky or floating at top of text flow */}
                        <div className="float-right mb-2 ml-4 font-sans text-[9px] md:text-[10px] text-[#888] uppercase tracking-widest bg-[#fdf6e3]/90 px-2 py-1 rounded shadow-sm border border-[#eaddc5]">
                            {displayDate} • {entry.mood}
                        </div>

                        <div className="pl-4 md:pl-6 pr-2 clear-right">
                            {isTyping ? (
                                <TypingEffect 
                                    text={entry.content} 
                                    speed={40} 
                                    onComplete={onTypingComplete}
                                />
                            ) : (
                                <p className="whitespace-pre-wrap">{entry.content}</p>
                            )}
                        </div>
                    </>
                ) : null}
            </div>
            
            {/* Bottom Padding for scroll */}
            <div className="h-8"></div>
        </div>

        {/* FOOTER Shadow overlay */}
        <div className="relative z-20 h-6 bg-gradient-to-t from-[#fdf6e3] via-[#fdf6e3]/90 to-transparent pointer-events-none flex-shrink-0"></div>
    </div>
  );
};


// --- Main Book Component ---
interface BookProps {
  entries: DiaryEntry[];
  isLoading?: boolean;
  targetEntryId?: string | null; // For Calendar Navigation
  onPageChange?: (pageIndex: number) => void;
}

export const Book: React.FC<BookProps> = ({ 
    entries, 
    isLoading, 
    targetEntryId,
    onPageChange
}) => {
  // currentIndex -1 means COVER. 0 to N are pages.
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [hasAnimatedToday, setHasAnimatedToday] = useState(false);
  const [flipState, setFlipState] = useState<'IDLE' | 'NEXT' | 'PREV'>('IDLE');
  
  // Track animation cleanup
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Notify parent of index changes (useful for updating calendar status if needed)
  useEffect(() => {
    if (onPageChange) onPageChange(currentIndex);
  }, [currentIndex, onPageChange]);

  // Handle External Navigation (Jump to Page)
  useEffect(() => {
    if (targetEntryId && entries.length > 0) {
        const targetIndex = entries.findIndex(e => e.id === targetEntryId);
        if (targetIndex !== -1 && targetIndex !== currentIndex) {
            // Immediate Jump logic for navigation
            // If we are at -1 (Cover), we might want to flip open normally, but for jump, we just set it.
            // However, to keep it smooth, if the book is closed, we animate open to that page.
            if (currentIndex === -1) {
                // If closed, "Open" to that page (Next animation)
                setFlipState('NEXT');
                timerRef.current = setTimeout(() => {
                    setCurrentIndex(targetIndex);
                    setFlipState('IDLE');
                }, 900);
            } else {
                // If already open, just snap to it (Fast travel) to avoid tedious flipping animations
                // Optional: Add a fade transition here if desired, but snap is acceptable for "Jump".
                setCurrentIndex(targetIndex);
            }
        }
    }
  }, [targetEntryId, entries]); // Removed currentIndex from dep array to avoid loops, though handled by check

  const startFlip = (direction: 'NEXT' | 'PREV', targetIndex: number) => {
    if (flipState !== 'IDLE') return;

    setFlipState(direction);
    
    // Duration matches CSS animation duration (0.9s)
    timerRef.current = setTimeout(() => {
      setCurrentIndex(targetIndex);
      setFlipState('IDLE');
    }, 900);
  };

  const goBack = () => {
    // If we are at Page 0, going back takes us to Cover (-1)
    if (currentIndex >= 0) {
      startFlip('PREV', currentIndex === 0 ? -1 : currentIndex - 1);
    }
  };

  const goForward = () => {
    // If we are at Cover (-1), "opening" the book jumps to the LATEST entry (bookmark).
    if (currentIndex === -1) {
        if (entries.length > 0) {
            startFlip('NEXT', entries.length - 1);
        } else if (isLoading) {
            // If loading, go to a loading page 0
            startFlip('NEXT', 0);
        }
        return;
    }
    
    // Otherwise normal navigation
    if (currentIndex < entries.length - 1) {
        startFlip('NEXT', currentIndex + 1);
    }
  };

  const replayAnimation = (e: React.MouseEvent) => {
    e.stopPropagation();
    setHasAnimatedToday(false);
  };

  // --- Render Helpers ---

  // Determine which index is visually on the bottom and top layers
  let bottomIndex = currentIndex;
  let topIndex = currentIndex;

  if (flipState === 'NEXT') {
     // If opening cover (-1 -> target), target is on bottom, cover on top
     // Wait, if opening cover, we want target page on bottom.
     bottomIndex = currentIndex === -1 ? (entries.length > 0 ? entries.length - 1 : 0) : currentIndex + 1;
     
     // Special Case: Jump from Cover to specific page via external Nav
     if (currentIndex === -1 && targetEntryId) {
         const tIdx = entries.findIndex(e => e.id === targetEntryId);
         if (tIdx !== -1) bottomIndex = tIdx;
     }

     topIndex = currentIndex;
  } else if (flipState === 'PREV') {
     bottomIndex = currentIndex; 
     topIndex = currentIndex === 0 ? -1 : currentIndex - 1;
  }

  const renderLayer = (index: number, isTopLayer: boolean) => {
    const isAnimating = flipState !== 'IDLE' && isTopLayer;
    const animClass = isAnimating 
        ? (flipState === 'NEXT' ? 'animate-flip-next' : 'animate-flip-prev') 
        : '';
    
    // Style adjustments for PREV animation (starts flipped)
    const style = (isAnimating && flipState === 'PREV') 
        ? { transform: 'rotateY(-180deg)' } 
        : {};
    
    // If we are flipping, the layer that is NOT the top layer is underneath the flipping page.
    const isUnderneath = !isTopLayer && flipState !== 'IDLE';

    if (index === -1) {
        return <Cover className={`z-20 origin-left ${animClass}`} style={style} />;
    }

    const entry = entries[index];
    const isCurrentPage = index === currentIndex;
    
    // Only type if we are strictly on the current page, IDLE, it's today, and not done yet.
    const shouldType = isCurrentPage && 
                       entry?.isToday && 
                       !hasAnimatedToday && 
                       flipState === 'IDLE';

    return (
        <Page 
            entry={entry}
            pageNumber={index + 1}
            isLoading={isLoading && !entry}
            isTyping={shouldType}
            onTypingComplete={() => setHasAnimatedToday(true)}
            className={`z-${isTopLayer ? '20' : '10'} origin-left ${animClass}`}
            style={style}
            isUnderneath={isUnderneath}
        />
    );
  };

  const currentEntry = currentIndex >= 0 ? entries[currentIndex] : null;

  return (
    <div className="relative flex flex-col items-center justify-center">
      
      {/* DEVICE CONTAINER */}
      <div className="relative w-[360px] h-[540px] md:w-[600px] md:h-[800px]">
        
        {/* Shadow */}
        <div className="absolute inset-2 bg-black/50 blur-2xl rounded-[3rem] transform translate-y-8 -z-10"></div>
        
        {/* Device Body (Desk/Back Cover) */}
        <div className="absolute inset-0 bg-[#0a0a0a] rounded-[2rem] md:rounded-[2.5rem] shadow-[0_0_0_2px_#222,0_0_0_4px_#000] overflow-hidden">
            
            {/* 3D Perspective Root */}
            <div className="absolute top-[12px] bottom-[12px] left-[12px] right-[12px] perspective-2000">
                <div className="relative w-full h-full transform-style-3d">
                  
                  {/* VOLUME THICKNESS STACK (Added based on user request) */}
                  {/* Only visible when book is open */}
                  <div 
                    className={`absolute top-[4px] bottom-[4px] left-0 right-[-10px] md:right-[-12px] z-0 rounded-r-[4px] pointer-events-none transition-opacity duration-500 ${currentIndex === -1 ? 'opacity-0' : 'opacity-100'}`}
                    style={{
                        backgroundColor: '#f8f1e0',
                        backgroundImage: 'linear-gradient(to right, #f8f1e0 0%, #e8e1d0 100%)',
                        // Multi-layered box-shadow to simulate individual pages/thickness
                        boxShadow: `
                            inset -1px 0 2px rgba(0,0,0,0.05),
                            1px 0 0 #dcd5c5,
                            2px 0 0 #f8f1e0,
                            3px 0 0 #dcd5c5,
                            4px 0 0 #f8f1e0,
                            5px 0 0 #dcd5c5,
                            6px 2px 6px rgba(0,0,0,0.15)
                        `
                    }}
                  ></div>

                  {/* BOTTOM LAYER */}
                  {renderLayer(bottomIndex, false)}

                  {/* TOP LAYER */}
                  {(flipState !== 'IDLE' || currentIndex === -1) && (
                     renderLayer(topIndex, true)
                  )}

                  {/* Replay Button */}
                  {currentEntry?.isToday && hasAnimatedToday && flipState === 'IDLE' && currentIndex !== -1 && (
                    <button 
                      onClick={replayAnimation}
                      className="absolute bottom-8 right-8 z-50 w-8 h-8 flex items-center justify-center rounded-full bg-[#fdf6e3] border border-[#d3cec4] text-[#888] hover:text-[#555] hover:border-[#888] hover:scale-110 transition-all shadow-sm group"
                      title="Replay Writing"
                    >
                      <svg className="group-hover:rotate-90 transition-transform duration-300" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="12" y1="5" x2="12" y2="19"></line>
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                      </svg>
                    </button>
                  )}

                  {/* Navigation Click Areas */}
                  <div className="absolute inset-y-0 left-0 w-16 z-30 cursor-pointer" onClick={goBack} title="Previous"></div>
                  <div className="absolute inset-y-0 right-0 w-16 z-30 cursor-pointer" onClick={goForward} title="Next / Open"></div>
                </div>
            </div>
        </div>
      </div>
      
      {/* EXTERNAL CONTROLS */}
      <div className="mt-10 flex items-center justify-center space-x-8">
        <button 
          onClick={goBack} 
          disabled={currentIndex === -1 || flipState !== 'IDLE'} 
          className="group w-12 h-12 rounded-full bg-white shadow-lg border border-gray-100 text-gray-600 flex items-center justify-center disabled:opacity-30 disabled:shadow-none hover:bg-gray-50 transition-all hover:scale-105 active:scale-95"
          title="Previous Page / Close Cover"
        >
          <svg className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
        </button>
        
        <div className="flex flex-col items-center space-y-2">
             <div className="h-1.5 w-32 bg-gray-200 rounded-full overflow-hidden shadow-inner">
                <div 
                  className="h-full bg-gray-600 transition-all duration-500 ease-out"
                  style={{ width: `${entries.length > 0 && currentIndex >= 0 ? ((currentIndex + 1) / entries.length) * 100 : 0}%` }}
                ></div>
             </div>
             <span className="text-[10px] text-gray-400 font-sans tracking-widest font-semibold">
               {currentIndex === -1 ? "COVER" : `${currentIndex + 1} / ${entries.length}`}
             </span>
        </div>

        <button 
          onClick={goForward} 
          disabled={(currentIndex === entries.length - 1 && entries.length > 0) || flipState !== 'IDLE'} 
          className="group w-12 h-12 rounded-full bg-white shadow-lg border border-gray-100 text-gray-600 flex items-center justify-center disabled:opacity-30 disabled:shadow-none hover:bg-gray-50 transition-all hover:scale-105 active:scale-95"
          title="Next Page / Open Cover"
        >
          <svg className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
        </button>
      </div>
      
    </div>
  );
};