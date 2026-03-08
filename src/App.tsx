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

import { LandingPage } from "./components/LandingPage";
import { DogQuiz } from "./components/DogQuiz";

export default function App() {
  const [currentView, setCurrentView] = useState<'home' | 'create' | 'guide' | 'management' | 'quiz'>('home');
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
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      <Unauthenticated>
        <LandingPage />
      </Unauthenticated>

      <Authenticated>
        <div className="bg-gray-50 min-h-screen">
          <header className="sticky top-0 z-10 bg-white shadow-sm border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center h-24">
                <div className="flex items-center space-x-4">
                  <button
                    onClick={handleBackToHome}
                    className="flex items-center space-x-3 text-3xl font-bold text-black hover:opacity-80 transition-opacity"
                  >
                    <img src="/logo.png" alt="Lector Logo" className="w-24 h-24 object-contain" />
                    <span>Lector</span>
                  </button>
                  <nav className="hidden md:flex space-x-2">
                    <Button
                      variant={currentView === 'home' ? 'default' : 'ghost'}
                      onClick={handleBackToHome}
                    >
                      Huấn luyện
                    </Button>
                    <Button
                      variant={currentView === 'management' ? 'default' : 'ghost'}
                      onClick={() => setCurrentView('management')}
                    >
                      Quản lý chó
                    </Button>
                    <Button
                      variant={currentView === 'create' ? 'default' : 'ghost'}
                      onClick={() => setCurrentView('create')}
                    >
                      Viết Guide
                    </Button>
                    <Button
                      variant={currentView === 'quiz' ? 'default' : 'ghost'}
                      onClick={() => setCurrentView('quiz')}
                    >
                      Quiz Chó
                    </Button>
                  </nav>
                </div>

                <div className="flex items-center space-x-4">
                  <TokenDisplay user={currentUser} />
                  <SignOutButton />
                </div>
              </div>
            </div>
          </header>

          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {currentView === 'home' && (
              <HomePage onViewGuide={handleViewGuide} />
            )}
            {currentView === 'management' && (
              <DogDashboard />
            )}
            {currentView === 'create' && (
              <CreateGuide onSuccess={handleBackToHome} />
            )}
            {currentView === 'quiz' && (
              <DogQuiz />
            )}
            {currentView === 'guide' && selectedGuideId && (
              <GuideDetail
                guideId={selectedGuideId}
                onBack={handleBackToHome}
              />
            )}
          </main>
        </div>
      </Authenticated >

      <Toaster />
    </div >
  );
}
