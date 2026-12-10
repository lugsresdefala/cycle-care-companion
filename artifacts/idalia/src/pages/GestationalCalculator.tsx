import { useState } from "react";
import { differenceInCalendarDays } from "date-fns";
import { toast } from "@/hooks/use-toast";
import { useTokenGate } from "@/hooks/useTokenGate";
import { useExamSave } from "@/hooks/useExamSave";
import { PatientSelector } from "@/components/PatientSelector";
import { TokenGateAlert } from "@/components/TokenGateAlert";
import { PublicArticle } from "@/components/PublicArticle";
import { PublicPageMeta } from "@/components/PublicPageMeta";
import { getPage } from "@/content/pages";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Badge } from "@/components/ui/badge";
import {
  Info, Calendar, Baby, Stethoscope, Syringe, HeartPulse,
  Salad, ChevronDown, ChevronUp, AlertCircle
} from "lucide-react";
import {
  calculateGestationalAgeFromLMP,
  calculateGestationalAgeFromUltrasound,
  calculateGestationalAgeFromTransfer,
} from "@/lib/calculators";
import { formatDateBR, formatGALong } from "@/lib/units";
import GestationalVisualization from "@/components/GestationalVisualization";
import { motion, AnimatePresence } from "framer-motion";
import { DatePicker } from "@/components/DatePicker";
import { CalculatorHeader } from "@/components/CalculatorHeader";

const PAGE = getPage("/gestational");

type CalculationType = "lmp" | "ultrasound" | "transfer";

/** Acima disso, a data digitada é quase sempre um erro de ano ou de mês. */
const MAX_GA_WEEKS = 44;

/** Tempo até a DPP: em semanas arredondadas, em dias na última semana e depois dela. */
function formatTimeToDueDate(dueDate: Date): string {
  const days = differenceInCalendarDays(dueDate, new Date());
  if (days < 0) return days === -1 ? "1 dia após a DPP" : `${-days} dias após a DPP`;
  if (days === 0) return "DPP hoje";
  if (days < 7) return days === 1 ? "1 dia restante" : `${days} dias restantes`;
  const weeks = Math.ceil(days / 7);
  return weeks === 1 ? "1 semana restante" : `${weeks} semanas restantes`;
}

const TRIMESTER_CONFIG = [
  { label: "1º Trimestre", range: "Semanas 1–13", description: "Organogênese" },
  { label: "2º Trimestre", range: "Semanas 14–27", description: "Crescimento e diferenciação" },
  { label: "3º Trimestre", range: "Semanas 28–40", description: "Maturação funcional" },
];

interface CalcResults {
  gestationalAge: string;
  weeks: number;
  days: number;
  dueDate: string;
  dueDateRaw: Date;
  firstTrimester: string;
  secondTrimester: string;
  currentTrimester: number;
  progressPercent: number;
  developmentInfo: { title: string; development: string; size: string; milestone: string };
  prenatalCare: { nutrition: string; lifestyle: string; warning_signs: string; examinations: string; vaccines: string; special_care: string };
}

