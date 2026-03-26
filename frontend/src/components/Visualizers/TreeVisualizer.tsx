import { motion } from 'framer-motion';

export function TreeVisualizer({ node, name }: { node: any, name: string }) {
  const TreeNode = ({ n, depth = 0 }: { n: any; depth?: number }) => {
    if (!n) return null;
    if (typeof n !== 'object') return null;

    const val = n.val ?? n.value ?? n.data;
    const hasLeft = !!n.left;
    const hasRight = !!n.right;
    const hasChildren = hasLeft || hasRight;
    const isLeaf = !hasChildren;

    return (
      <div className="flex flex-col items-center">
        <motion.div
          layout
          initial={{ opacity: 0, scale: 0, y: -15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 400, damping: 25, delay: depth * 0.1 }}
          className={`relative w-11 h-11 rounded-full flex items-center justify-center font-bold z-10 
            text-sm font-mono transition-all duration-300
            ${isLeaf
              ? 'bg-gradient-to-br from-amber-500/30 to-amber-600/20 border-2 border-amber-500/50 text-amber-200 shadow-lg shadow-amber-500/10'
              : 'bg-gradient-to-br from-emerald-500/30 to-teal-600/20 border-2 border-emerald-500/50 text-emerald-200 shadow-lg shadow-emerald-500/10'
            }
            hover:scale-110 hover:shadow-xl cursor-default`}
          whileHover={{ scale: 1.15 }}
        >
          {String(val !== undefined ? val : '?')}
          {depth === 0 && (
            <motion.div 
              className="absolute -top-5 text-[8px] text-emerald-400 font-bold uppercase tracking-widest"
              initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.3}}
            >ROOT</motion.div>
          )}
        </motion.div>

        {hasChildren && (
          <div className="flex flex-row items-start mt-1 relative" style={{ gap: `${Math.max(16, 56 - depth * 12)}px` }}>
            {/* Left branch */}
            <div className="flex flex-col items-center">
              {hasLeft && (
                <>
                  <motion.div 
                    initial={{ scaleY: 0 }} 
                    animate={{ scaleY: 1 }} 
                    transition={{ delay: depth * 0.1 + 0.15 }}
                    className="w-[2px] h-5 bg-gradient-to-b from-emerald-500/50 to-emerald-500/20 origin-top"
                  />
                  <TreeNode n={n.left} depth={depth + 1} />
                </>
              )}
              {!hasLeft && <div className="w-[2px] h-5 opacity-0"></div>}
            </div>

            {/* Right branch */}
            <div className="flex flex-col items-center">
              {hasRight && (
                <>
                  <motion.div 
                    initial={{ scaleY: 0 }} 
                    animate={{ scaleY: 1 }} 
                    transition={{ delay: depth * 0.1 + 0.15 }}
                    className="w-[2px] h-5 bg-gradient-to-b from-emerald-500/50 to-emerald-500/20 origin-top"
                  />
                  <TreeNode n={n.right} depth={depth + 1} />
                </>
              )}
              {!hasRight && <div className="w-[2px] h-5 opacity-0"></div>}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="flex flex-col items-start w-full">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
        <h4 className="text-sm font-semibold text-emerald-300 uppercase tracking-wider">{name} <span className="text-emerald-500/60 text-xs">TREE</span></h4>
      </div>
      <div className="p-6 rounded-xl w-full flex justify-center overflow-x-auto min-h-[180px]
        bg-gradient-to-b from-emerald-500/5 to-transparent border border-emerald-500/10">
        {node && typeof node === 'object' && Object.keys(node).length > 0 ? (
          <TreeNode n={node} />
        ) : (
          <span className="text-xs text-emerald-300/40 font-mono self-center">Empty Tree</span>
        )}
      </div>
    </div>
  );
}
