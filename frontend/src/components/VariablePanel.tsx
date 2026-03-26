import { motion, AnimatePresence } from 'framer-motion';

type VariablePanelProps = {
  variables: Record<string, any>;
  prevVariables?: Record<string, any>;
};

export function VariablePanel({ variables, prevVariables }: VariablePanelProps) {
  const entries = Object.entries(variables);

  return (
    <div className="h-full w-full rounded-xl overflow-y-auto p-4 flex flex-col gap-3"
      style={{ background: 'linear-gradient(135deg, rgba(26,31,54,0.6), rgba(17,24,39,0.8))' }}>
      <div className="flex items-center gap-2">
        <div className="w-1 h-5 rounded-full bg-gradient-to-b from-indigo-500 to-purple-600"></div>
        <h3 className="text-xs font-bold text-indigo-300 uppercase tracking-[0.15em]">
          Variables Memory
        </h3>
      </div>
      {entries.length === 0 ? (
        <span className="text-xs text-indigo-300/30 font-mono">No variables in scope</span>
      ) : (
        <div className="flex flex-col gap-1.5">
          <AnimatePresence mode="popLayout">
            {entries.map(([key, val]) => {
              const prevVal = prevVariables?.[key];
              const hasChanged = prevVal !== undefined && JSON.stringify(prevVal) !== JSON.stringify(val);
              const isNew = prevVal === undefined && prevVariables && Object.keys(prevVariables).length > 0;
              const displayVal = typeof val === 'object' ? JSON.stringify(val) : String(val);

              return (
                <motion.div
                  key={key}
                  layout
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  className={`flex items-center justify-between py-2 px-3 rounded-lg font-mono text-xs transition-all duration-300
                    ${hasChanged
                      ? 'bg-amber-500/10 border border-amber-500/30'
                      : isNew
                        ? 'bg-emerald-500/10 border border-emerald-500/20'
                        : 'bg-white/[0.02] border border-white/5 hover:border-white/10'
                    }`}
                >
                  <div className="flex items-center gap-2">
                    {hasChanged && <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-warning-glow"></div>}
                    {isNew && <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-success-glow"></div>}
                    <span className="font-semibold text-indigo-300">{key}</span>
                  </div>
                  <span className="text-slate-400 truncate max-w-[200px] ml-4" title={displayVal}>
                    {displayVal}
                  </span>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