const GestationalCalculator = () => {
  const { blocked, needsLogin, consuming, subscription, consumeToken, isFreeCalculator } = useTokenGate("gestational");
  const { saveExam, canSave } = useExamSave();
  const [calculationType, setCalculationType] = useState<CalculationType>("lmp");
  const [selectedPatientId, setSelectedPatientId] = useState<string | undefined>();
  const [lmpDate, setLmpDate] = useState<Date | undefined>();
  const [ultrasoundDate, setUltrasoundDate] = useState<Date | undefined>();
  const [ultrasoundWeeks, setUltrasoundWeeks] = useState(0);
  const [ultrasoundDays, setUltrasoundDays] = useState(0);
  const [transferDate, setTransferDate] = useState<Date | undefined>();
  const [embryoDays, setEmbryoDays] = useState("5");
  const [expandedSection, setExpandedSection] = useState<string | null>("development");
  const [results, setResults] = useState<CalcResults | null>(null);
  const [formKey, setFormKey] = useState(0);

  const handleCalculate = async () => {
    let result;
    if (calculationType === "lmp") {
      if (!lmpDate) return;
      result = calculateGestationalAgeFromLMP(lmpDate);
    } else if (calculationType === "ultrasound") {
      if (!ultrasoundDate) return;
      result = calculateGestationalAgeFromUltrasound(ultrasoundDate, ultrasoundWeeks, ultrasoundDays);
    } else {
      if (!transferDate) return;
      result = calculateGestationalAgeFromTransfer(transferDate, parseInt(embryoDays));
    }

    if (!result) return;
    if (result.weeks > MAX_GA_WEEKS) {
      toast({
        title: "Confira a data informada",
        description: `A idade gestacional passaria de ${MAX_GA_WEEKS} semanas.`,
        variant: "destructive",
      });
      return;
    }
    const ok = await consumeToken();
    if (!ok) return;
    const progressPercent = Math.min(100, Math.round((result.weeks / 40) * 100));

    const calcResult: CalcResults = {
      gestationalAge: formatGALong(result.weeks, result.days),
      weeks: result.weeks,
      days: result.days,
      dueDate: formatDateBR(result.dueDate),
      dueDateRaw: result.dueDate,
      firstTrimester: formatDateBR(result.firstTrimesterEnd),
      secondTrimester: formatDateBR(result.secondTrimesterEnd),
      currentTrimester: result.currentTrimester,
      progressPercent,
      developmentInfo: result.developmentInfo,
      prenatalCare: result.prenatalCare,
    };
    setResults(calcResult);
    if (canSave) {
      saveExam({
        calcType: "gestational",
        inputData: { method: calculationType },
        resultData: { gestationalAge: calcResult.gestationalAge, weeks: result.weeks, days: result.days, dueDate: calcResult.dueDate },
        gestationalAgeWeeks: result.weeks,
        gestationalAgeDays: result.days,
        patientId: selectedPatientId,
      });
    }
  };

  const handleReset = () => {
    setCalculationType("lmp");
    setLmpDate(undefined);
    setUltrasoundDate(undefined);
    setUltrasoundWeeks(0);
    setUltrasoundDays(0);
    setTransferDate(undefined);
    setEmbryoDays("5");
    setSelectedPatientId(undefined);
    setResults(null);
    setFormKey((k) => k + 1);
  };

  const toggleSection = (s: string) => setExpandedSection(expandedSection === s ? null : s);
  const trimCfg = results ? TRIMESTER_CONFIG[results.currentTrimester - 1] : null;

  return (
    <div className="min-h-screen pb-20">
      <PublicPageMeta page={PAGE} />
      <div className="container max-w-2xl mx-auto px-4 pt-8 md:pt-12 space-y-6">
        <CalculatorHeader icon={Calendar} title={PAGE.h1} subtitle={PAGE.lead} />

        <TokenGateAlert needsLogin={needsLogin} blocked={blocked} tokensRemaining={subscription?.tokens_remaining} />
        <PatientSelector value={selectedPatientId} onChange={setSelectedPatientId} />
        {/* Input */}
        <div className="glass-card-static p-5 md:p-6 space-y-5 mesh-navy">
          <div>
            <h3 className="font-display text-lg font-semibold text-primary">Cálculo da Idade Gestacional</h3>
            <p className="text-xs text-muted-foreground mt-1 leading-relaxed max-w-lg">
              Estimativa da idade gestacional, da data provável do parto e das referências de desenvolvimento fetal por semana gestacional.
            </p>
          </div>

          {/* Method Selection */}
          <div className="space-y-3">
            <Label className="text-[11px] font-semibold uppercase tracking-[0.08em] text-secondary">Método de Cálculo</Label>
          <RadioGroup
            value={calculationType}
            onValueChange={(v) => setCalculationType(v as CalculationType)}
            className="grid grid-cols-1 sm:grid-cols-3 gap-3"
          >
            {[
              { value: "lmp", label: "Última Menstruação", desc: "Método padrão" },
              { value: "ultrasound", label: "Ultrassom", desc: "Via imagem" },
              { value: "transfer", label: "Transferência (FIV)", desc: "Embrionária" },
            ].map((opt) => (
              <label
                key={opt.value}
                className={`flex items-start gap-3 p-3 rounded-xl cursor-pointer transition-all border ${
                  calculationType === opt.value
                    ? "border-accent/50 bg-accent/10"
                    : "border-border bg-muted/20 hover:bg-muted/30"
                }`}
              >
                <RadioGroupItem value={opt.value} className="mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-foreground">{opt.label}</p>
                  <p className="text-xs text-muted-foreground">{opt.desc}</p>
                </div>
              </label>
            ))}
          </RadioGroup>
        </div>

        {/* Dynamic Inputs */}
        {calculationType === "lmp" && (
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center gap-1.5">
                <Label className="text-sm text-foreground">Data da Última Menstruação</Label>
                <Tooltip>
                  <TooltipTrigger><Info className="w-3.5 h-3.5 text-muted-foreground" /></TooltipTrigger>
                  <TooltipContent>Primeiro dia do último ciclo menstrual</TooltipContent>
                </Tooltip>
              </div>
              <DatePicker
                key={`lmp-${formKey}`}
                date={lmpDate}
                onSelect={setLmpDate}
                label="Data da última menstruação"
                disabled={(date) => date > new Date()}
              />
            </div>
          </div>
        )}

        {calculationType === "ultrasound" && (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-sm text-foreground">Data do Ultrassom</Label>
              <DatePicker
                key={`us-${formKey}`}
                date={ultrasoundDate}
                onSelect={setUltrasoundDate}
                label="Data do ultrassom"
                disabled={(date) => date > new Date()}
              />
            </div>
            <div className="space-y-2">
              <Label className="text-sm text-foreground">Idade Gestacional no Ultrassom</Label>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label className="text-xs text-muted-foreground">Semanas</Label>
                  <Input
                    type="number"
                    min={0}
                    max={42}
                    placeholder="0"
                    value={ultrasoundWeeks === 0 ? "" : ultrasoundWeeks}
                    onChange={(e) => setUltrasoundWeeks(e.target.value === "" ? 0 : parseInt(e.target.value) || 0)}
                    onFocus={(e) => e.target.select()}
                    className="input-glass tabular-nums"
                  />
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">Dias</Label>
                  <Input
                    type="number"
                    min={0}
                    max={6}
                    placeholder="0"
                    value={ultrasoundDays === 0 ? "" : ultrasoundDays}
                    onChange={(e) => setUltrasoundDays(e.target.value === "" ? 0 : parseInt(e.target.value) || 0)}
                    onFocus={(e) => e.target.select()}
                    className="input-glass tabular-nums"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {calculationType === "transfer" && (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-sm text-foreground">Data da Transferência</Label>
              <DatePicker
                key={`transfer-${formKey}`}
                date={transferDate}
                onSelect={setTransferDate}
                label="Data da transferência embrionária"
                disabled={(date) => date > new Date()}
              />
            </div>
            <div className="space-y-2">
              <Label className="text-sm text-foreground">Dias do Embrião</Label>
              <Select value={embryoDays} onValueChange={setEmbryoDays}>
                <SelectTrigger className="input-glass"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="3">3 dias</SelectItem>
                  <SelectItem value="5">5 dias (blastocisto)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <Button onClick={handleCalculate} disabled={blocked || needsLogin || consuming} className="bg-accent text-accent-foreground hover:bg-accent/90 glow-accent disabled:opacity-50 flex-1 sm:flex-none">
            Calcular
          </Button>
          <Button onClick={handleReset} disabled={consuming} variant="outline" className="flex-1 sm:flex-none" aria-label="Limpar cálculo">
            Limpar cálculo
          </Button>
        </div>
      </div>

      {/* Results */}
      <AnimatePresence>
        {results && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6"
          >
            {/* Hero Banner */}
            <div className="glass-card-static p-6 md:p-8 mesh-navy min-h-[200px] flex flex-col justify-between">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Baby className="w-4 h-4 text-accent" />
                    <span className="text-xs uppercase tracking-wider text-muted-foreground">{trimCfg?.label}</span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="num text-4xl font-semibold text-primary">{results.weeks}</span>
                    <span className="text-sm text-muted-foreground">{results.weeks === 1 ? "semana" : "semanas"}</span>
                    <span className="num text-2xl font-semibold text-primary ml-2">{results.days}</span>
                    <span className="text-sm text-muted-foreground">{results.days === 1 ? "dia" : "dias"}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{trimCfg?.description} · {trimCfg?.range}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-muted-foreground">Progresso</p>
                  <p className="num text-3xl font-semibold text-accent">{results.progressPercent}%</p>
                </div>
              </div>

              {/* Progress + DPP inline */}
              <div className="mt-6 flex items-center justify-between text-xs text-muted-foreground">
                <span>DPP: <span className="num text-foreground font-medium">{results.dueDate}</span></span>
                <span>{formatTimeToDueDate(results.dueDateRaw)}</span>
              </div>
            </div>

            {/* Prenatal Care */}
            <CollapsibleSection
              title="Cuidados Pré-Natais"
              icon={<HeartPulse className="w-4 h-4 text-accent" />}
              isOpen={expandedSection === "prenatal"}
              onToggle={() => toggleSection("prenatal")}
            >
              <div className="p-4 space-y-3">
                {[
                  { icon: <Stethoscope className="w-4 h-4 text-folicular" />, title: "Exames", text: results.prenatalCare.examinations },
                  { icon: <Syringe className="w-4 h-4 text-accent" />, title: "Vacinas", text: results.prenatalCare.vaccines },
                  { icon: <Salad className="w-4 h-4 text-luteal" />, title: "Alimentação", text: results.prenatalCare.nutrition },
                  { icon: <HeartPulse className="w-4 h-4 text-primary" />, title: "Cuidados Especiais", text: results.prenatalCare.special_care },
                ].map((item, i) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="glass-card-static p-4 space-y-2"
                  >
                    <div className="flex items-center gap-2">
                      {item.icon}
                      <span className="font-medium text-sm text-foreground">{item.title}</span>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">{item.text}</p>
                  </motion.div>
                ))}

                {/* Warning Signs */}
                <div className="glass-card-static p-4 border-destructive/30 space-y-2">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-destructive" />
                    <span className="font-medium text-sm text-foreground">Sinais de Alerta</span>
                    <Badge variant="destructive" className="text-xs">Urgente</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">{results.prenatalCare.warning_signs}</p>
                </div>
              </div>
            </CollapsibleSection>

            {/* Visualization */}
            <GestationalVisualization
              currentWeek={results.weeks}
              dueDate={results.dueDateRaw}
            />

            {/* Disclaimer */}
            <div className="glass-card-static p-4 border-accent/20">
              <p className="text-xs text-muted-foreground leading-relaxed">
                <strong>Nota técnica:</strong> Os valores apresentados são estimativas baseadas em métodos de cálculo padronizados.
                As referências seguem diretrizes do Ministério da Saúde, FEBRASGO e ACOG.
                Estes resultados não substituem avaliação, diagnóstico ou conduta de profissional de saúde habilitado.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="border-t border-border pt-10">
        <PublicArticle page={PAGE} />
      </div>
      </div>
    </div>
  );
};

// Collapsible helper
const CollapsibleSection = ({
  title, icon, isOpen, onToggle, children,
}: {
  title: string; icon: React.ReactNode; isOpen: boolean; onToggle: () => void; children: React.ReactNode;
}) => (
  <div className="glass-card-static overflow-hidden">
    <button
      onClick={onToggle}
      className="w-full flex items-center justify-between p-4 tech-gradient hover:bg-muted/20 transition-colors"
    >
      <div className="flex items-center gap-2">
        {icon}
        <span className="text-sm font-medium text-foreground">{title}</span>
      </div>
      {isOpen ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
    </button>
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

export default GestationalCalculator;
