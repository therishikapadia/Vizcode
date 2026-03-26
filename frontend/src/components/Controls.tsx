import { ChevronLeft, ChevronRight, Loader2, Sparkles } from 'lucide-react';

type ControlsProps = {
  currentStep: number;
  totalSteps: number;
  onNext: () => void;
  onPrev: () => void;
  onSliderChange: (val: number) => void;
  onVisualize: () => void;
  isAnalyzing: boolean;
};

export function Controls({ currentStep, totalSteps, onNext, onPrev, onSliderChange, onVisualize, isAnalyzing }: ControlsProps) {
  return (
    <div className="flex flex-row items-center justify-between gap-4 px-5 py-3 glass-card w-full">

      <button
        className="flex items-center gap-2 px-5 py-2.5 rounded-lg font-semibold text-sm
          transition-all duration-300 disabled:opacity-40
          bg-gradient-to-r from-indigo-600 to-violet-600 text-white
          hover:from-indigo-500 hover:to-violet-500 hover:shadow-lg hover:shadow-indigo-500/25
          active:scale-[0.97]"
        onClick={onVisualize}
        disabled={isAnalyzing}
      >
        {isAnalyzing ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <Sparkles className="w-4 h-4" />
        )}
        {isAnalyzing ? "Analyzing..." : "Visualize"}
      </button>

      <div className="flex flex-row items-center gap-4 flex-1 max-w-lg">
        <button
          onClick={onPrev}
          disabled={currentStep === 0 || totalSteps === 0 || isAnalyzing}
          className="p-2 rounded-lg hover:bg-white/5 disabled:opacity-30 text-indigo-300 transition-all active:scale-90"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="flex flex-col flex-1 gap-1.5">
          <input
            type="range"
            min={1}
            max={totalSteps || 1}
            value={(currentStep || 0) + 1}
            disabled={totalSteps === 0 || isAnalyzing}
            onChange={(e) => onSliderChange(parseInt(e.target.value) - 1)}
            className="w-full"
          />
          <div className="text-center text-[11px] font-mono font-semibold text-indigo-400/70">
            {totalSteps > 0 ? (
              <><span className="text-indigo-300">{currentStep + 1}</span> / {totalSteps}</>
            ) : (
              <span className="text-indigo-500/40">No steps</span>
            )}
          </div>
        </div>

        <button
          onClick={onNext}
          disabled={currentStep === totalSteps - 1 || totalSteps === 0 || isAnalyzing}
          className="p-2 rounded-lg hover:bg-white/5 disabled:opacity-30 text-indigo-300 transition-all active:scale-90"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
