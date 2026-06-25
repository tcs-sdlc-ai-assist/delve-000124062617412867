import React, { useEffect, useState, useCallback } from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";

import { ErrorBoundary } from "./components/layout/ErrorBoundary";
import { AppShell } from "./components/layout/AppShell";
import { OfflineBanner } from "./components/layout/OfflineBanner";
import { ToastProvider } from "./components/shared/ToastProvider";

import { ModeSelector } from "./components/screens/ModeSelector";
import { LeaderboardView } from "./components/screens/LeaderboardView";
import { StatsView } from "./components/screens/StatsView";
import { ReplayScreen } from "./components/screens/ReplayScreen";
import { LoginPage } from "./components/auth/LoginPage";
import { RegisterPage } from "./components/auth/RegisterPage";
import { AccessibilitySettings } from "./components/settings/AccessibilitySettings";

import { MapView } from "./components/map/MapView";
import { CombatArena } from "./components/combat/CombatArena";
import { CardRewardPicker } from "./components/deck/CardRewardPicker";
import { ShopView } from "./components/shop/ShopView";
import { RestView } from "./components/rest/RestView";
import { EventView } from "./components/event/EventView";
import { RunEndScreen } from "./components/screens/RunEndScreen";
import { DeckViewer } from "./components/deck/DeckViewer";

import { useKeyboard } from "./hooks/useKeyboard";
import { useAuthStore } from "./state/authStore";
import { useGameStore } from "./state/gameStore";
import { useUiStore } from "./state/uiStore";
import { useActionLogStore } from "./state/actionLogStore";
import { getContent } from "./api/contentApi";

import type { RunMode, ScoreBreakdown } from "@delve/engine";

/* ---------- Game Router ---------- */

type GameScreen =
  | "map"
  | "combat"
  | "card-reward"
  | "shop"
  | "rest"
  | "event"
  | "run-end"
  | "deck";

function GameRouter(): React.ReactElement {
  const currentScreen = useUiStore((s) => s.currentScreen);
  const setScreen = useUiStore((s) => s.setScreen);
  const gameOver = useGameStore((s) => s.gameOver);
  const combat = useGameStore((s) => s.combat);
  const won = useGameStore((s) => s.won);
  const score = useGameStore((s) => s.score);
  const floor = useGameStore((s) => s.floor);
  const mode = useGameStore((s) => s.mode);
  const seed = useGameStore((s) => s.seed);
  const deck = useGameStore((s) => s.deck);
  const selectEventChoice = useGameStore((s) => s.selectEventChoice);
  const endRun = useGameStore((s) => s.endRun);
  const navigate = useNavigate();

  const screen: GameScreen = gameOver
    ? "run-end"
    : combat
      ? "combat"
      : (currentScreen as GameScreen) ?? "map";

  const handleBackToMap = useCallback(() => {
    setScreen("map");
  }, [setScreen]);

  const handlePlayAgain = useCallback(() => {
    endRun();
    navigate("/");
  }, [endRun, navigate]);

  const handleMainMenu = useCallback(() => {
    endRun();
    navigate("/");
  }, [endRun, navigate]);

  const defaultScoreBreakdown: ScoreBreakdown = {
    floorBonus: 0,
    killBonus: 0,
    eliteBonus: 0,
    bossBonus: 0,
    goldBonus: 0,
    winBonus: 0,
    total: score,
  };

  switch (screen) {
    case "combat":
      return <CombatArena />;
    case "card-reward":
      return <CardRewardPicker cards={[]} onSelect={() => {}} onSkip={() => {}} />;
    case "shop":
      return (
        <ShopView
          cards={[]}
          relics={[]}
          cardRemovalCost={75}
          onLeave={handleBackToMap}
        />
      );
    case "rest":
      return <RestView onComplete={handleBackToMap} />;
    case "event":
      return (
        <EventView
          title="Event"
          narrative=""
          choices={[]}
          onChoiceSelect={(index: number) => selectEventChoice(index)}
        />
      );
    case "run-end":
      return (
        <RunEndScreen
          won={won}
          score={score}
          floor={floor}
          mode={mode ?? "endless"}
          seed={seed}
          scoreBreakdown={defaultScoreBreakdown}
          onPlayAgain={handlePlayAgain}
          onMainMenu={handleMainMenu}
        />
      );
    case "deck":
      return <DeckViewer isOpen onClose={handleBackToMap} cards={deck} />;
    case "map":
    default:
      return <MapView />;
  }
}

/* ---------- Route-level wrappers ---------- */

function ModeSelectorRoute(): React.ReactElement {
  const startRun = useGameStore((s) => s.startRun);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSelectMode = useCallback(
    async (mode: RunMode, seed: string, contentVersion: string) => {
      if (loading) return;
      setLoading(true);
      try {
        const response = await getContent(contentVersion);
        startRun(mode, seed, contentVersion, response.content);
        navigate("/play");
      } catch {
        setLoading(false);
      }
    },
    [startRun, navigate, loading],
  );

  return <ModeSelector onSelectMode={handleSelectMode} />;
}

function ReplayRoute(): React.ReactElement {
  const actionLog = useActionLogStore((s) => s.log);
  const navigate = useNavigate();

  const handleClose = useCallback(() => {
    navigate("/");
  }, [navigate]);

  return <ReplayScreen actionLog={actionLog} onClose={handleClose} />;
}

function LoginRoute(): React.ReactElement {
  const navigate = useNavigate();

  const handleNavigateRegister = useCallback(() => {
    navigate("/register");
  }, [navigate]);

  const handleLoginSuccess = useCallback(() => {
    navigate("/");
  }, [navigate]);

  return (
    <LoginPage
      onNavigateRegister={handleNavigateRegister}
      onLoginSuccess={handleLoginSuccess}
    />
  );
}

function RegisterRoute(): React.ReactElement {
  const navigate = useNavigate();

  const handleNavigateLogin = useCallback(() => {
    navigate("/login");
  }, [navigate]);

  const handleRegisterSuccess = useCallback(() => {
    navigate("/");
  }, [navigate]);

  return (
    <RegisterPage
      onNavigateLogin={handleNavigateLogin}
      onRegisterSuccess={handleRegisterSuccess}
    />
  );
}

/* ---------- App ---------- */

export default function App(): React.ReactElement {
  const checkAuth = useAuthStore((s) => s.checkAuth);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  useKeyboard();

  return (
    <ErrorBoundary>
      <BrowserRouter>
        <ToastProvider>
          <OfflineBanner />
          <AppShell>
            <Routes>
              <Route path="/" element={<ModeSelectorRoute />} />
              <Route path="/play" element={<GameRouter />} />
              <Route path="/leaderboard" element={<LeaderboardView />} />
              <Route path="/stats" element={<StatsView />} />
              <Route path="/replay" element={<ReplayRoute />} />
              <Route path="/login" element={<LoginRoute />} />
              <Route path="/register" element={<RegisterRoute />} />
              <Route path="/settings" element={<AccessibilitySettings />} />
            </Routes>
          </AppShell>
        </ToastProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
