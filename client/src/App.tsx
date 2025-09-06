import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "./context/AuthContext";
import { UserProvider } from "./context/UserContext";
import { Layout } from "./components/Layout";

// Pages
import Home from "@/pages/Home";
import Login from "@/pages/Login";
import Signup from "@/pages/Signup";
import Dashboard from "@/pages/Dashboard";
import Profile from "@/pages/Profile";
import SkillMatcher from "@/pages/SkillMatcher";
import Session from "@/pages/Session";
import Leaderboard from "@/pages/Leaderboard";
import Community from "@/pages/Community";
import Store from "@/pages/Store";
import Premium from "@/pages/Premium";
import Certification from "@/pages/Certification";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/login" component={Login} />
      <Route path="/signup" component={Signup} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/profile" component={Profile} />
      <Route path="/skill-matcher" component={SkillMatcher} />
      <Route path="/sessions" component={Session} />
      <Route path="/session/:id" component={Session} />
      <Route path="/leaderboard" component={Leaderboard} />
      <Route path="/community" component={Community} />
      <Route path="/store" component={Store} />
      <Route path="/premium" component={Premium} />
      <Route path="/certification" component={Certification} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AuthProvider>
          <UserProvider>
            <Layout>
              <Toaster />
              <Router />
            </Layout>
          </UserProvider>
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
