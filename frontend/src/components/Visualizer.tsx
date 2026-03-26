import { ArrayVisualizer } from "./Visualizers/ArrayVisualizer";
import { LinkedListVisualizer } from "./Visualizers/LinkedListVisualizer";
import { TreeVisualizer } from "./Visualizers/TreeVisualizer";
import { motion, AnimatePresence } from 'framer-motion';

type DataProps = {
  variables: Record<string, any>;
  prevVariables?: Record<string, any>;
};

function detectType(data: any): "array" | "linked_list" | "tree" | "primitive" | "unknown" {
  if (data === null || data === undefined) return "primitive";
  if (Array.isArray(data)) return "array";

  if (typeof data === "object") {
    if ("left" in data || "right" in data) return "tree";
    if ("next" in data) return "linked_list";
    if ("val" in data && Object.keys(data).length <= 2) return "linked_list";
    if ("value" in data && "next" in data) return "linked_list";
    return "unknown";
  }

  return "primitive";
}

export function Visualizer({ variables, prevVariables }: DataProps) {
  const entries = Object.entries(variables);

  const complexVars = entries.filter(([, val]) => {
    const t = detectType(val);
    return t !== 'primitive' && t !== 'unknown';
  });

  if (complexVars.length === 0) {
    return (
      <div className="h-full w-full flex flex-col items-center justify-center gap-3 rounded-xl"
        style={{ background: 'linear-gradient(135deg, rgba(26,31,54,0.6), rgba(17,24,39,0.8))' }}>
        <div className="w-12 h-12 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center">
          <svg className="w-6 h-6 text-violet-500/50" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" /></svg>
        </div>
        <p className="text-violet-300/40 text-sm font-medium">No data structures in current scope</p>
      </div>
    );
  }

  return (
    <div className="h-full w-full flex flex-col gap-5 p-5 overflow-y-auto rounded-xl"
      style={{ background: 'linear-gradient(135deg, rgba(26,31,54,0.6), rgba(17,24,39,0.8))' }}>
      <div className="flex items-center gap-2">
        <div className="w-1 h-5 rounded-full bg-gradient-to-b from-violet-500 to-indigo-600"></div>
        <h3 className="text-sm font-bold text-violet-200 uppercase tracking-wider">Data Structure Visualization</h3>
      </div>
      <div className="flex flex-col gap-6">
        <AnimatePresence mode="wait">
          {complexVars.map(([name, val]) => {
            const t = detectType(val);
            return (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="p-4 rounded-xl border border-white/5 bg-white/[0.02]"
              >
                {t === "array" && <ArrayVisualizer name={name} data={val} prevData={prevVariables?.[name]} />}
                {t === "linked_list" && <LinkedListVisualizer name={name} node={val} />}
                {t === "tree" && <TreeVisualizer name={name} node={val} />}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
