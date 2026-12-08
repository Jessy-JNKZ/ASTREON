(function(){
  const BASE = window.ASTREON_BASE || {};
  const ajaxUrl = BASE.ajax || '/wp-admin/admin-ajax.php';
  const nonce = BASE.nonce || '';
  const cache = { ready:false, store:{} };
  const SAVE_INDEX_KEY = 'astreon_save_slots_v1';
  const ACHIEVEMENTS_STORAGE_KEY = 'astreon_achievements_v1';
  const MIGRATION_KEYS = [
    'astreon_language_v1',
    SAVE_INDEX_KEY,
    'astreon_campaign_slot_1',
    'astreon_campaign_slot_2',
    'astreon_campaign_slot_3',
    'astreon_campaign_slot_4',
    ACHIEVEMENTS_STORAGE_KEY,
    'runesiegeaudiosettingsv1'
  ];

  function getSaveSlotKey(slot){ return `astreon_campaign_slot_${slot}`; }
  function isManagedKey(key){ return typeof key === 'string' && (key === 'astreon_language_v1' || key === SAVE_INDEX_KEY || key === ACHIEVEMENTS_STORAGE_KEY || key === 'runesiegeaudiosettingsv1' || /^astreon_campaign_slot_[1-4]$/.test(key)); }

  async function post(action, data){
    const body = new URLSearchParams();
    body.set('action', action);
    body.set('nonce', nonce);
    Object.entries(data || {}).forEach(([k,v]) => body.set(k, String(v)));
    const res = await fetch(ajaxUrl, {
      method:'POST',
      credentials:'same-origin',
      headers:{'Content-Type':'application/x-www-form-urlencoded; charset=UTF-8'},
      body: body.toString()
    });
    const json = await res.json();
    if (!json || !json.success) throw new Error(json?.data?.message || 'Bridge request failed');
    return json.data || {};
  }

  async function ensureLoaded(){
    if (cache.ready) return cache.store;
    const data = await post('astreon_bridge_load_store', {});
    cache.store = data.store && typeof data.store === 'object' ? data.store : {};
    console.info('[AstreonBridge] load_store payload', { language: cache.store.astreon_language_v1 || null, keys: Object.keys(cache.store) });
    cache.ready = true;
    patchBrowserStorage();
    console.info('[AstreonBridge] store loaded', Object.keys(cache.store));
    return cache.store;
  }

  async function setItem(key, value){
    await ensureLoaded();
    cache.store[key] = String(value);
    console.info('[AstreonBridge] setItem -> DB', key);
    const result = await post('astreon_bridge_set_item', { key, value: String(value) });
    console.info('[AstreonBridge] setItem saved', { key, value: String(value), result });
  }

  async function removeItem(key){
    await ensureLoaded();
    delete cache.store[key];
    console.info('[AstreonBridge] removeItem -> DB', key);
    await post('astreon_bridge_remove_item', { key });
  }

  function parseJson(raw, fallback){
    if (!raw) return fallback;
    try { return JSON.parse(raw); } catch(e) { return fallback; }
  }


  function patchBrowserStorage(){
    try {
      if (!window.localStorage || window.localStorage.__astreonPatched) return;
      const originalGet = window.localStorage.getItem.bind(window.localStorage);
      const originalSet = window.localStorage.setItem.bind(window.localStorage);
      const originalRemove = window.localStorage.removeItem.bind(window.localStorage);
      Object.defineProperty(window.localStorage, '__astreonPatched', { value: true, configurable: false });
      window.localStorage.getItem = function(key){
        if (isManagedKey(key)) {
          const value = Object.prototype.hasOwnProperty.call(cache.store, key) ? cache.store[key] : null;
          console.debug('[AstreonBridge] getItem intercepted', key, value);
          return value;
        }
        return originalGet(key);
      };
      window.localStorage.setItem = function(key, value){
        if (isManagedKey(key)) {
          console.warn('[AstreonBridge] localStorage.setItem intercepted', key);
          setItem(key, value).catch(console.error);
          return;
        }
        return originalSet(key, value);
      };
      window.localStorage.removeItem = function(key){
        if (isManagedKey(key)) {
          console.warn('[AstreonBridge] localStorage.removeItem intercepted', key);
          removeItem(key).catch(console.error);
          return;
        }
        return originalRemove(key);
      };
      console.info('[AstreonBridge] localStorage patched for managed keys');
    } catch (e) {
      console.error('[AstreonBridge] patchBrowserStorage failed', e);
    }
  }

  async function migrateFromBrowserStorage(){
    await ensureLoaded();
    let migrated = 0;
    for (const key of MIGRATION_KEYS) {
      if (Object.prototype.hasOwnProperty.call(cache.store, key)) continue;
      let value = null;
      try { value = window.localStorage ? window.localStorage.getItem(key) : null; } catch(e) { value = null; }
      if (value === null || value === undefined) continue;
      cache.store[key] = value;
      console.info('[AstreonBridge] migrated key from browser storage', key);
      await post('astreon_bridge_set_item', { key, value });
      migrated += 1;
    }
    return migrated;
  }

  function getCachedIndex(){
    return parseJson(cache.store[SAVE_INDEX_KEY], []);
  }

  function getCachedSlot(slot){
    return parseJson(cache.store[getSaveSlotKey(slot)], null);
  }

  async function saveSlot(slot, data){
    await setItem(getSaveSlotKey(slot), JSON.stringify(data));
    const index = Array.isArray(getCachedIndex()) ? getCachedIndex() : [];
    const normalized = index.filter((v,i,a) => Number(v) !== Number(slot) && a.indexOf(v) === i);
    normalized.push(Number(slot));
    normalized.sort((a,b) => Number(a) - Number(b));
    await setItem(SAVE_INDEX_KEY, JSON.stringify(normalized));
  }

  async function deleteSlot(slot){
    await removeItem(getSaveSlotKey(slot));
    const index = Array.isArray(getCachedIndex()) ? getCachedIndex() : [];
    const normalized = index.filter(v => Number(v) !== Number(slot));
    await setItem(SAVE_INDEX_KEY, JSON.stringify(normalized));
  }

  function getCachedAchievements(){
    const parsed = parseJson(cache.store[ACHIEVEMENTS_STORAGE_KEY], {});
    return parsed && typeof parsed === 'object' ? parsed : {};
  }

  async function saveAchievements(data){
    await setItem(ACHIEVEMENTS_STORAGE_KEY, JSON.stringify(data || {}));
  }

  window.AstreonBridge = {
    isEmbedded: window !== window.parent,
    ensureLoaded,
    migrateFromBrowserStorage,
    async getItem(key){ await ensureLoaded(); return Object.prototype.hasOwnProperty.call(cache.store, key) ? cache.store[key] : null; },
    getCachedItem(key){ return Object.prototype.hasOwnProperty.call(cache.store, key) ? cache.store[key] : null; },
    async setItem(key, value){ return setItem(key, value); },
    async removeItem(key){ return removeItem(key); },
    getAllCached(){ return Object.assign({}, cache.store); },
    getCachedIndex,
    getCachedSlot,
    saveSlot,
    deleteSlot,
    getCachedAchievements,
    saveAchievements
  };
})();
