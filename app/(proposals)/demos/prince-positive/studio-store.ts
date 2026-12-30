"use client";

import { useSyncExternalStore } from "react";
import type { Occasion } from "./artist";

export type Post = {
  id: string;
  title: string;
  body: string;
  type: "Update" | "Show announcement" | "Behind the scenes";
  url: string;
  cover?: string;
  published: boolean;
  updatedAt: string;
};

export type OrderStatus = "New" | "Reviewed" | "Closed";
export type Order = {
  reference: string;
  packageId: Occasion["id"];
  eventDate: string;
  city: string;
  name: string;
  notes: string;
  total: number;
  method: "Card" | "Bank transfer";
  status: OrderStatus;
};

const storageKey = "prince-positive-studio-v1";
const eventName = "prince-positive-studio-updated";
const initial = { posts: [] as Post[], orders: [] as Order[] };
const empty = JSON.stringify(initial);
type StudioData = typeof initial;
let fallback = empty;

function snapshot() {
  try { return localStorage.getItem(storageKey) ?? fallback; }
  catch { return fallback; }
}

function read(raw: string): StudioData {
  try {
    const data: StudioData = JSON.parse(raw);
    return { posts: Array.isArray(data.posts) ? data.posts : [], orders: Array.isArray(data.orders) ? data.orders : [] };
  } catch {
    return initial;
  }
}

function subscribe(callback: () => void) {
  function onStorage(event: StorageEvent) {
    if (event.key === storageKey || event.key === null) callback();
  }
  window.addEventListener(eventName, callback);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(eventName, callback);
    window.removeEventListener("storage", onStorage);
  };
}

export function useStudio() {
  const raw = useSyncExternalStore(subscribe, snapshot, () => empty);
  return read(raw);
}

export function updateStudio(update: (data: StudioData) => StudioData) {
  const next = JSON.stringify(update(read(snapshot())));
  try { localStorage.setItem(storageKey, next); }
  catch (error) {
    if (error instanceof DOMException && error.name === "QuotaExceededError") throw error;
  }
  fallback = next;
  window.dispatchEvent(new Event(eventName));
}

export function cleanLink(value: string) {
  try {
    const url = new URL(value);
    if (url.protocol === "https:" && !url.username && !url.password) return url.href;
  } catch { /* Empty or malformed link. */ }
  return "";
}
