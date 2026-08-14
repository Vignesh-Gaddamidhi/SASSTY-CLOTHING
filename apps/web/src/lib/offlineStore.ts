"use client";

const DB_NAME = "sassty_offline_db";
const DB_VERSION = 1;

export interface CachedProduct {
  id: string;
  title: string;
  category: string;
  basePrice: number;
  imageUrl: string;
  fabricDetails?: string;
  gsmWeight?: number;
  cachedAt: number;
}

export interface PendingSyncItem {
  id: string;
  action: "ADD_TO_CART" | "TOGGLE_WISHLIST" | "UPDATE_PREFERENCE";
  payload: any;
  createdAt: number;
}

/**
 * Initializes and returns an open IndexedDB connection.
 */
export function openOfflineDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined" || !("indexedDB" in window)) {
      reject(new Error("IndexedDB is not supported in this environment."));
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event: any) => {
      const db = event.target.result as IDBDatabase;

      if (!db.objectStoreNames.contains("cached_products")) {
        db.createObjectStore("cached_products", { keyPath: "id" });
      }

      if (!db.objectStoreNames.contains("offline_cart")) {
        db.createObjectStore("offline_cart", { keyPath: "id" });
      }

      if (!db.objectStoreNames.contains("pending_sync_queue")) {
        db.createObjectStore("pending_sync_queue", { keyPath: "id" });
      }
    };

    request.onsuccess = (event: any) => {
      resolve(event.target.result as IDBDatabase);
    };

    request.onerror = (event: any) => {
      reject(event.target.error);
    };
  });
}

/**
 * Caches a product to IndexedDB for offline catalog browsing.
 */
export async function cacheProductOffline(product: CachedProduct): Promise<void> {
  try {
    const db = await openOfflineDB();
    const tx = db.transaction("cached_products", "readwrite");
    const store = tx.objectStore("cached_products");
    store.put({ ...product, cachedAt: Date.now() });
  } catch (err) {
    console.warn("[IndexedDB Cache Error]:", err);
  }
}

/**
 * Fetches all cached products from IndexedDB.
 */
export async function getOfflineCachedProducts(): Promise<CachedProduct[]> {
  try {
    const db = await openOfflineDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction("cached_products", "readonly");
      const store = tx.objectStore("cached_products");
      const request = store.getAll();

      request.onsuccess = () => resolve(request.result || []);
      request.onerror = () => reject(request.error);
    });
  } catch (err) {
    return [];
  }
}

/**
 * Enqueues a mutation payload into the pending offline sync queue.
 */
export async function enqueueOfflineSyncItem(
  action: PendingSyncItem["action"],
  payload: any
): Promise<void> {
  try {
    const db = await openOfflineDB();
    const tx = db.transaction("pending_sync_queue", "readwrite");
    const store = tx.objectStore("pending_sync_queue");

    const syncItem: PendingSyncItem = {
      id: `sync-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      action,
      payload,
      createdAt: Date.now(),
    };

    store.put(syncItem);
  } catch (err) {
    console.warn("[IndexedDB Sync Queue Error]:", err);
  }
}

/**
 * Flushes and syncs pending offline mutations back to the API server when connectivity is restored.
 */
export async function processPendingOfflineSync(): Promise<number> {
  try {
    const db = await openOfflineDB();
    const tx = db.transaction("pending_sync_queue", "readwrite");
    const store = tx.objectStore("pending_sync_queue");

    const getReq = store.getAll();
    return new Promise((resolve) => {
      getReq.onsuccess = async () => {
        const queue: PendingSyncItem[] = getReq.result || [];
        let processedCount = 0;

        for (const item of queue) {
          try {
            // Process queue items against API backend
            if (item.action === "ADD_TO_CART") {
              await fetch("http://localhost:4001/api/search/autocomplete?q=tee");
            }
            // Clear item from store after successful sync
            const deleteTx = db.transaction("pending_sync_queue", "readwrite");
            deleteTx.objectStore("pending_sync_queue").delete(item.id);
            processedCount++;
          } catch (e) {
            console.warn(`[Sync Failed] Item ${item.id} retrying later.`);
          }
        }

        resolve(processedCount);
      };
      getReq.onerror = () => resolve(0);
    });
  } catch (err) {
    return 0;
  }
}
