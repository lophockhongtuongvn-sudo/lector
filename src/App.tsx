import { Authenticated, Unauthenticated, useQuery, useMutation } from "convex/react";
import { api } from "../convex/_generated/api";
import { LoginForm } from "./components/login-form";
import { SignOutButton } from "./SignOutButton";
import { Toaster } from "sonner";
import { HomePage } from "./components/HomePage";
import { useState, useEffect } from "react";
import { GuideDetail } from "./components/GuideDetail";
import { CreateGuide } from "./components/CreateGuide";
import { DogDashboard } from "./components/management/DogDashboard";
import { Button } from "@/components/ui/button";
import { TokenDisplay } from "./components/TokenDisplay";
import { Id } from "../convex/_generated/dataModel";

export default function App() {
  const [currentView, setCurrentView] = useState<'home' | 'create' | 'guide' | 'management'>('home');
  const [selectedGuideId, setSelectedGuideId] = useState<Id<"guides"> | null>(null);

  const currentUser = useQuery(api.users.viewer);
  const getCurrentUserMutation = useMutation(api.users.getCurrentUser);

  useEffect(() => {
    // Only call mutation to ensure profile exists on mount
    getCurrentUserMutation().catch(console.error);
  }, [getCurrentUserMutation]);

  const handleViewGuide = (guideId: Id<"guides">) => {
    setSelectedGuideId(guideId);
    setCurrentView('guide');
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    setSelectedGuideId(null);
  };

  return (
    <div className="min-h-screen bg-background text-foreground dark">
      <header className="sticky top-0 z-10 bg-card/80 backdrop-blur-md shadow-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <button
                onClick={handleBackToHome}
                className="text-2xl font-bold text-blue-400 hover:text-blue-300"
              >
                🐕 DogGuide
              </button>
              <nav className="hidden md:flex space-x-2">
                <Button
                  variant={currentView === 'home' ? 'default' : 'ghost'}
                  onClick={handleBackToHome}
                  className={currentView === 'home' ? 'bg-blue-600 hover:bg-blue-500 text-white' : 'text-muted-foreground hover:text-foreground'}
                >
                  Huấn luyện
                </Button>
                <Authenticated>
                  <Button
                    variant={currentView === 'management' ? 'default' : 'ghost'}
                    onClick={() => setCurrentView('management')}
                    className={currentView === 'management' ? 'bg-blue-600 hover:bg-blue-500 text-white' : 'text-muted-foreground hover:text-foreground'}
                  >
                    Quản lý chó
                  </Button>
                  <Button
                    variant={currentView === 'create' ? 'default' : 'ghost'}
                    onClick={() => setCurrentView('create')}
                    className={currentView === 'create' ? 'bg-blue-600 hover:bg-blue-500 text-white' : 'text-muted-foreground hover:text-foreground'}
                  >
                    Viết Guide
                  </Button>
                </Authenticated>
              </nav>
            </div>

            <div className="flex items-center space-x-4">
              <Authenticated>
                <TokenDisplay user={currentUser} />
              </Authenticated>
              <SignOutButton />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Unauthenticated>
          <div className="max-w-md mx-auto">
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold text-white mb-4">
                Chào mừng tới DogGuide
              </h1>
              <p className="text-lg text-gray-400">
                Nguồn tài nguyên toàn diện để huấn luyện và chăm sóc cún cưng
              </p>
            </div>
            <LoginForm />
          </div>
        </Unauthenticated>

        <Authenticated>
          {currentView === 'home' && (
            <HomePage onViewGuide={handleViewGuide} />
          )}
          {currentView === 'management' && (
            <DogDashboard />
          )}
          {currentView === 'create' && (
            <CreateGuide onSuccess={handleBackToHome} />
          )}
          {currentView === 'guide' && selectedGuideId && (
            <GuideDetail
              guideId={selectedGuideId}
              onBack={handleBackToHome}
            />
          )}
        </Authenticated>
      </main>

      <Toaster />
    </div>
  );
}
