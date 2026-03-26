import { useState, useRef, useCallback } from 'react';
import { CodeEditor } from './components/CodeEditor';
import { Visualizer } from './components/Visualizer';
import { Controls } from './components/Controls';
import { VariablePanel } from './components/VariablePanel';
import type { ExecutionTrace } from './types';
import { motion, AnimatePresence } from 'framer-motion';

const INITIAL_CODE = `def fibonacci(n):
    if n <= 0: return []
    if n == 1: return [0]
    result = [0, 1]
    for i in range(2, n):
        result.append(result[i-1] + result[i-2])
    return result

fibs = fibonacci(5)
`;

function App() {
  const [code, setCode] = useState<string>(INITIAL_CODE);
  const [trace, setTrace] = useState<ExecutionTrace | null>(null);
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Resizable panel widths
  const [leftWidth, setLeftWidth] = useState(35); // percentage
  const [consoleHeight, setConsoleHeight] = useState(30); // percentage of left pane
  const [varHeight, setVarHeight] = useState(30); // percentage of right pane
  const containerRef = useRef<HTMLDivElement>(null);

  // Horizontal resizer
  const startHResize = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    const startX = e.clientX;
    const startWidth = leftWidth;
    const container = containerRef.current;
    if (!container) return;
    const containerWidth = container.getBoundingClientRect().width;

    const onMove = (ev: MouseEvent) => {
      const delta = ev.clientX - startX;
      const newPct = startWidth + (delta / containerWidth) * 100;
      setLeftWidth(Math.max(20, Math.min(60, newPct)));
    };
    const onUp = () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseup', onUp);
    };
    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup', onUp);
  }, [leftWidth]);

  // Vertical resizer for console
  const startConsoleResize = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    const startY = e.clientY;
    const startH = consoleHeight;
    const parent = (e.target as HTMLElement).closest('.left-pane');
    if (!parent) return;
    const parentHeight = parent.getBoundingClientRect().height;

    const onMove = (ev: MouseEvent) => {
      const delta = startY - ev.clientY;
      const newPct = startH + (delta / parentHeight) * 100;
      setConsoleHeight(Math.max(15, Math.min(50, newPct)));
    };
    const onUp = () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseup', onUp);
    };
    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup', onUp);
  }, [consoleHeight]);

  // Vertical resizer for variables
  const startVarResize = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    const startY = e.clientY;
    const startH = varHeight;
    const parent = (e.target as HTMLElement).closest('.right-pane');
    if (!parent) return;
    const parentHeight = parent.getBoundingClientRect().height;

    const onMove = (ev: MouseEvent) => {
      const delta = startY - ev.clientY;
      const newPct = startH + (delta / parentHeight) * 100;
      setVarHeight(Math.max(15, Math.min(50, newPct)));
    };
    const onUp = () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseup', onUp);
    };
    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup', onUp);
  }, [varHeight]);

  const handleVisualize = async () => {
    setIsAnalyzing(true);
    setTrace(null);
    setErrorMsg(null);
    setCurrentStep(0);

    try {
      const res = await fetch("http://localhost:8000/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code })
      });

      if (!res.ok) throw new Error("Failed to fetch analysis results");

      const data: ExecutionTrace = await res.json();
      if (data.error && data.steps.length === 0) {
        setErrorMsg(data.error);
      } else {
        setTrace(data);
      }
    } catch (err: any) {
      setErrorMsg(err.message || "An error occurred");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const currentTraceStep = trace?.steps[currentStep];
  const prevTraceStep = currentStep > 0 ? trace?.steps[currentStep - 1] : undefined;

  return (
    <div className="flex flex-col h-screen w-full p-3 gap-3 box-border overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0a0e1a 0%, #111827 50%, #0f172a 100%)' }}>

      {/* Header */}
      <header className="flex items-center justify-between px-2">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <span className="text-white font-black text-sm">V</span>
          </div>
          <div>
            <h1 className="text-lg font-black text-white tracking-tight leading-none">VizCode</h1>
            <p className="text-[10px] font-medium text-indigo-400/60 uppercase tracking-widest">AI Dry Run Visualizer</p>
          </div>
        </div>
        {trace && (
          <div className="flex items-center gap-2 text-xs text-emerald-400/70 font-mono">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-success-glow"></div>
            {trace.steps.length} steps loaded
          </div>
        )}
      </header>

      {/* Controls */}
      <Controls
        currentStep={currentStep}
        totalSteps={trace?.steps.length || 0}
        onNext={() => setCurrentStep(c => Math.min(c + 1, (trace?.steps.length || 1) - 1))}
        onPrev={() => setCurrentStep(c => Math.max(c - 1, 0))}
        onSliderChange={(val) => setCurrentStep(val)}
        onVisualize={handleVisualize}
        isAnalyzing={isAnalyzing}
      />

      {/* Error messages */}
      <AnimatePresence>
        {errorMsg && (
          <motion.div
            initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            className="bg-red-500/10 border border-red-500/30 p-3 text-red-300 font-medium text-sm rounded-xl"
          >
            {errorMsg}
          </motion.div>
        )}
        {trace?.error && (
          <motion.div
            initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            className="bg-amber-500/10 border border-amber-500/30 p-3 text-amber-300 font-medium text-sm rounded-xl"
          >
            ⚠ AI Notice: {trace.error}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main content area with resizable panels */}
      <div ref={containerRef} className="flex flex-1 flex-row overflow-hidden gap-0 min-h-0">

        {/* LEFT PANE: Code Editor + Console */}
        <div className="left-pane flex flex-col h-full min-w-0 overflow-hidden" style={{ width: `${leftWidth}%` }}>
          {/* Code Editor */}
          <div className="flex-1 min-h-0 rounded-xl overflow-hidden border border-white/5 shadow-xl"
            style={{ height: `${100 - consoleHeight}%` }}>
            <CodeEditor
              code={code}
              onChange={(val) => setCode(val || "")}
            />
          </div>

          {/* Console Resizer */}
          <div className="resizer resizer-v" onMouseDown={startConsoleResize}></div>

          {/* Console */}
          <div className="rounded-xl overflow-hidden border border-white/5 shadow-xl"
            style={{ height: `${consoleHeight}%` }}>
            <div className="h-full w-full p-4 font-mono text-xs overflow-y-auto flex flex-col gap-1.5"
              style={{ background: 'linear-gradient(180deg, #0c1222, #0a0e1a)' }}>
              <div className="flex items-center gap-2 pb-2 mb-2 border-b border-white/5">
                <div className="flex gap-1">
                  <div className="w-2 h-2 rounded-full bg-red-500/60"></div>
                  <div className="w-2 h-2 rounded-full bg-amber-500/60"></div>
                  <div className="w-2 h-2 rounded-full bg-emerald-500/60"></div>
                </div>
                <span className="text-[10px] text-indigo-400/40 font-bold uppercase tracking-widest">Console</span>
              </div>
              <AnimatePresence mode="wait">
                {currentTraceStep ? (
                  <motion.div
                    key={currentStep}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    className="flex flex-col gap-1.5"
                  >
                    <div className="text-indigo-400">
                      <span className="text-indigo-500/50">❯ </span>
                      <span className="text-indigo-200 font-semibold">{currentTraceStep.line}</span>
                    </div>
                    {currentTraceStep.description && (
                      <div className="text-slate-500 pl-4">
                        <span className="text-slate-600"># </span>{currentTraceStep.description}
                      </div>
                    )}
                    {currentTraceStep.output && (
                      <div className="mt-1 text-emerald-400/80 whitespace-pre pl-4">{currentTraceStep.output}</div>
                    )}
                  </motion.div>
                ) : (
                  <motion.div initial={{opacity:0}} animate={{opacity:1}} className="text-slate-600 italic text-[11px]">
                    Click "Visualize" to begin execution trace...
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Horizontal Resizer */}
        <div className="resizer resizer-h" onMouseDown={startHResize}></div>

        {/* RIGHT PANE: Visualization + Variables */}
        <div className="right-pane flex flex-col h-full min-w-0 overflow-hidden" style={{ width: `${100 - leftWidth}%` }}>
          {/* Visualization Panel */}
          <div className="flex-1 min-h-0 rounded-xl overflow-hidden border border-white/5 shadow-xl"
            style={{ height: `${100 - varHeight}%` }}>
            <Visualizer
              variables={currentTraceStep?.variables || {}}
              prevVariables={prevTraceStep?.variables}
            />
          </div>

          {/* Variable Resizer */}
          <div className="resizer resizer-v" onMouseDown={startVarResize}></div>

          {/* Variable Panel */}
          <div className="rounded-xl overflow-hidden border border-white/5 shadow-xl"
            style={{ height: `${varHeight}%` }}>
            <VariablePanel
              variables={currentTraceStep?.variables || {}}
              prevVariables={prevTraceStep?.variables}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
