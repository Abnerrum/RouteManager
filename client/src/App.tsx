import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import Dashboard from "@/pages/Dashboard";
import Routes from "@/pages/Routes";
import RouteDetail from "@/pages/RouteDetail";
import CreateRoute from "@/pages/CreateRoute";
import Technicians from "@/pages/Technicians";
import ServiceOrders from "@/pages/ServiceOrders";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/routes" component={Routes} />
      <Route path="/routes/create" component={CreateRoute} />
      <Route path="/routes/:id" component={RouteDetail} />
      <Route path="/technicians" component={Technicians} />
      <Route path="/service-orders" component={ServiceOrders} />
      <Route path="/404" component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
