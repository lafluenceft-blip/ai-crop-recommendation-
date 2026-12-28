"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { api } from "@/lib/api";
import {
  HealthResponse,
  ModelInfoResponse,
  RecommendationResponse,
  SavedRecommendation,
  ToastMessage,
} from "@/types";
import { ToastContainer } from "@/components/ToastContainer";

const STORAGE_HISTORY_KEY = "agrimind_history_v1";
const STORAGE_LATEST_KEY = "agrimind_latest_v1";

interface AppContextValue {
  history: SavedRecommendation[];
  latestResult: RecommendationResponse | null;
  modelInfo: ModelInfoResponse | null;
  health: HealthResponse | null;
  apiLoading: boolean;
  apiError: string | null;
  setLatestResult: (result: RecommendationResponse | null) => void;
  saveRecommendation: (
    result: RecommendationResponse,
    label?: string
  ) => SavedRecommendation;
  deleteHistoryItem: (id: string) => void;
  clearHistory: () => void;
  refreshBackendStatus: () => Promise<void>;
  notify: (
    type: ToastMessage["type"],
    title: string,
    description?: string
  ) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [history, setHistory] = useState<SavedRecommendation[]>([]);
  const [latestResult, setLatestResultState] =
    useState<RecommendationResponse | null>(null);
  const [modelInfo, setModelInfo] = useState<ModelInfoResponse | null>(null);
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [apiLoading, setApiLoading] = useState<boolean>(true);
  const [apiError, setApiError] = useState<string | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [hydrated, setHydrated] = useState<boolean>(false);

  // Hydrate local persistence
  useEffect(() => {
    try {
      const rawHistory = localStorage.getItem(STORAGE_HISTORY_KEY);
      if (rawHistory) {
        const parsed = JSON.parse(rawHistory);
        if (Array.isArray(parsed)) setHistory(parsed);
      }
      const rawLatest = localStorage.getItem(STORAGE_LATEST_KEY);
      if (rawLatest) {
        setLatestResultState(JSON.parse(rawLatest));
      }
    } catch {
      // ignore corrupted local storage
    } finally {
      setHydrated(true);
    }
  }, []);

  // Persist history
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_HISTORY_KEY, JSON.stringify(history));
    } catch {
      // ignore quota errors
    }
  }, [history, hydrated]);

  // Persist latest result
  const setLatestResult = useCallback((result: RecommendationResponse | null) => {
    setLatestResultState(result);
    try {
      if (result) {
        localStorage.setItem(STORAGE_LATEST_KEY, JSON.stringify(result));
      } else {
        localStorage.removeItem(STORAGE_LATEST_KEY);
      }
    } catch {
      // ignore
    }
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const notify = useCallback(
    (type: ToastMessage["type"], title: string, description?: string) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-3), { id, type, title, description }]);
      window.setTimeout(() => dismissToast(id), 4200);
    },
    [dismissToast]
  );

  const saveRecommendation = useCallback(
    (result: RecommendationResponse, label?: string): SavedRecommendation => {
      const entry: SavedRecommendation = {
        ...result,
        id: `rec_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        savedAt: new Date().toISOString(),
        label,
      };
      setHistory((prev) => {
        // Avoid exact duplicate of same predicted_at timestamp
        if (prev.some((h) => h.predicted_at === result.predicted_at)) {
          return prev;
        }
        return [entry, ...prev];
      });
      return entry;
    },
    []
  );

  const deleteHistoryItem = useCallback((id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
    try {
      localStorage.removeItem(STORAGE_HISTORY_KEY);
    } catch {
      // ignore
    }
  }, []);

  const refreshBackendStatus = useCallback(async () => {
    setApiLoading(true);
    setApiError(null);
    try {
      const [h, info] = await Promise.all([api.health(), api.modelInfo()]);
      setHealth(h);
      setModelInfo(info);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Backend API unavailable.";
      setApiError(message);
      setHealth({
        status: "offline",
        model_loaded: false,
        model_name: null,
        error: message,
      });
    } finally {
      setApiLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshBackendStatus();
  }, [refreshBackendStatus]);

  return (
    <AppContext.Provider
      value={{
        history,
        latestResult,
        modelInfo,
        health,
        apiLoading,
        apiError,
        setLatestResult,
        saveRecommendation,
        deleteHistoryItem,
        clearHistory,
        refreshBackendStatus,
        notify,
        searchQuery,
        setSearchQuery,
      }}
    >
      {children}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
