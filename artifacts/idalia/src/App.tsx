import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { lazy, Suspense, Component } from "react";
import type { ReactNode } from "react";
import { HelmetProvider } from "react-helmet-async";
import { AuthProvider } from "@/hooks/useAuth";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { CalculatorGate } from "@/components/CalculatorGate";
import { CalculatorShell } from "@/components/CalculatorShell";
import { PageMeta } from "@/components/PageMeta";
import { AdminRoute } from "@/components/AdminRoute";
import GlobalFooter from "@/components/GlobalFooter";
import GlobalHeader from "@/components/GlobalHeader";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";

const Auth = lazy(() => import("./pages/Auth"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Patients = lazy(() => import("./pages/Patients"));
const PatientExams = lazy(() => import("./pages/PatientExams"));
const Pricing = lazy(() => import("./pages/Pricing"));
const ResetPassword = lazy(() => import("./pages/ResetPassword"));
const ProfileEdit = lazy(() => import("./pages/ProfileEdit"));
const TermsOfUse = lazy(() => import("./pages/TermsOfUse"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const GestationalCalculator = lazy(() => import("./pages/GestationalCalculator"));
const FertilityCalculator = lazy(() => import("./pages/FertilityCalculator"));
const BiometryCalculator = lazy(() => import("./pages/BiometryCalculator"));
const BPDCalculator = lazy(() => import("./pages/BPDCalculator"));
const CRLCalculator = lazy(() => import("./pages/CRLCalculator"));
const EFWCalculator = lazy(() => import("./pages/EFWCalculator"));
const DopplerCalculator = lazy(() => import("./pages/DopplerCalculator"));
const GrowthCurveCalculator = lazy(() => import("./pages/GrowthCurveCalculator"));
const TrisomyRiskCalculator = lazy(() => import("./pages/TrisomyRiskCalculator"));
const PreeclampsiaRiskCalculator = lazy(() => import("./pages/PreeclampsiaRiskCalculator"));
const Admin = lazy(() => import("./pages/Admin"));

class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() { return { hasError: true }; }
  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center min-h-screen gap-4 px-4 text-center">
          <h1 className="text-xl font-semibold text-foreground">Algo deu errado</h1>
          <p className="text-sm text-muted-foreground">Ocorreu um erro inesperado. Tente recarregar a página.</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 text-sm font-medium rounded-md bg-primary text-primary-foreground hover:bg-primary/90"
          >
            Recarregar
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

const queryClient = new QueryClient();
const basename = (import.meta.env.BASE_URL ?? "/").replace(/\/$/, "") || "/";

const App = () => (
  <HelmetProvider>
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter basename={basename}>
          <GlobalHeader />
          <ErrorBoundary>
          <Suspense fallback={<div className="flex items-center justify-center min-h-screen text-sm text-muted-foreground">Carregando...</div>}>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/auth" element={<Navigate to="/sign-in" replace />} />
              <Route path="/sign-in/*" element={<><PageMeta title="Entrar" description="Acesso à conta do IDALIA Calc." path="/sign-in" noindex /><Auth /></>} />
              <Route path="/sign-up/*" element={<><PageMeta title="Criar conta" description="Cadastro no IDALIA Calc." path="/sign-up" noindex /><Auth /></>} />
              <Route path="/reset-password" element={<ResetPassword />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/termos" element={<TermsOfUse />} />
              <Route path="/privacidade" element={<PrivacyPolicy />} />
              <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
              <Route path="/profile" element={<ProtectedRoute><ProfileEdit /></ProtectedRoute>} />
              <Route path="/patients" element={<ProtectedRoute><Patients /></ProtectedRoute>} />
              <Route path="/patient/:id/exams" element={<ProtectedRoute><PatientExams /></ProtectedRoute>} />
              <Route path="/gestational" element={<GestationalCalculator />} />
              <Route path="/fertility" element={<CalculatorShell><FertilityCalculator /></CalculatorShell>} />
              <Route path="/biometry" element={<CalculatorGate path="/biometry"><CalculatorShell><BiometryCalculator /></CalculatorShell></CalculatorGate>} />
              <Route path="/bpd" element={<CalculatorGate path="/bpd"><CalculatorShell><BPDCalculator /></CalculatorShell></CalculatorGate>} />
              <Route path="/crl" element={<CalculatorGate path="/crl"><CalculatorShell><CRLCalculator /></CalculatorShell></CalculatorGate>} />
              <Route path="/efw" element={<CalculatorGate path="/efw"><EFWCalculator /></CalculatorGate>} />
              <Route path="/doppler" element={<CalculatorGate path="/doppler"><DopplerCalculator /></CalculatorGate>} />
              <Route path="/growth-curve" element={<CalculatorGate path="/growth-curve"><GrowthCurveCalculator /></CalculatorGate>} />
              <Route path="/trisomy-risk" element={<ProtectedRoute><CalculatorShell><TrisomyRiskCalculator /></CalculatorShell></ProtectedRoute>} />
              <Route path="/preeclampsia-risk" element={<ProtectedRoute><CalculatorShell><PreeclampsiaRiskCalculator /></CalculatorShell></ProtectedRoute>} />
              <Route path="/admin" element={<AdminRoute><Admin /></AdminRoute>} />
              <Route path="*" element={<NotFound />} />
            </Routes>
            <GlobalFooter />
          </Suspense>
          </ErrorBoundary>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
  </HelmetProvider>
);

export default App;
