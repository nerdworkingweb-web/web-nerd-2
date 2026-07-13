"use client";

import { useState, useEffect, useCallback } from "react";
import type { NewsArticle, Service, PodcastEpisode } from "@/lib/types";

type Tab = "news" | "services" | "podcast";

export default function AdminPanel() {
  const [token, setToken] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [tab, setTab] = useState<Tab>("news");
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [podcast, setPodcast] = useState<PodcastEpisode[]>([]);
  const [message, setMessage] = useState("");

  const headers = useCallback(
    () => ({
      "Content-Type": "application/json",
      "x-admin-token": token,
    }),
    [token]
  );

  const loadData = useCallback(async () => {
    const [newsRes, servicesRes, podcastRes] = await Promise.all([
      fetch("/api/news"),
      fetch("/api/services"),
      fetch("/api/podcast"),
    ]);
    setNews(await newsRes.json());
    setServices(await servicesRes.json());
    setPodcast(await podcastRes.json());
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem("admin-token");
    if (saved) {
      setToken(saved);
      setAuthenticated(true);
    }
  }, []);

  useEffect(() => {
    if (authenticated) loadData();
  }, [authenticated, loadData]);

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    localStorage.setItem("admin-token", token);
    setAuthenticated(true);
  }

  async function saveNews() {
    const res = await fetch("/api/news", {
      method: "PUT",
      headers: headers(),
      body: JSON.stringify(news),
    });
    setMessage(res.ok ? "Noticias guardadas" : "Error al guardar");
  }

  async function saveServices() {
    const res = await fetch("/api/services", {
      method: "PUT",
      headers: headers(),
      body: JSON.stringify(services),
    });
    setMessage(res.ok ? "Servicios guardados" : "Error al guardar");
  }

  async function savePodcast() {
    const res = await fetch("/api/podcast", {
      method: "PUT",
      headers: headers(),
      body: JSON.stringify(podcast),
    });
    setMessage(res.ok ? "Podcast guardado" : "Error al guardar");
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-50 px-6">
        <form onSubmit={handleLogin} className="w-full max-w-sm space-y-4">
          <h1 className="text-2xl font-semibold text-neutral-900">
            Admin Nerdworking
          </h1>
          <input
            type="password"
            placeholder="Token de administración"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            className="w-full px-4 py-2.5 rounded-lg border border-neutral-200 text-sm"
          />
          <button
            type="submit"
            className="w-full px-4 py-2.5 bg-neutral-900 text-white rounded-lg text-sm font-medium"
          >
            Ingresar
          </button>
        </form>
      </div>
    );
  }

  const tabs: { key: Tab; label: string }[] = [
    { key: "news", label: "Noticias" },
    { key: "services", label: "Servicios" },
    { key: "podcast", label: "Podcast" },
  ];

  return (
    <div className="min-h-screen bg-neutral-50">
      <header className="bg-white border-b border-neutral-200 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <h1 className="text-lg font-semibold">Admin Nerdworking</h1>
          <button
            onClick={() => {
              localStorage.removeItem("admin-token");
              setAuthenticated(false);
            }}
            className="text-sm text-neutral-500 hover:text-neutral-900"
          >
            Cerrar sesión
          </button>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-8">
        <div className="flex gap-2 mb-8">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                tab === t.key
                  ? "bg-neutral-900 text-white"
                  : "bg-white text-neutral-600 border border-neutral-200"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {message && (
          <p className="mb-4 text-sm text-green-700 bg-green-50 px-4 py-2 rounded-lg">
            {message}
          </p>
        )}

        {tab === "news" && (
          <div className="space-y-4">
            {news.map((article, i) => (
              <div
                key={article.id}
                className="bg-white p-4 rounded-lg border border-neutral-200 space-y-2"
              >
                <input
                  value={article.title}
                  onChange={(e) => {
                    const updated = [...news];
                    updated[i] = { ...article, title: e.target.value };
                    setNews(updated);
                  }}
                  className="w-full px-3 py-2 border border-neutral-200 rounded text-sm font-medium"
                />
                <textarea
                  value={article.excerpt}
                  onChange={(e) => {
                    const updated = [...news];
                    updated[i] = { ...article, excerpt: e.target.value };
                    setNews(updated);
                  }}
                  rows={2}
                  className="w-full px-3 py-2 border border-neutral-200 rounded text-sm"
                />
              </div>
            ))}
            <button
              onClick={saveNews}
              className="px-6 py-2.5 bg-neutral-900 text-white rounded-lg text-sm font-medium"
            >
              Guardar noticias
            </button>
          </div>
        )}

        {tab === "services" && (
          <div className="space-y-4">
            {services.map((service, i) => (
              <div
                key={service.id}
                className="bg-white p-4 rounded-lg border border-neutral-200 space-y-2"
              >
                <input
                  value={service.title}
                  onChange={(e) => {
                    const updated = [...services];
                    updated[i] = { ...service, title: e.target.value };
                    setServices(updated);
                  }}
                  className="w-full px-3 py-2 border border-neutral-200 rounded text-sm font-medium"
                />
                <textarea
                  value={service.shortDescription}
                  onChange={(e) => {
                    const updated = [...services];
                    updated[i] = {
                      ...service,
                      shortDescription: e.target.value,
                    };
                    setServices(updated);
                  }}
                  rows={2}
                  className="w-full px-3 py-2 border border-neutral-200 rounded text-sm"
                />
              </div>
            ))}
            <button
              onClick={saveServices}
              className="px-6 py-2.5 bg-neutral-900 text-white rounded-lg text-sm font-medium"
            >
              Guardar servicios
            </button>
          </div>
        )}

        {tab === "podcast" && (
          <div className="space-y-4">
            {podcast.map((episode, i) => (
              <div
                key={episode.id}
                className="bg-white p-4 rounded-lg border border-neutral-200 space-y-2"
              >
                <input
                  value={episode.title}
                  onChange={(e) => {
                    const updated = [...podcast];
                    updated[i] = { ...episode, title: e.target.value };
                    setPodcast(updated);
                  }}
                  className="w-full px-3 py-2 border border-neutral-200 rounded text-sm font-medium"
                />
                <input
                  value={episode.guest}
                  onChange={(e) => {
                    const updated = [...podcast];
                    updated[i] = { ...episode, guest: e.target.value };
                    setPodcast(updated);
                  }}
                  placeholder="Invitado"
                  className="w-full px-3 py-2 border border-neutral-200 rounded text-sm"
                />
              </div>
            ))}
            <button
              onClick={savePodcast}
              className="px-6 py-2.5 bg-neutral-900 text-white rounded-lg text-sm font-medium"
            >
              Guardar podcast
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
