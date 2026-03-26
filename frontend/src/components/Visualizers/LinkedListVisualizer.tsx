import { motion, AnimatePresence } from 'framer-motion';

export function LinkedListVisualizer({ node, name }: { node: any, name: string }) {
  const nodes: { val: any; isHead: boolean; isTail: boolean }[] = [];
  let current = node;
  let maxDepth = 20;

  while (current && maxDepth > 0) {
    if (typeof current !== 'object') break;
    const val = current.val ?? current.value ?? current.data;
    nodes.push({ val, isHead: nodes.length === 0, isTail: false });
    current = current.next;
    maxDepth--;
  }
  if (nodes.length > 0) nodes[nodes.length - 1].isTail = true;

  return (
    <div className="flex flex-col items-start w-full overflow-x-auto">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-2 h-2 rounded-full bg-cyan-500"></div>
        <h4 className="text-sm font-semibold text-cyan-300 uppercase tracking-wider">{name} <span className="text-cyan-500/60 text-xs">LINKED LIST</span></h4>
      </div>
      <div className="flex flex-row items-center gap-1 py-2">
        <AnimatePresence mode="popLayout">
          {nodes.length === 0 && (
            <motion.span initial={{opacity:0}} animate={{opacity:0.5}} className="text-xs text-cyan-300/50 font-mono">null</motion.span>
          )}
          {nodes.map(({ val, isHead, isTail }, idx) => (
            <motion.div
              key={idx}
              className="flex flex-row items-center gap-1"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25, delay: idx * 0.08 }}
            >
              {/* Node */}
              <div className="flex flex-col items-center gap-1">
                {isHead && <span className="text-[9px] text-cyan-400 font-bold uppercase tracking-wider mb-0.5">HEAD</span>}
                <div className={`flex flex-row items-stretch rounded-lg overflow-hidden border transition-all duration-300
                  ${isHead ? 'border-cyan-400 shadow-lg shadow-cyan-500/20 animate-glow' : 'border-cyan-500/30 hover:border-cyan-500/50'}`}
                >
                  <div className="px-3.5 py-2.5 bg-cyan-500/15 font-mono text-cyan-200 font-semibold text-sm flex items-center">
                    {String(val !== undefined ? val : 'null')}
                  </div>
                  <div className="w-px bg-cyan-500/30"></div>
                  <div className="px-2 py-2.5 bg-cyan-500/8 text-cyan-500/60 text-xs flex items-center font-mono">
                    {isTail ? '∅' : '→'}
                  </div>
                </div>
                {isTail && <span className="text-[9px] text-cyan-400/60 font-bold uppercase tracking-wider mt-0.5">TAIL</span>}
              </div>

              {/* Arrow connector */}
              {!isTail && (
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: idx * 0.08 + 0.1 }}
                  className="flex items-center text-cyan-500/50 origin-left"
                >
                  <div className="w-6 h-[2px] bg-gradient-to-r from-cyan-500/50 to-cyan-500/20"></div>
                  <div className="text-cyan-500/60 text-sm -ml-0.5">›</div>
                </motion.div>
              )}

              {/* Null terminator */}
              {isTail && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: idx * 0.08 + 0.2 }}
                  className="flex items-center ml-1"
                >
                  <div className="w-4 h-[2px] bg-cyan-500/30"></div>
                  <span className="text-cyan-500/40 text-xs font-mono ml-1">null</span>
                </motion.div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
