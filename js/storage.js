/* =========================================================
   Cosmic Explorer 2.0 — Persistent Storage Engine
   IndexedDB Primary + localStorage Fallback + JSON Backup/Restore
   ========================================================= */
window.CosmicStorage = (function () {
  const DB_NAME = "CosmicExplorerDB";
  const DB_VERSION = 1;
  const STORE_NAME = "app_state";
  const LS_KEY = "cosmic_explorer_v4_store";

  let db = null;

  function openDB() {
    return new Promise((resolve) => {
      if (!window.indexedDB) {
        resolve(null);
        return;
      }
      try {
        const req = window.indexedDB.open(DB_NAME, DB_VERSION);
        req.onupgradeneeded = (e) => {
          const idb = e.target.result;
          if (!idb.objectStoreNames.contains(STORE_NAME)) {
            idb.createObjectStore(STORE_NAME);
          }
        };
        req.onsuccess = (e) => {
          db = e.target.result;
          resolve(db);
        };
        req.onerror = () => resolve(null);
      } catch (_) {
        resolve(null);
      }
    });
  }

  function loadSyncFallback() {
    try {
      const raw = localStorage.getItem(LS_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  function saveSyncFallback(data) {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(data));
    } catch (_) {}
  }

  async function init() {
    await openDB();
    if (db) {
      try {
        const fromIdb = await new Promise((resolve) => {
          const tx = db.transaction(STORE_NAME, "readonly");
          const store = tx.objectStore(STORE_NAME);
          const req = store.get("root");
          req.onsuccess = () => resolve(req.result || null);
          req.onerror = () => resolve(null);
        });
        if (fromIdb) {
          saveSyncFallback(fromIdb);
          return fromIdb;
        }
      } catch (_) {}
    }
    return loadSyncFallback();
  }

  function save(data) {
    saveSyncFallback(data);
    if (!db) return;
    try {
      const tx = db.transaction(STORE_NAME, "readwrite");
      tx.objectStore(STORE_NAME).put(data, "root");
    } catch (_) {}
  }

  function exportJSON(data, filename) {
    const payload = {
      app: "Cosmic Explorer 2.0",
      exportedAt: new Date().toISOString(),
      schemaVersion: 4,
      data
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename || `cosmic_explorer_backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function importJSON(file) {
    return new Promise((resolve, reject) => {
      if (!file) return reject(new Error("No file selected"));
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result || ""));
          const root = parsed && parsed.data && parsed.data.children ? parsed.data : parsed;
          if (!root || !Array.isArray(root.children) || !root.children.length) {
            return reject(new Error("Invalid Cosmic Explorer backup file."));
          }
          resolve(root);
        } catch (err) {
          reject(new Error("Could not parse JSON backup file."));
        }
      };
      reader.onerror = () => reject(new Error("Failed to read file."));
      reader.readAsText(file);
    });
  }

  return {
    init,
    loadSyncFallback,
    save,
    exportJSON,
    importJSON
  };
})();
