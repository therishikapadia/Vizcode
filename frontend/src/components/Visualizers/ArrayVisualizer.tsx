import { motion, AnimatePresence } from 'framer-motion';


// Detect changes between steps for highlighting
function getChangedIndices(prev: any[] | undefined, curr: any[]): Set<number> {
  const changed = new Set<number>();
  if (!prev) { curr.forEach((_, i) => changed.add(i)); return changed; }
  const maxLen = Math.max(prev.length, curr.length);
  for (let i = 0; i < maxLen; i++) {
    if (i >= prev.length || i >= curr.length || JSON.stringify(prev[i]) !== JSON.stringify(curr[i])) {
      changed.add(i);
    }
  }
  return changed;
}

export function ArrayVisualizer({ data, name, prevData }: { data: any[], name: string, prevData?: any[] }) {
  const isStack = name.toLowerCase().includes('stack');
  const isQueue = name.toLowerCase().includes('queue');
  const changedIndices = getChangedIndices(prevData, data);

  if (isStack) {
    return (
      <div className="flex flex-col items-center">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-2 h-2 rounded-full bg-blue-500"></div>
          <h4 className="text-sm font-semibold text-blue-300 uppercase tracking-wider">{name} <span className="text-blue-500/60 text-xs">STACK</span></h4>
        </div>
        <div className="flex flex-col-reverse gap-1.5 border-b-2 border-l-2 border-r-2 border-blue-500/30 rounded-b-lg p-3 w-36 min-h-[120px] items-center justify-start relative">
          <div className="absolute inset-0 bg-gradient-to-t from-blue-500/5 to-transparent rounded-b-lg pointer-events-none"></div>
          <AnimatePresence mode="popLayout">
            {data.length === 0 && (
              <motion.span initial={{opacity:0}} animate={{opacity:0.5}} className="text-xs text-blue-300/50 font-mono">Empty</motion.span>
            )}
            {data.map((item, idx) => (
              <motion.div
                layout
                key={`${idx}-${item}`}
                initial={{ opacity: 0, y: -30, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -30, scale: 0.5 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className={`w-full font-mono text-sm py-2.5 px-4 rounded-lg text-center relative overflow-hidden
                  ${changedIndices.has(idx) ? 'bg-blue-500 text-white animate-glow' : 'bg-blue-500/20 text-blue-200 border border-blue-500/30'}`}
              >
                {changedIndices.has(idx) && <div className="absolute inset-0 animate-shimmer"></div>}
                <span className="relative z-10">{String(item)}</span>
                {idx === data.length - 1 && (
                  <motion.div 
                    initial={{opacity:0}} animate={{opacity:1}}
                    className="text-[9px] text-blue-100 uppercase mt-1 font-bold tracking-widest"
                  >▲ TOP</motion.div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    );
  }

  if (isQueue) {
    return (
      <div className="flex flex-col items-start w-full">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
          <h4 className="text-sm font-semibold text-emerald-300 uppercase tracking-wider">{name} <span className="text-emerald-500/60 text-xs">QUEUE</span></h4>
        </div>
        <div className="flex flex-row gap-2 p-3 items-end overflow-x-auto w-full relative border-b-2 border-emerald-500/30 rounded-b-lg">
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 via-transparent to-emerald-500/5 rounded-b-lg pointer-events-none"></div>
          <AnimatePresence mode="popLayout">
            {data.length === 0 && (
              <motion.span initial={{opacity:0}} animate={{opacity:0.5}} className="text-xs text-emerald-300/50 font-mono">Empty</motion.span>
            )}
            {data.map((item, idx) => (
              <motion.div
                layout
                key={`${idx}-${item}`}
                initial={{ opacity: 0, x: 40, scale: 0.8 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -40, scale: 0.5 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className="relative flex flex-col items-center min-w-[3.5rem] z-10"
              >
                <div className={`font-mono text-sm h-12 w-12 flex items-center justify-center rounded-lg relative overflow-hidden
                  ${changedIndices.has(idx) ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30' : 'bg-emerald-500/20 text-emerald-200 border border-emerald-500/30'}`}
                >
                  {changedIndices.has(idx) && <div className="absolute inset-0 animate-shimmer"></div>}
                  <span className="relative z-10">{String(item)}</span>
                </div>
                <div className="mt-1.5 text-[9px] font-bold min-h-[16px] uppercase tracking-widest">
                  {idx === 0 && <span className="text-emerald-400">FRONT</span>}
                  {idx === data.length - 1 && idx !== 0 && <span className="text-emerald-400">REAR</span>}
                </div>
                <div className="text-[10px] text-emerald-500/40 mt-0.5 font-mono">[{idx}]</div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    );
  }

  // Default Array/List
  return (
    <div className="flex flex-col items-start w-full">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-2 h-2 rounded-full bg-violet-500"></div>
        <h4 className="text-sm font-semibold text-violet-300 uppercase tracking-wider">{name} <span className="text-violet-500/60 text-xs">[{data.length}]</span></h4>
      </div>
      <div className="flex flex-row gap-2 flex-wrap">
        <AnimatePresence mode="popLayout">
          {data.length === 0 && (
            <motion.span initial={{opacity:0}} animate={{opacity:0.5}} className="text-xs text-violet-300/50 font-mono">[ ]</motion.span>
          )}
          {data.map((item, idx) => (
            <motion.div
              layout
              key={`${idx}`}
              initial={{ opacity: 0, scale: 0.5, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ type: "spring", stiffness: 400, damping: 25, delay: idx * 0.03 }}
              className="flex flex-col items-center"
            >
              <div className={`font-mono text-sm h-11 w-11 flex items-center justify-center rounded-lg relative overflow-hidden transition-all duration-300
                ${changedIndices.has(idx)
                  ? 'bg-gradient-to-br from-violet-500 to-indigo-600 text-white shadow-lg shadow-violet-500/40 scale-110 animate-glow'
                  : 'bg-violet-500/10 text-violet-200 border border-violet-500/20 hover:border-violet-500/40'}`}
              >
                {changedIndices.has(idx) && <div className="absolute inset-0 animate-shimmer"></div>}
                <span className="relative z-10 font-semibold">{String(item)}</span>
              </div>
              <div className="text-[10px] text-violet-500/40 mt-1 font-mono">{idx}</div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
