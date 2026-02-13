import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AlertCircle, CheckCircle2, Info, Activity, Brain, Wine, Stethoscope, AlertTriangle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

type Criterion = {
  id: string;
  label: string;
  description: string;
  icon: React.ElementType;
};

const criteria: Criterion[] = [
  {
    id: "neuro",
    label: "Focal Neurologic Deficit",
    description: "",
    icon: Activity
  },
  {
    id: "spinal",
    label: "Midline Spinal Tenderness",
    description: "",
    icon: Stethoscope
  },
  {
    id: "consciousness",
    label: "Altered Level of Consciousness",
    description: "",
    icon: Brain
  },
  {
    id: "intoxication",
    label: "Intoxication",
    description: "",
    icon: Wine
  },
  {
    id: "distracting",
    label: "Distracting Injury",
    description: "",
    icon: AlertTriangle
  }
];

export default function NexusCalculator() {
  const [selected, setSelected] = useState<Record<string, boolean>>({});

  const handleToggle = (id: string, checked: boolean) => {
    setSelected(prev => ({ ...prev, [id]: checked }));
  };

  const yesCount = Object.values(selected).filter(Boolean).length;
  const isHighRisk = yesCount > 0;

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-border/60">
        <div className="flex items-center gap-4">
          <div className="relative w-16 h-16 rounded-2xl bg-white shadow-sm border border-border p-2 flex items-center justify-center overflow-hidden">
             <img src="/cervical-spine-icon.png" alt="Cervical Spine" className="w-full h-full object-contain" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">NEXUS Criteria</h1>
            <p className="text-slate-500 font-medium">Cervical Spine Imaging Rule</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center">
             <img src="/immobilization-icon.png" alt="Immobilization" className="w-8 h-8 object-contain mix-blend-multiply" />
          </div>
          <div className="text-right hidden md:block">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#ffffff]">Group 3 Project MED221</div>
            <div className="text-sm font-bold text-slate-700">C-Spine Clearance</div>
          </div>
        </div>
      </div>
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Schedule / Checklist Section */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-xl shadow-sm border border-border overflow-hidden">
            <div className="bg-slate-50 px-6 py-4 border-b border-border flex justify-between items-center">
              <span className="font-semibold text-slate-700">Assessment Schedule</span>
              <span className="text-xs font-medium text-slate-500 bg-white px-2 py-1 rounded-md border shadow-sm">
                
              </span>
            </div>
            
            <div className="divide-y divide-border">
              {criteria.map((criterion, index) => (
                <div 
                  key={criterion.id}
                  className={cn(
                    "p-6 flex items-start gap-4 transition-colors duration-200",
                    selected[criterion.id] ? "bg-slate-50/80" : "hover:bg-slate-50/50"
                  )}
                  data-testid={`row-${criterion.id}`}
                >
                  <div className={cn(
                    "mt-1 w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all duration-300",
                    selected[criterion.id] ? "bg-primary text-white shadow-md scale-110" : "bg-slate-100 text-slate-400"
                  )}>
                    <criterion.icon className="w-5 h-5" />
                  </div>
                  
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between">
                      <label 
                        htmlFor={`switch-${criterion.id}`}
                        className="font-bold text-slate-900 cursor-pointer select-none text-lg"
                      >
                        {criterion.label}
                      </label>
                      <Switch
                        id={`switch-${criterion.id}`}
                        checked={!!selected[criterion.id]}
                        onCheckedChange={(checked) => handleToggle(criterion.id, checked)}
                        data-testid={`switch-${criterion.id}`}
                        className="data-[state=checked]:bg-primary"
                      />
                    </div>
                    <p className="text-slate-500 text-sm leading-relaxed max-w-[90%]">
                      {criterion.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Results Sticky Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-8 space-y-6">
            <Card className={cn(
              "border-2 overflow-hidden transition-all duration-500 shadow-lg",
              isHighRisk ? "border-red-200 bg-red-50/30" : "border-emerald-200 bg-emerald-50/30"
            )}>
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center justify-between text-lg">
                  Risk Assessment
                  {isHighRisk ? (
                    <AlertCircle className="w-6 h-6 text-red-500 animate-pulse" />
                  ) : (
                    <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                  )}
                </CardTitle>
                <CardDescription>Based on selected criteria</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-baseline justify-between">
                  <span className="text-slate-500 font-medium">Total Score</span>
                  <span className={cn(
                    "text-5xl font-bold tracking-tighter",
                    isHighRisk ? "text-red-600" : "text-emerald-600"
                  )}>
                    {yesCount}
                  </span>
                </div>
                
                <Separator className="bg-slate-200" />

                <AnimatePresence mode="wait">
                  {isHighRisk ? (
                    <motion.div 
                      key="high"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-3"
                    >
                      <div className="rounded-lg bg-red-100 p-3 text-red-800 font-bold flex items-center gap-2">
                        <AlertTriangle className="w-5 h-5" />
                        IMAGING INDICATED
                      </div>
                      <p className="text-sm text-red-700 leading-relaxed">
                        Patient does not meet low-risk criteria. Radiography of the cervical spine is recommended.
                      </p>
                    </motion.div>
                  ) : (
                    <motion.div 
                      key="low"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-3"
                    >
                      <div className="rounded-lg bg-emerald-100 p-3 text-emerald-800 font-bold flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5" />
                        LOW RISK
                      </div>
                      <p className="text-sm text-emerald-700 leading-relaxed">
                        Patient meets all low-risk criteria. Cervical spine radiography may not be necessary.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </CardContent>
            </Card>

            <div className="bg-white p-4 rounded-lg border border-border shadow-sm">
              <div className="flex items-start gap-3">
                <Info className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                <div className="space-y-1">
                  <h4 className="font-semibold text-slate-900 text-sm">Clinical Note</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    The NEXUS criteria have a sensitivity of 99.6% for detecting significant cervical spine injuries. Always use clinical judgment.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
