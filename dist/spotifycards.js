// Upstream stores require only this storage interface from Spicetify.
// It lives inside an isolated iframe, never on the MagicMirror window.
globalThis.Spicetify = {
  LocalStorage: {
    get(key) { try { return localStorage.getItem(`SpotifyCards:${key}`); } catch { return null; } },
    set(key, value) { try { localStorage.setItem(`SpotifyCards:${key}`, value); } catch {} }
  },
  Tippy(element, options) {
    if (typeof options.content === "string") element.title = options.content;
    return { destroy() { element.removeAttribute("title"); }, setContent(text) { element.title = text; } };
  }
};

(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // node_modules/cubic-spline/index.js
  var require_cubic_spline = __commonJS({
    "node_modules/cubic-spline/index.js"(exports, module) {
      module.exports = class Spline {
        constructor(xs, ys) {
          this.xs = xs;
          this.ys = ys;
          this.ks = this.getNaturalKs(new Float64Array(this.xs.length));
        }
        getNaturalKs(ks) {
          const n = this.xs.length - 1;
          const A = zerosMat(n + 1, n + 2);
          for (let i = 1; i < n; i++) {
            A[i][i - 1] = 1 / (this.xs[i] - this.xs[i - 1]);
            A[i][i] = 2 * (1 / (this.xs[i] - this.xs[i - 1]) + 1 / (this.xs[i + 1] - this.xs[i]));
            A[i][i + 1] = 1 / (this.xs[i + 1] - this.xs[i]);
            A[i][n + 1] = 3 * ((this.ys[i] - this.ys[i - 1]) / ((this.xs[i] - this.xs[i - 1]) * (this.xs[i] - this.xs[i - 1])) + (this.ys[i + 1] - this.ys[i]) / ((this.xs[i + 1] - this.xs[i]) * (this.xs[i + 1] - this.xs[i])));
          }
          A[0][0] = 2 / (this.xs[1] - this.xs[0]);
          A[0][1] = 1 / (this.xs[1] - this.xs[0]);
          A[0][n + 1] = 3 * (this.ys[1] - this.ys[0]) / ((this.xs[1] - this.xs[0]) * (this.xs[1] - this.xs[0]));
          A[n][n - 1] = 1 / (this.xs[n] - this.xs[n - 1]);
          A[n][n] = 2 / (this.xs[n] - this.xs[n - 1]);
          A[n][n + 1] = 3 * (this.ys[n] - this.ys[n - 1]) / ((this.xs[n] - this.xs[n - 1]) * (this.xs[n] - this.xs[n - 1]));
          return solve(A, ks);
        }
        /**
         * inspired by https://stackoverflow.com/a/40850313/4417327
         */
        getIndexBefore(target) {
          let low = 0;
          let high = this.xs.length;
          let mid = 0;
          while (low < high) {
            mid = Math.floor((low + high) / 2);
            if (this.xs[mid] < target && mid !== low) {
              low = mid;
            } else if (this.xs[mid] >= target && mid !== high) {
              high = mid;
            } else {
              high = low;
            }
          }
          return low + 1;
        }
        at(x) {
          let i = this.getIndexBefore(x);
          const t = (x - this.xs[i - 1]) / (this.xs[i] - this.xs[i - 1]);
          const a = this.ks[i - 1] * (this.xs[i] - this.xs[i - 1]) - (this.ys[i] - this.ys[i - 1]);
          const b = -this.ks[i] * (this.xs[i] - this.xs[i - 1]) + (this.ys[i] - this.ys[i - 1]);
          const q = (1 - t) * this.ys[i - 1] + t * this.ys[i] + t * (1 - t) * (a * (1 - t) + b * t);
          return q;
        }
      };
      function solve(A, ks) {
        const m = A.length;
        let h = 0;
        let k = 0;
        while (h < m && k <= m) {
          let i_max = 0;
          let max = -Infinity;
          for (let i = h; i < m; i++) {
            const v2 = Math.abs(A[i][k]);
            if (v2 > max) {
              i_max = i;
              max = v2;
            }
          }
          if (A[i_max][k] === 0) {
            k++;
          } else {
            swapRows(A, h, i_max);
            for (let i = h + 1; i < m; i++) {
              const f = A[i][k] / A[h][k];
              A[i][k] = 0;
              for (let j = k + 1; j <= m; j++) A[i][j] -= A[h][j] * f;
            }
            h++;
            k++;
          }
        }
        for (let i = m - 1; i >= 0; i--) {
          var v = 0;
          if (A[i][i]) {
            v = A[i][m] / A[i][i];
          }
          ks[i] = v;
          for (let j = i - 1; j >= 0; j--) {
            A[j][m] -= A[j][i] * v;
            A[j][i] = 0;
          }
        }
        return ks;
      }
      function zerosMat(r, c) {
        const A = [];
        for (let i = 0; i < r; i++) A.push(new Float64Array(c));
        return A;
      }
      function swapRows(m, k, l) {
        let p = m[k];
        m[k] = m[l];
        m[l] = p;
      }
    }
  });

  // standalone/platform.ts
  var PageContainer = null;
  function setPage(page2) {
    PageContainer = page2;
  }
  var IsCardMode = true;
  var GetPageRoot = () => PageContainer;
  var Compactify = () => {
  };
  var Tooltips = {};
  var platform_default = { IsOpened: true, AppendViewControls: () => {
  } };
  var IsPIP = false;
  var IsCompactMode = () => false;
  var DisableCompactMode = () => {
  };
  var EnableCompactMode = () => {
  };
  var SetKawarpSuspended = () => {
  };
  var GetLyricsAnswer = () => null;
  function ClearLyricsPageContainer() {
    PageContainer?.querySelector(".LyricsContent")?.replaceChildren();
  }
  var playback = null;
  var anchor = 0;
  var progress = 0;
  var offset = 0;
  function updatePlayback(value) {
    playback = value;
    anchor = performance.now();
    progress = value.progress || 0;
  }
  function setOffset(value) {
    offset = Number(value) || 0;
  }
  var SpotifyPlayer = {
    get IsPlaying() {
      return !!playback?.playing;
    },
    GetPosition: () => Math.max(0, Math.min(
      playback?.track?.duration || 0,
      progress + (playback?.playing ? Math.min(15e3, performance.now() - anchor) : 0)
    )) + offset,
    GetDuration: () => playback?.track?.duration || 0,
    GetUri: () => playback?.track?.lyricsId ? `spotify:track:${playback.track.lyricsId}` : playback?.track?.id,
    Seek: (_position) => {
    }
  };

  // node_modules/nanostores/clean-stores/index.js
  var clean = /* @__PURE__ */ Symbol("clean");

  // node_modules/nanostores/atom/index.js
  var listenerQueue = [];
  var lqIndex = 0;
  var batchSeen = null;
  var QUEUE_ITEMS_PER_LISTENER = 4;
  var nanostoresGlobal = globalThis.nanostoresGlobal ||= { epoch: 0 };
  var drainQueue = () => {
    let thrown;
    let i;
    while (lqIndex < listenerQueue.length) {
      i = lqIndex;
      lqIndex += QUEUE_ITEMS_PER_LISTENER;
      try {
        listenerQueue[i](
          listenerQueue[i + 1].value,
          listenerQueue[i + 2],
          listenerQueue[i + 3]
        );
      } catch (e) {
        thrown = e;
      }
    }
    listenerQueue.length = lqIndex = 0;
    if (thrown) throw thrown;
  };
  var atom = /* @__NO_SIDE_EFFECTS__ */ (initialValue) => {
    let listeners2 = [];
    let $atom = {
      eq: Object.is,
      get() {
        if (!$atom.lc) {
          $atom.listen(() => {
          })();
        }
        return $atom.value;
      },
      init: initialValue,
      lc: 0,
      listen(listener) {
        $atom.lc = listeners2.push(listener);
        return () => {
          for (let i = lqIndex; i < listenerQueue.length; ) {
            if (listenerQueue[i] === listener) {
              listenerQueue.splice(i, QUEUE_ITEMS_PER_LISTENER);
            } else {
              i += QUEUE_ITEMS_PER_LISTENER;
            }
          }
          let index = listeners2.indexOf(listener);
          if (~index) {
            listeners2.splice(index, 1);
            if (!--$atom.lc) $atom.off();
          }
        };
      },
      notify(oldValue, changedKey) {
        nanostoresGlobal.epoch++;
        let runListenerQueue = !listenerQueue.length && !batchSeen;
        for (let listener of listeners2) {
          if (batchSeen?.has(listener)) continue;
          batchSeen?.add(listener);
          listenerQueue.push(
            listener,
            $atom,
            oldValue,
            batchSeen ? void 0 : changedKey
          );
        }
        if (runListenerQueue) {
          drainQueue();
        }
      },
      /* It will be called on last listener unsubscribing.
         We will redefine it in onMount and onStop. */
      off() {
      },
      set(newValue) {
        let oldValue = $atom.value;
        if (!$atom.eq(oldValue, newValue)) {
          $atom.value = newValue;
          $atom.notify(oldValue);
        }
      },
      subscribe(listener) {
        let unbind = $atom.listen(listener);
        listener($atom.value);
        return unbind;
      },
      value: initialValue
    };
    if (true) {
      $atom[clean] = () => {
        listeners2 = [];
        $atom.lc = 0;
        $atom.off();
      };
    }
    return $atom;
  };

  // node_modules/nanostores/lifecycle/index.js
  var MOUNT = 5;
  var UNMOUNT = 6;
  var REVERT_MUTATION = 10;
  var on = (object, listener, eventKey, mutateStore) => {
    object.events = object.events || {};
    if (!object.events[eventKey + REVERT_MUTATION]) {
      object.events[eventKey + REVERT_MUTATION] = mutateStore((eventProps) => {
        object.events[eventKey].reduceRight((event, l) => (l(event), event), {
          shared: {},
          ...eventProps
        });
      });
    }
    object.events[eventKey] = object.events[eventKey] || [];
    object.events[eventKey].push(listener);
    return () => {
      let currentListeners = object.events[eventKey];
      let index = currentListeners.indexOf(listener);
      if (~index) {
        currentListeners.splice(index, 1);
        if (!currentListeners.length) {
          object.events[eventKey + REVERT_MUTATION]();
          delete object.events[eventKey + REVERT_MUTATION];
        }
      }
    };
  };
  var STORE_UNMOUNT_DELAY = 1e3;
  var onMount = ($store, initialize) => {
    let listener = (payload) => {
      let destroy = initialize(payload);
      if (destroy) $store.events[UNMOUNT].push(destroy);
    };
    return on($store, listener, MOUNT, (runListeners) => {
      let originListen = $store.listen;
      $store.listen = (...args) => {
        if (!$store.lc && !$store.active) {
          $store.active = true;
          runListeners();
        }
        return originListen(...args);
      };
      let originOff = $store.off;
      $store.events[UNMOUNT] = [];
      $store.off = () => {
        originOff();
        setTimeout(() => {
          if ($store.active && !$store.lc) {
            $store.active = false;
            for (let destroy of $store.events[UNMOUNT]) destroy();
            $store.events[UNMOUNT] = [];
          }
        }, STORE_UNMOUNT_DELAY);
      };
      if (true) {
        let originClean = $store[clean];
        $store[clean] = () => {
          for (let destroy of $store.events[UNMOUNT]) destroy();
          $store.events[UNMOUNT] = [];
          $store.active = false;
          originClean();
        };
      }
      return () => {
        $store.listen = originListen;
        $store.off = originOff;
      };
    });
  };

  // node_modules/nanostores/warn/index.js
  var warned = {};
  function warn(text) {
    if (!warned[text]) {
      warned[text] = true;
      if (typeof console !== "undefined" && console.warn) {
        console.groupCollapsed("Nano Stores: " + text);
        console.trace("Source of deprecated call");
        console.groupEnd();
      }
    }
  }

  // node_modules/nanostores/computed/index.js
  var computedStore = (stores2, cb, batched2) => {
    if (!Array.isArray(stores2)) stores2 = [stores2];
    let previousArgs;
    let currentEpoch;
    let set = () => {
      if (currentEpoch === nanostoresGlobal.epoch) return;
      currentEpoch = nanostoresGlobal.epoch;
      let args = stores2.map(($store) => $store.get());
      if (!previousArgs?.every((arg, i) => stores2[i].eq(arg, args[i]))) {
        previousArgs = args;
        let value = cb(...args);
        if (value && value.then && value.t) {
          if (true) {
            warn(
              "Use @nanostores/async for async computed. We will remove Promise support in computed() in Nano Stores 2.0"
            );
          }
          value.then((asyncValue) => {
            if (previousArgs === args) {
              $computed.set(asyncValue);
            }
          });
        } else {
          $computed.set(value);
          currentEpoch = nanostoresGlobal.epoch;
        }
      }
    };
    let $computed = atom();
    let get = $computed.get;
    $computed.get = () => {
      set();
      return get();
    };
    if (true) {
      let cleanComputed = $computed[clean];
      $computed[clean] = () => {
        previousArgs = void 0;
        currentEpoch = void 0;
        $computed.value = void 0;
        cleanComputed();
      };
    }
    let timer;
    let run2 = batched2 ? () => {
      clearTimeout(timer);
      timer = setTimeout(set);
    } : set;
    onMount($computed, () => {
      let unbinds = stores2.map(($store) => $store.listen(run2));
      set();
      return () => {
        for (let unbind of unbinds) unbind();
      };
    });
    return $computed;
  };
  var computed = /* @__NO_SIDE_EFFECTS__ */ (stores2, fn) => computedStore(stores2, fn);

  // upstream/spicy-lyrics/project/config.ts
  var ProjectName = "spicy-lyrics";
  var ProjectVersion = "6.6.0";

  // upstream/spicy-lyrics/src/utils/stores.ts
  var SETTINGS_KEY = "SL:settings";
  function readSettingsBlob() {
    const raw = Spicetify.LocalStorage.get(SETTINGS_KEY);
    if (raw === null || raw === void 0) return {};
    try {
      return JSON.parse(raw);
    } catch {
      return {};
    }
  }
  function saveSettingsBlob(obj) {
    Spicetify.LocalStorage.set(SETTINGS_KEY, JSON.stringify(obj));
  }
  function migrateSettingsKeys(blob) {
    const renames = {
      "skip-spicy-font": "skipSpicyFont",
      show_npv_dynamic_bg: "showNpvDynamicBg",
      // Was an experiment; carry over the choice of anyone who toggled it.
      "experiment:duetLinePadding": "duetLinePadding",
      staticBackgroundBlur: "backgroundBlur"
    };
    let changed = false;
    for (const [oldKey, newKey] of Object.entries(renames)) {
      if (oldKey in blob) {
        blob[newKey] = blob[oldKey];
        delete blob[oldKey];
        changed = true;
      }
    }
    if ("staticBackgroundMode" in blob) {
      const styles = {
        off: "dynamic",
        auto: "artist",
        artistHeader: "artist",
        coverArt: "cover",
        color: "color"
      };
      blob.backgroundStyle ??= styles[blob.staticBackgroundMode] ?? "dynamic";
      delete blob.staticBackgroundMode;
      changed = true;
    }
    if ("simpleLyricsModeRenderingType" in blob) {
      delete blob.simpleLyricsModeRenderingType;
      changed = true;
    }
    if ("joinSplitWords" in blob) {
      blob.syllableMerge ??= blob.joinSplitWords ? "steady" : "off";
      delete blob.joinSplitWords;
      changed = true;
    }
    if (migrateRendererStyle(blob)) changed = true;
    if (changed) saveSettingsBlob(blob);
    return blob;
  }
  function migrateRendererStyle(blob) {
    let changed = false;
    if ("simpleLyricsMode" in blob) {
      blob.rendererVisualStyle ??= blob.simpleLyricsMode === true ? "bloom" : "spring";
      delete blob.simpleLyricsMode;
      changed = true;
    }
    if ("experiment:refreshedSimpleLyrics" in blob) {
      delete blob["experiment:refreshedSimpleLyrics"];
      changed = true;
    }
    if ("rendererVisualStyle" in blob && !RENDERER_VISUAL_STYLES.includes(blob.rendererVisualStyle)) {
      delete blob.rendererVisualStyle;
      changed = true;
    }
    return changed;
  }
  var RENDERER_VISUAL_STYLES = ["spring", "bloom"];
  var _settings = migrateSettingsKeys(readSettingsBlob());
  var PersistedSettings = /* @__PURE__ */ new Map();
  function registerPersisted(key, store4, defaultValue) {
    PersistedSettings.set(key, {
      get: () => store4.get(),
      set: (value) => store4.set(value),
      isStored: () => _settings[key] !== void 0,
      unset: () => {
        store4.set(defaultValue);
        delete _settings[key];
        saveSettingsBlob(_settings);
      },
      defaultValue
    });
  }
  function persistAtom(key, defaultValue) {
    const store4 = atom(_settings[key] !== void 0 ? _settings[key] : defaultValue);
    store4.listen((v) => {
      _settings[key] = v;
      saveSettingsBlob(_settings);
    });
    registerPersisted(key, store4, defaultValue);
    return store4;
  }
  var $backgroundStyle = persistAtom("backgroundStyle", "dynamic");
  var $backgroundBlur = persistAtom("backgroundBlur", 0);
  var $lyricsSize = persistAtom("lyricsSize", 100);
  var $rendererVisualStyle = persistAtom("rendererVisualStyle", "spring");
  var isBloomRenderer = () => $rendererVisualStyle.get() === "bloom";
  var $minimalLyricsMode = persistAtom("minimalLyricsMode", false);
  var $syllableMerge = persistAtom("syllableMerge", "off");
  var $syllablePace = persistAtom("syllablePace", false);
  var $romanizationDisplay = persistAtom("romanizationDisplay", "underLine");
  var $lineHoverBackground = persistAtom("lineHoverBackground", true);
  var $duetLinePadding = persistAtom("duetLinePadding", true);
  var $creditsFollowLastLine = persistAtom("creditsFollowLastLine", false);
  var $pinnedCredits = persistAtom("pinnedCredits", "off");
  var $skipSpicyFont = persistAtom("skipSpicyFont", false);
  var $showNpvDynamicBg = persistAtom("showNpvDynamicBg", true);
  var $disableNpvLyrics = persistAtom("disableNpvLyrics", false);
  var $hideNpvLyricsWhenUnavailable = persistAtom(
    "hideNpvLyricsWhenUnavailable",
    true
  );
  var $showNoLyricsNotice = persistAtom("showNoLyricsNotice", true);
  var $showQueueWhenNoLyrics = persistAtom("showQueueWhenNoLyrics", false);
  var $removeSpotifyLyricsButton = persistAtom("removeSpotifyLyricsButton", false);
  var $lockedMediaBox = persistAtom("lockedMediaBox", false);
  var $popupLyricsAllowed = (() => {
    const initial = _settings["popupLyricsAllowed"] !== void 0 ? _settings["popupLyricsAllowed"] : true;
    const store4 = atom(initial);
    store4.listen((v) => {
      _settings["popupLyricsAllowed"] = v;
      saveSettingsBlob(_settings);
    });
    registerPersisted("popupLyricsAllowed", store4, true);
    return store4;
  })();
  var $viewControlsPosition = persistAtom("viewControlsPosition", "Top");
  var $ttmlMakerMode = persistAtom("ttmlMakerMode", true);
  var $ttmlUploadMode = persistAtom("ttmlUploadMode", "persistent");
  var $developerMode = persistAtom("developerMode", false);
  var $timelineOutsideMediaContent = persistAtom(
    "timelineOutsideMediaContent",
    true
  );
  var $motionArtwork = persistAtom("motionArtwork", true);
  var $motionArtworkPriority = persistAtom("motionArtworkPriority", "motion");
  var $motionArtworkOnStage = persistAtom("motionArtworkOnStage", true);
  var $showVolumeSlider = persistAtom("showVolumeSlider", true);
  var $staticAutoScroll = persistAtom("staticAutoScroll", "off");
  var $releaseYearPosition = persistAtom("releaseYearPosition", "off");
  var $playbackOffset = persistAtom("playbackOffset", 0);
  var $seekFadeCompensation = persistAtom("seekFadeCompensation", true);
  var $scrollLeadEnabled = persistAtom("scrollLeadEnabled", false);
  var $scrollLeadMs = persistAtom("scrollLeadMs", 250);
  var $smoothScrolling = persistAtom("smoothScrolling", false);
  var $showScrollToActive = persistAtom("showScrollToActive", true);
  var $animationFpsCapEnabled = persistAtom("animationFpsCapEnabled", false);
  var $animationFpsCap = persistAtom("animationFpsCap", 60);
  var $spicyLyricsVersion = atom(
    window._spicy_lyrics_metadata?.LoadedVersion ?? ProjectVersion
  );
  var $currentLyricsType = atom("None");
  var $lyricsContainerExists = atom(false);
  var $currentlyFetching = atom(false);
  var $currentLyricsData = atom("");

  // upstream/spicy-lyrics/src/utils/CSS/Styles.ts
  function applyStyles(element, styles) {
    if (element) {
      Object.entries(styles).forEach(([key, value]) => {
        element.style[key] = value;
      });
    } else {
      console.warn("Element not found");
    }
  }
  function removeAllStyles(element) {
    if (element) {
      element.removeAttribute("style");
    } else {
      console.warn("Element not found");
    }
  }

  // node_modules/lodash-es/isObject.js
  function isObject(value) {
    var type = typeof value;
    return value != null && (type == "object" || type == "function");
  }
  var isObject_default = isObject;

  // node_modules/lodash-es/_freeGlobal.js
  var freeGlobal = typeof global == "object" && global && global.Object === Object && global;
  var freeGlobal_default = freeGlobal;

  // node_modules/lodash-es/_root.js
  var freeSelf = typeof self == "object" && self && self.Object === Object && self;
  var root = freeGlobal_default || freeSelf || Function("return this")();
  var root_default = root;

  // node_modules/lodash-es/now.js
  var now = function() {
    return root_default.Date.now();
  };
  var now_default = now;

  // node_modules/lodash-es/_trimmedEndIndex.js
  var reWhitespace = /\s/;
  function trimmedEndIndex(string) {
    var index = string.length;
    while (index-- && reWhitespace.test(string.charAt(index))) {
    }
    return index;
  }
  var trimmedEndIndex_default = trimmedEndIndex;

  // node_modules/lodash-es/_baseTrim.js
  var reTrimStart = /^\s+/;
  function baseTrim(string) {
    return string ? string.slice(0, trimmedEndIndex_default(string) + 1).replace(reTrimStart, "") : string;
  }
  var baseTrim_default = baseTrim;

  // node_modules/lodash-es/_Symbol.js
  var Symbol2 = root_default.Symbol;
  var Symbol_default = Symbol2;

  // node_modules/lodash-es/_getRawTag.js
  var objectProto = Object.prototype;
  var hasOwnProperty = objectProto.hasOwnProperty;
  var nativeObjectToString = objectProto.toString;
  var symToStringTag = Symbol_default ? Symbol_default.toStringTag : void 0;
  function getRawTag(value) {
    var isOwn = hasOwnProperty.call(value, symToStringTag), tag = value[symToStringTag];
    try {
      value[symToStringTag] = void 0;
      var unmasked = true;
    } catch (e) {
    }
    var result = nativeObjectToString.call(value);
    if (unmasked) {
      if (isOwn) {
        value[symToStringTag] = tag;
      } else {
        delete value[symToStringTag];
      }
    }
    return result;
  }
  var getRawTag_default = getRawTag;

  // node_modules/lodash-es/_objectToString.js
  var objectProto2 = Object.prototype;
  var nativeObjectToString2 = objectProto2.toString;
  function objectToString(value) {
    return nativeObjectToString2.call(value);
  }
  var objectToString_default = objectToString;

  // node_modules/lodash-es/_baseGetTag.js
  var nullTag = "[object Null]";
  var undefinedTag = "[object Undefined]";
  var symToStringTag2 = Symbol_default ? Symbol_default.toStringTag : void 0;
  function baseGetTag(value) {
    if (value == null) {
      return value === void 0 ? undefinedTag : nullTag;
    }
    return symToStringTag2 && symToStringTag2 in Object(value) ? getRawTag_default(value) : objectToString_default(value);
  }
  var baseGetTag_default = baseGetTag;

  // node_modules/lodash-es/isObjectLike.js
  function isObjectLike(value) {
    return value != null && typeof value == "object";
  }
  var isObjectLike_default = isObjectLike;

  // node_modules/lodash-es/isSymbol.js
  var symbolTag = "[object Symbol]";
  function isSymbol(value) {
    return typeof value == "symbol" || isObjectLike_default(value) && baseGetTag_default(value) == symbolTag;
  }
  var isSymbol_default = isSymbol;

  // node_modules/lodash-es/toNumber.js
  var NAN = 0 / 0;
  var reIsBadHex = /^[-+]0x[0-9a-f]+$/i;
  var reIsBinary = /^0b[01]+$/i;
  var reIsOctal = /^0o[0-7]+$/i;
  var freeParseInt = parseInt;
  function toNumber(value) {
    if (typeof value == "number") {
      return value;
    }
    if (isSymbol_default(value)) {
      return NAN;
    }
    if (isObject_default(value)) {
      var other = typeof value.valueOf == "function" ? value.valueOf() : value;
      value = isObject_default(other) ? other + "" : other;
    }
    if (typeof value != "string") {
      return value === 0 ? value : +value;
    }
    value = baseTrim_default(value);
    var isBinary = reIsBinary.test(value);
    return isBinary || reIsOctal.test(value) ? freeParseInt(value.slice(2), isBinary ? 2 : 8) : reIsBadHex.test(value) ? NAN : +value;
  }
  var toNumber_default = toNumber;

  // node_modules/lodash-es/debounce.js
  var FUNC_ERROR_TEXT = "Expected a function";
  var nativeMax = Math.max;
  var nativeMin = Math.min;
  function debounce(func, wait, options2) {
    var lastArgs, lastThis, maxWait, result, timerId, lastCallTime, lastInvokeTime = 0, leading = false, maxing = false, trailing = true;
    if (typeof func != "function") {
      throw new TypeError(FUNC_ERROR_TEXT);
    }
    wait = toNumber_default(wait) || 0;
    if (isObject_default(options2)) {
      leading = !!options2.leading;
      maxing = "maxWait" in options2;
      maxWait = maxing ? nativeMax(toNumber_default(options2.maxWait) || 0, wait) : maxWait;
      trailing = "trailing" in options2 ? !!options2.trailing : trailing;
    }
    function invokeFunc(time) {
      var args = lastArgs, thisArg = lastThis;
      lastArgs = lastThis = void 0;
      lastInvokeTime = time;
      result = func.apply(thisArg, args);
      return result;
    }
    function leadingEdge(time) {
      lastInvokeTime = time;
      timerId = setTimeout(timerExpired, wait);
      return leading ? invokeFunc(time) : result;
    }
    function remainingWait(time) {
      var timeSinceLastCall = time - lastCallTime, timeSinceLastInvoke = time - lastInvokeTime, timeWaiting = wait - timeSinceLastCall;
      return maxing ? nativeMin(timeWaiting, maxWait - timeSinceLastInvoke) : timeWaiting;
    }
    function shouldInvoke(time) {
      var timeSinceLastCall = time - lastCallTime, timeSinceLastInvoke = time - lastInvokeTime;
      return lastCallTime === void 0 || timeSinceLastCall >= wait || timeSinceLastCall < 0 || maxing && timeSinceLastInvoke >= maxWait;
    }
    function timerExpired() {
      var time = now_default();
      if (shouldInvoke(time)) {
        return trailingEdge(time);
      }
      timerId = setTimeout(timerExpired, remainingWait(time));
    }
    function trailingEdge(time) {
      timerId = void 0;
      if (trailing && lastArgs) {
        return invokeFunc(time);
      }
      lastArgs = lastThis = void 0;
      return result;
    }
    function cancel() {
      if (timerId !== void 0) {
        clearTimeout(timerId);
      }
      lastInvokeTime = 0;
      lastArgs = lastCallTime = lastThis = timerId = void 0;
    }
    function flush() {
      return timerId === void 0 ? result : trailingEdge(now_default());
    }
    function debounced() {
      var time = now_default(), isInvoking = shouldInvoke(time);
      lastArgs = arguments;
      lastThis = this;
      lastCallTime = time;
      if (isInvoking) {
        if (timerId === void 0) {
          return leadingEdge(lastCallTime);
        }
        if (maxing) {
          clearTimeout(timerId);
          timerId = setTimeout(timerExpired, wait);
          return invokeFunc(lastCallTime);
        }
      }
      if (timerId === void 0) {
        timerId = setTimeout(timerExpired, wait);
      }
      return result;
    }
    debounced.cancel = cancel;
    debounced.flush = flush;
    return debounced;
  }
  var debounce_default = debounce;

  // node_modules/lodash-es/throttle.js
  var FUNC_ERROR_TEXT2 = "Expected a function";
  function throttle(func, wait, options2) {
    var leading = true, trailing = true;
    if (typeof func != "function") {
      throw new TypeError(FUNC_ERROR_TEXT2);
    }
    if (isObject_default(options2)) {
      leading = "leading" in options2 ? !!options2.leading : leading;
      trailing = "trailing" in options2 ? !!options2.trailing : trailing;
    }
    return debounce_default(func, wait, {
      "leading": leading,
      "maxWait": wait,
      "trailing": trailing
    });
  }
  var throttle_default = throttle;

  // node_modules/simplebar-core/dist/index.mjs
  var __assign = function() {
    __assign = Object.assign || function __assign2(t) {
      for (var s, i = 1, n = arguments.length; i < n; i++) {
        s = arguments[i];
        for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p)) t[p] = s[p];
      }
      return t;
    };
    return __assign.apply(this, arguments);
  };
  function getElementWindow$1(element) {
    if (!element || !element.ownerDocument || !element.ownerDocument.defaultView) {
      return window;
    }
    return element.ownerDocument.defaultView;
  }
  function getElementDocument$1(element) {
    if (!element || !element.ownerDocument) {
      return document;
    }
    return element.ownerDocument;
  }
  var getOptions$1 = function(obj) {
    var initialObj = {};
    var options2 = Array.prototype.reduce.call(obj, function(acc, attribute) {
      var option = attribute.name.match(/data-simplebar-(.+)/);
      if (option) {
        var key = option[1].replace(/\W+(.)/g, function(_, chr) {
          return chr.toUpperCase();
        });
        switch (attribute.value) {
          case "true":
            acc[key] = true;
            break;
          case "false":
            acc[key] = false;
            break;
          case void 0:
            acc[key] = true;
            break;
          default:
            acc[key] = attribute.value;
        }
      }
      return acc;
    }, initialObj);
    return options2;
  };
  function addClasses$1(el2, classes) {
    var _a2;
    if (!el2)
      return;
    (_a2 = el2.classList).add.apply(_a2, classes.split(" "));
  }
  function removeClasses$1(el2, classes) {
    if (!el2)
      return;
    classes.split(" ").forEach(function(className) {
      el2.classList.remove(className);
    });
  }
  function classNamesToQuery$1(classNames) {
    return ".".concat(classNames.split(" ").join("."));
  }
  var canUseDOM = !!(typeof window !== "undefined" && window.document && window.document.createElement);
  var helpers = /* @__PURE__ */ Object.freeze({
    __proto__: null,
    addClasses: addClasses$1,
    canUseDOM,
    classNamesToQuery: classNamesToQuery$1,
    getElementDocument: getElementDocument$1,
    getElementWindow: getElementWindow$1,
    getOptions: getOptions$1,
    removeClasses: removeClasses$1
  });
  var cachedScrollbarWidth = null;
  var cachedDevicePixelRatio = null;
  if (canUseDOM) {
    window.addEventListener("resize", function() {
      if (cachedDevicePixelRatio !== window.devicePixelRatio) {
        cachedDevicePixelRatio = window.devicePixelRatio;
        cachedScrollbarWidth = null;
      }
    });
  }
  function scrollbarWidth() {
    if (cachedScrollbarWidth === null) {
      if (typeof document === "undefined") {
        cachedScrollbarWidth = 0;
        return cachedScrollbarWidth;
      }
      var body = document.body;
      var box = document.createElement("div");
      box.classList.add("simplebar-hide-scrollbar");
      body.appendChild(box);
      var width = box.getBoundingClientRect().right;
      body.removeChild(box);
      cachedScrollbarWidth = width;
    }
    return cachedScrollbarWidth;
  }
  var getElementWindow = getElementWindow$1;
  var getElementDocument = getElementDocument$1;
  var getOptions = getOptions$1;
  var addClasses = addClasses$1;
  var removeClasses = removeClasses$1;
  var classNamesToQuery = classNamesToQuery$1;
  var SimpleBarCore = (
    /** @class */
    (function() {
      function SimpleBarCore2(element, options2) {
        if (options2 === void 0) {
          options2 = {};
        }
        var _this = this;
        this.removePreventClickId = null;
        this.minScrollbarWidth = 20;
        this.stopScrollDelay = 175;
        this.isScrolling = false;
        this.isMouseEntering = false;
        this.isDragging = false;
        this.scrollXTicking = false;
        this.scrollYTicking = false;
        this.wrapperEl = null;
        this.contentWrapperEl = null;
        this.contentEl = null;
        this.offsetEl = null;
        this.maskEl = null;
        this.placeholderEl = null;
        this.heightAutoObserverWrapperEl = null;
        this.heightAutoObserverEl = null;
        this.rtlHelpers = null;
        this.scrollbarWidth = 0;
        this.resizeObserver = null;
        this.mutationObserver = null;
        this.elStyles = null;
        this.isRtl = null;
        this.mouseX = 0;
        this.mouseY = 0;
        this.onMouseMove = function() {
        };
        this.onWindowResize = function() {
        };
        this.onStopScrolling = function() {
        };
        this.onMouseEntered = function() {
        };
        this.onScroll = function() {
          var elWindow = getElementWindow(_this.el);
          if (!_this.scrollXTicking) {
            elWindow.requestAnimationFrame(_this.scrollX);
            _this.scrollXTicking = true;
          }
          if (!_this.scrollYTicking) {
            elWindow.requestAnimationFrame(_this.scrollY);
            _this.scrollYTicking = true;
          }
          if (!_this.isScrolling) {
            _this.isScrolling = true;
            addClasses(_this.el, _this.classNames.scrolling);
          }
          _this.showScrollbar("x");
          _this.showScrollbar("y");
          _this.onStopScrolling();
        };
        this.scrollX = function() {
          if (_this.axis.x.isOverflowing) {
            _this.positionScrollbar("x");
          }
          _this.scrollXTicking = false;
        };
        this.scrollY = function() {
          if (_this.axis.y.isOverflowing) {
            _this.positionScrollbar("y");
          }
          _this.scrollYTicking = false;
        };
        this._onStopScrolling = function() {
          removeClasses(_this.el, _this.classNames.scrolling);
          if (_this.options.autoHide) {
            _this.hideScrollbar("x");
            _this.hideScrollbar("y");
          }
          _this.isScrolling = false;
        };
        this.onMouseEnter = function() {
          if (!_this.isMouseEntering) {
            addClasses(_this.el, _this.classNames.mouseEntered);
            _this.showScrollbar("x");
            _this.showScrollbar("y");
            _this.isMouseEntering = true;
          }
          _this.onMouseEntered();
        };
        this._onMouseEntered = function() {
          removeClasses(_this.el, _this.classNames.mouseEntered);
          if (_this.options.autoHide) {
            _this.hideScrollbar("x");
            _this.hideScrollbar("y");
          }
          _this.isMouseEntering = false;
        };
        this._onMouseMove = function(e) {
          _this.mouseX = e.clientX;
          _this.mouseY = e.clientY;
          if (_this.axis.x.isOverflowing || _this.axis.x.forceVisible) {
            _this.onMouseMoveForAxis("x");
          }
          if (_this.axis.y.isOverflowing || _this.axis.y.forceVisible) {
            _this.onMouseMoveForAxis("y");
          }
        };
        this.onMouseLeave = function() {
          _this.onMouseMove.cancel();
          if (_this.axis.x.isOverflowing || _this.axis.x.forceVisible) {
            _this.onMouseLeaveForAxis("x");
          }
          if (_this.axis.y.isOverflowing || _this.axis.y.forceVisible) {
            _this.onMouseLeaveForAxis("y");
          }
          _this.mouseX = -1;
          _this.mouseY = -1;
        };
        this._onWindowResize = function() {
          _this.scrollbarWidth = _this.getScrollbarWidth();
          _this.hideNativeScrollbar();
        };
        this.onPointerEvent = function(e) {
          if (!_this.axis.x.track.el || !_this.axis.y.track.el || !_this.axis.x.scrollbar.el || !_this.axis.y.scrollbar.el)
            return;
          var isWithinTrackXBounds, isWithinTrackYBounds;
          _this.axis.x.track.rect = _this.axis.x.track.el.getBoundingClientRect();
          _this.axis.y.track.rect = _this.axis.y.track.el.getBoundingClientRect();
          if (_this.axis.x.isOverflowing || _this.axis.x.forceVisible) {
            isWithinTrackXBounds = _this.isWithinBounds(_this.axis.x.track.rect);
          }
          if (_this.axis.y.isOverflowing || _this.axis.y.forceVisible) {
            isWithinTrackYBounds = _this.isWithinBounds(_this.axis.y.track.rect);
          }
          if (isWithinTrackXBounds || isWithinTrackYBounds) {
            e.stopPropagation();
            if (e.type === "pointerdown" && e.pointerType !== "touch") {
              if (isWithinTrackXBounds) {
                _this.axis.x.scrollbar.rect = _this.axis.x.scrollbar.el.getBoundingClientRect();
                if (_this.isWithinBounds(_this.axis.x.scrollbar.rect)) {
                  _this.onDragStart(e, "x");
                } else {
                  _this.onTrackClick(e, "x");
                }
              }
              if (isWithinTrackYBounds) {
                _this.axis.y.scrollbar.rect = _this.axis.y.scrollbar.el.getBoundingClientRect();
                if (_this.isWithinBounds(_this.axis.y.scrollbar.rect)) {
                  _this.onDragStart(e, "y");
                } else {
                  _this.onTrackClick(e, "y");
                }
              }
            }
          }
        };
        this.drag = function(e) {
          var _a2, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l;
          if (!_this.draggedAxis || !_this.contentWrapperEl)
            return;
          var eventOffset;
          var track = _this.axis[_this.draggedAxis].track;
          var trackSize = (_b = (_a2 = track.rect) === null || _a2 === void 0 ? void 0 : _a2[_this.axis[_this.draggedAxis].sizeAttr]) !== null && _b !== void 0 ? _b : 0;
          var scrollbar = _this.axis[_this.draggedAxis].scrollbar;
          var contentSize = (_d = (_c = _this.contentWrapperEl) === null || _c === void 0 ? void 0 : _c[_this.axis[_this.draggedAxis].scrollSizeAttr]) !== null && _d !== void 0 ? _d : 0;
          var hostSize = parseInt((_f = (_e = _this.elStyles) === null || _e === void 0 ? void 0 : _e[_this.axis[_this.draggedAxis].sizeAttr]) !== null && _f !== void 0 ? _f : "0px", 10);
          e.preventDefault();
          e.stopPropagation();
          if (_this.draggedAxis === "y") {
            eventOffset = e.pageY;
          } else {
            eventOffset = e.pageX;
          }
          var dragPos = eventOffset - ((_h = (_g = track.rect) === null || _g === void 0 ? void 0 : _g[_this.axis[_this.draggedAxis].offsetAttr]) !== null && _h !== void 0 ? _h : 0) - _this.axis[_this.draggedAxis].dragOffset;
          dragPos = _this.draggedAxis === "x" && _this.isRtl ? ((_k = (_j = track.rect) === null || _j === void 0 ? void 0 : _j[_this.axis[_this.draggedAxis].sizeAttr]) !== null && _k !== void 0 ? _k : 0) - scrollbar.size - dragPos : dragPos;
          var dragPerc = dragPos / (trackSize - scrollbar.size);
          var scrollPos = dragPerc * (contentSize - hostSize);
          if (_this.draggedAxis === "x" && _this.isRtl) {
            scrollPos = ((_l = SimpleBarCore2.getRtlHelpers()) === null || _l === void 0 ? void 0 : _l.isScrollingToNegative) ? -scrollPos : scrollPos;
          }
          _this.contentWrapperEl[_this.axis[_this.draggedAxis].scrollOffsetAttr] = scrollPos;
        };
        this.onEndDrag = function(e) {
          _this.isDragging = false;
          var elDocument = getElementDocument(_this.el);
          var elWindow = getElementWindow(_this.el);
          e.preventDefault();
          e.stopPropagation();
          removeClasses(_this.el, _this.classNames.dragging);
          _this.onStopScrolling();
          elDocument.removeEventListener("mousemove", _this.drag, true);
          elDocument.removeEventListener("mouseup", _this.onEndDrag, true);
          _this.removePreventClickId = elWindow.setTimeout(function() {
            elDocument.removeEventListener("click", _this.preventClick, true);
            elDocument.removeEventListener("dblclick", _this.preventClick, true);
            _this.removePreventClickId = null;
          });
        };
        this.preventClick = function(e) {
          e.preventDefault();
          e.stopPropagation();
        };
        this.el = element;
        this.options = __assign(__assign({}, SimpleBarCore2.defaultOptions), options2);
        this.classNames = __assign(__assign({}, SimpleBarCore2.defaultOptions.classNames), options2.classNames);
        this.axis = {
          x: {
            scrollOffsetAttr: "scrollLeft",
            sizeAttr: "width",
            scrollSizeAttr: "scrollWidth",
            offsetSizeAttr: "offsetWidth",
            offsetAttr: "left",
            overflowAttr: "overflowX",
            dragOffset: 0,
            isOverflowing: true,
            forceVisible: false,
            track: { size: null, el: null, rect: null, isVisible: false },
            scrollbar: { size: null, el: null, rect: null, isVisible: false }
          },
          y: {
            scrollOffsetAttr: "scrollTop",
            sizeAttr: "height",
            scrollSizeAttr: "scrollHeight",
            offsetSizeAttr: "offsetHeight",
            offsetAttr: "top",
            overflowAttr: "overflowY",
            dragOffset: 0,
            isOverflowing: true,
            forceVisible: false,
            track: { size: null, el: null, rect: null, isVisible: false },
            scrollbar: { size: null, el: null, rect: null, isVisible: false }
          }
        };
        if (typeof this.el !== "object" || !this.el.nodeName) {
          throw new Error("Argument passed to SimpleBar must be an HTML element instead of ".concat(this.el));
        }
        this.onMouseMove = throttle_default(this._onMouseMove, 64);
        this.onWindowResize = debounce_default(this._onWindowResize, 64, { leading: true });
        this.onStopScrolling = debounce_default(this._onStopScrolling, this.stopScrollDelay);
        this.onMouseEntered = debounce_default(this._onMouseEntered, this.stopScrollDelay);
        this.init();
      }
      SimpleBarCore2.getRtlHelpers = function() {
        if (SimpleBarCore2.rtlHelpers) {
          return SimpleBarCore2.rtlHelpers;
        }
        var dummyDiv = document.createElement("div");
        dummyDiv.innerHTML = '<div class="simplebar-dummy-scrollbar-size"><div></div></div>';
        var scrollbarDummyEl = dummyDiv.firstElementChild;
        var dummyChild = scrollbarDummyEl === null || scrollbarDummyEl === void 0 ? void 0 : scrollbarDummyEl.firstElementChild;
        if (!dummyChild)
          return null;
        document.body.appendChild(scrollbarDummyEl);
        scrollbarDummyEl.scrollLeft = 0;
        var dummyContainerOffset = SimpleBarCore2.getOffset(scrollbarDummyEl);
        var dummyChildOffset = SimpleBarCore2.getOffset(dummyChild);
        scrollbarDummyEl.scrollLeft = -999;
        var dummyChildOffsetAfterScroll = SimpleBarCore2.getOffset(dummyChild);
        document.body.removeChild(scrollbarDummyEl);
        SimpleBarCore2.rtlHelpers = {
          // determines if the scrolling is responding with negative values
          isScrollOriginAtZero: dummyContainerOffset.left !== dummyChildOffset.left,
          // determines if the origin scrollbar position is inverted or not (positioned on left or right)
          isScrollingToNegative: dummyChildOffset.left !== dummyChildOffsetAfterScroll.left
        };
        return SimpleBarCore2.rtlHelpers;
      };
      SimpleBarCore2.prototype.getScrollbarWidth = function() {
        try {
          if (this.contentWrapperEl && getComputedStyle(this.contentWrapperEl, "::-webkit-scrollbar").display === "none" || "scrollbarWidth" in document.documentElement.style || "-ms-overflow-style" in document.documentElement.style) {
            return 0;
          } else {
            return scrollbarWidth();
          }
        } catch (e) {
          return scrollbarWidth();
        }
      };
      SimpleBarCore2.getOffset = function(el2) {
        var rect = el2.getBoundingClientRect();
        var elDocument = getElementDocument(el2);
        var elWindow = getElementWindow(el2);
        return {
          top: rect.top + (elWindow.pageYOffset || elDocument.documentElement.scrollTop),
          left: rect.left + (elWindow.pageXOffset || elDocument.documentElement.scrollLeft)
        };
      };
      SimpleBarCore2.prototype.init = function() {
        if (canUseDOM) {
          this.initDOM();
          this.rtlHelpers = SimpleBarCore2.getRtlHelpers();
          this.scrollbarWidth = this.getScrollbarWidth();
          this.recalculate();
          this.initListeners();
        }
      };
      SimpleBarCore2.prototype.initDOM = function() {
        var _a2, _b;
        this.wrapperEl = this.el.querySelector(classNamesToQuery(this.classNames.wrapper));
        this.contentWrapperEl = this.options.scrollableNode || this.el.querySelector(classNamesToQuery(this.classNames.contentWrapper));
        this.contentEl = this.options.contentNode || this.el.querySelector(classNamesToQuery(this.classNames.contentEl));
        this.offsetEl = this.el.querySelector(classNamesToQuery(this.classNames.offset));
        this.maskEl = this.el.querySelector(classNamesToQuery(this.classNames.mask));
        this.placeholderEl = this.findChild(this.wrapperEl, classNamesToQuery(this.classNames.placeholder));
        this.heightAutoObserverWrapperEl = this.el.querySelector(classNamesToQuery(this.classNames.heightAutoObserverWrapperEl));
        this.heightAutoObserverEl = this.el.querySelector(classNamesToQuery(this.classNames.heightAutoObserverEl));
        this.axis.x.track.el = this.findChild(this.el, "".concat(classNamesToQuery(this.classNames.track)).concat(classNamesToQuery(this.classNames.horizontal)));
        this.axis.y.track.el = this.findChild(this.el, "".concat(classNamesToQuery(this.classNames.track)).concat(classNamesToQuery(this.classNames.vertical)));
        this.axis.x.scrollbar.el = ((_a2 = this.axis.x.track.el) === null || _a2 === void 0 ? void 0 : _a2.querySelector(classNamesToQuery(this.classNames.scrollbar))) || null;
        this.axis.y.scrollbar.el = ((_b = this.axis.y.track.el) === null || _b === void 0 ? void 0 : _b.querySelector(classNamesToQuery(this.classNames.scrollbar))) || null;
        if (!this.options.autoHide) {
          addClasses(this.axis.x.scrollbar.el, this.classNames.visible);
          addClasses(this.axis.y.scrollbar.el, this.classNames.visible);
        }
      };
      SimpleBarCore2.prototype.initListeners = function() {
        var _this = this;
        var _a2;
        var elWindow = getElementWindow(this.el);
        this.el.addEventListener("mouseenter", this.onMouseEnter);
        this.el.addEventListener("pointerdown", this.onPointerEvent, true);
        this.el.addEventListener("mousemove", this.onMouseMove);
        this.el.addEventListener("mouseleave", this.onMouseLeave);
        (_a2 = this.contentWrapperEl) === null || _a2 === void 0 ? void 0 : _a2.addEventListener("scroll", this.onScroll);
        elWindow.addEventListener("resize", this.onWindowResize);
        if (!this.contentEl)
          return;
        if (window.ResizeObserver) {
          var resizeObserverStarted_1 = false;
          var resizeObserver2 = elWindow.ResizeObserver || ResizeObserver;
          this.resizeObserver = new resizeObserver2(function() {
            if (!resizeObserverStarted_1)
              return;
            elWindow.requestAnimationFrame(function() {
              _this.recalculate();
            });
          });
          this.resizeObserver.observe(this.el);
          this.resizeObserver.observe(this.contentEl);
          elWindow.requestAnimationFrame(function() {
            resizeObserverStarted_1 = true;
          });
        }
        this.mutationObserver = new elWindow.MutationObserver(function() {
          elWindow.requestAnimationFrame(function() {
            _this.recalculate();
          });
        });
        this.mutationObserver.observe(this.contentEl, {
          childList: true,
          subtree: true,
          characterData: true
        });
      };
      SimpleBarCore2.prototype.recalculate = function() {
        if (!this.heightAutoObserverEl || !this.contentEl || !this.contentWrapperEl || !this.wrapperEl || !this.placeholderEl)
          return;
        var elWindow = getElementWindow(this.el);
        this.elStyles = elWindow.getComputedStyle(this.el);
        this.isRtl = this.elStyles.direction === "rtl";
        var contentElOffsetWidth = this.contentEl.offsetWidth;
        var isHeightAuto = this.heightAutoObserverEl.offsetHeight <= 1;
        var isWidthAuto = this.heightAutoObserverEl.offsetWidth <= 1 || contentElOffsetWidth > 0;
        var contentWrapperElOffsetWidth = this.contentWrapperEl.offsetWidth;
        var elOverflowX = this.elStyles.overflowX;
        var elOverflowY = this.elStyles.overflowY;
        this.contentEl.style.padding = "".concat(this.elStyles.paddingTop, " ").concat(this.elStyles.paddingRight, " ").concat(this.elStyles.paddingBottom, " ").concat(this.elStyles.paddingLeft);
        this.wrapperEl.style.margin = "-".concat(this.elStyles.paddingTop, " -").concat(this.elStyles.paddingRight, " -").concat(this.elStyles.paddingBottom, " -").concat(this.elStyles.paddingLeft);
        var contentElScrollHeight = this.contentEl.scrollHeight;
        var contentElScrollWidth = this.contentEl.scrollWidth;
        this.contentWrapperEl.style.height = isHeightAuto ? "auto" : "100%";
        this.placeholderEl.style.width = isWidthAuto ? "".concat(contentElOffsetWidth || contentElScrollWidth, "px") : "auto";
        this.placeholderEl.style.height = "".concat(contentElScrollHeight, "px");
        var contentWrapperElOffsetHeight = this.contentWrapperEl.offsetHeight;
        this.axis.x.isOverflowing = contentElOffsetWidth !== 0 && contentElScrollWidth > contentElOffsetWidth;
        this.axis.y.isOverflowing = contentElScrollHeight > contentWrapperElOffsetHeight;
        this.axis.x.isOverflowing = elOverflowX === "hidden" ? false : this.axis.x.isOverflowing;
        this.axis.y.isOverflowing = elOverflowY === "hidden" ? false : this.axis.y.isOverflowing;
        this.axis.x.forceVisible = this.options.forceVisible === "x" || this.options.forceVisible === true;
        this.axis.y.forceVisible = this.options.forceVisible === "y" || this.options.forceVisible === true;
        this.hideNativeScrollbar();
        var offsetForXScrollbar = this.axis.x.isOverflowing ? this.scrollbarWidth : 0;
        var offsetForYScrollbar = this.axis.y.isOverflowing ? this.scrollbarWidth : 0;
        this.axis.x.isOverflowing = this.axis.x.isOverflowing && contentElScrollWidth > contentWrapperElOffsetWidth - offsetForYScrollbar;
        this.axis.y.isOverflowing = this.axis.y.isOverflowing && contentElScrollHeight > contentWrapperElOffsetHeight - offsetForXScrollbar;
        this.axis.x.scrollbar.size = this.getScrollbarSize("x");
        this.axis.y.scrollbar.size = this.getScrollbarSize("y");
        if (this.axis.x.scrollbar.el)
          this.axis.x.scrollbar.el.style.width = "".concat(this.axis.x.scrollbar.size, "px");
        if (this.axis.y.scrollbar.el)
          this.axis.y.scrollbar.el.style.height = "".concat(this.axis.y.scrollbar.size, "px");
        this.positionScrollbar("x");
        this.positionScrollbar("y");
        this.toggleTrackVisibility("x");
        this.toggleTrackVisibility("y");
      };
      SimpleBarCore2.prototype.getScrollbarSize = function(axis) {
        var _a2, _b;
        if (axis === void 0) {
          axis = "y";
        }
        if (!this.axis[axis].isOverflowing || !this.contentEl) {
          return 0;
        }
        var contentSize = this.contentEl[this.axis[axis].scrollSizeAttr];
        var trackSize = (_b = (_a2 = this.axis[axis].track.el) === null || _a2 === void 0 ? void 0 : _a2[this.axis[axis].offsetSizeAttr]) !== null && _b !== void 0 ? _b : 0;
        var scrollbarRatio = trackSize / contentSize;
        var scrollbarSize;
        scrollbarSize = Math.max(~~(scrollbarRatio * trackSize), this.options.scrollbarMinSize);
        if (this.options.scrollbarMaxSize) {
          scrollbarSize = Math.min(scrollbarSize, this.options.scrollbarMaxSize);
        }
        return scrollbarSize;
      };
      SimpleBarCore2.prototype.positionScrollbar = function(axis) {
        var _a2, _b, _c;
        if (axis === void 0) {
          axis = "y";
        }
        var scrollbar = this.axis[axis].scrollbar;
        if (!this.axis[axis].isOverflowing || !this.contentWrapperEl || !scrollbar.el || !this.elStyles) {
          return;
        }
        var contentSize = this.contentWrapperEl[this.axis[axis].scrollSizeAttr];
        var trackSize = ((_a2 = this.axis[axis].track.el) === null || _a2 === void 0 ? void 0 : _a2[this.axis[axis].offsetSizeAttr]) || 0;
        var hostSize = parseInt(this.elStyles[this.axis[axis].sizeAttr], 10);
        var scrollOffset = this.contentWrapperEl[this.axis[axis].scrollOffsetAttr];
        scrollOffset = axis === "x" && this.isRtl && ((_b = SimpleBarCore2.getRtlHelpers()) === null || _b === void 0 ? void 0 : _b.isScrollOriginAtZero) ? -scrollOffset : scrollOffset;
        if (axis === "x" && this.isRtl) {
          scrollOffset = ((_c = SimpleBarCore2.getRtlHelpers()) === null || _c === void 0 ? void 0 : _c.isScrollingToNegative) ? scrollOffset : -scrollOffset;
        }
        var scrollPourcent = scrollOffset / (contentSize - hostSize);
        var handleOffset = ~~((trackSize - scrollbar.size) * scrollPourcent);
        handleOffset = axis === "x" && this.isRtl ? -handleOffset + (trackSize - scrollbar.size) : handleOffset;
        scrollbar.el.style.transform = axis === "x" ? "translate3d(".concat(handleOffset, "px, 0, 0)") : "translate3d(0, ".concat(handleOffset, "px, 0)");
      };
      SimpleBarCore2.prototype.toggleTrackVisibility = function(axis) {
        if (axis === void 0) {
          axis = "y";
        }
        var track = this.axis[axis].track.el;
        var scrollbar = this.axis[axis].scrollbar.el;
        if (!track || !scrollbar || !this.contentWrapperEl)
          return;
        if (this.axis[axis].isOverflowing || this.axis[axis].forceVisible) {
          track.style.visibility = "visible";
          this.contentWrapperEl.style[this.axis[axis].overflowAttr] = "scroll";
          this.el.classList.add("".concat(this.classNames.scrollable, "-").concat(axis));
        } else {
          track.style.visibility = "hidden";
          this.contentWrapperEl.style[this.axis[axis].overflowAttr] = "hidden";
          this.el.classList.remove("".concat(this.classNames.scrollable, "-").concat(axis));
        }
        if (this.axis[axis].isOverflowing) {
          scrollbar.style.display = "block";
        } else {
          scrollbar.style.display = "none";
        }
      };
      SimpleBarCore2.prototype.showScrollbar = function(axis) {
        if (axis === void 0) {
          axis = "y";
        }
        if (this.axis[axis].isOverflowing && !this.axis[axis].scrollbar.isVisible) {
          addClasses(this.axis[axis].scrollbar.el, this.classNames.visible);
          this.axis[axis].scrollbar.isVisible = true;
        }
      };
      SimpleBarCore2.prototype.hideScrollbar = function(axis) {
        if (axis === void 0) {
          axis = "y";
        }
        if (this.isDragging)
          return;
        if (this.axis[axis].isOverflowing && this.axis[axis].scrollbar.isVisible) {
          removeClasses(this.axis[axis].scrollbar.el, this.classNames.visible);
          this.axis[axis].scrollbar.isVisible = false;
        }
      };
      SimpleBarCore2.prototype.hideNativeScrollbar = function() {
        if (!this.offsetEl)
          return;
        this.offsetEl.style[this.isRtl ? "left" : "right"] = this.axis.y.isOverflowing || this.axis.y.forceVisible ? "-".concat(this.scrollbarWidth, "px") : "0px";
        this.offsetEl.style.bottom = this.axis.x.isOverflowing || this.axis.x.forceVisible ? "-".concat(this.scrollbarWidth, "px") : "0px";
      };
      SimpleBarCore2.prototype.onMouseMoveForAxis = function(axis) {
        if (axis === void 0) {
          axis = "y";
        }
        var currentAxis = this.axis[axis];
        if (!currentAxis.track.el || !currentAxis.scrollbar.el)
          return;
        currentAxis.track.rect = currentAxis.track.el.getBoundingClientRect();
        currentAxis.scrollbar.rect = currentAxis.scrollbar.el.getBoundingClientRect();
        if (this.isWithinBounds(currentAxis.track.rect)) {
          this.showScrollbar(axis);
          addClasses(currentAxis.track.el, this.classNames.hover);
          if (this.isWithinBounds(currentAxis.scrollbar.rect)) {
            addClasses(currentAxis.scrollbar.el, this.classNames.hover);
          } else {
            removeClasses(currentAxis.scrollbar.el, this.classNames.hover);
          }
        } else {
          removeClasses(currentAxis.track.el, this.classNames.hover);
          if (this.options.autoHide) {
            this.hideScrollbar(axis);
          }
        }
      };
      SimpleBarCore2.prototype.onMouseLeaveForAxis = function(axis) {
        if (axis === void 0) {
          axis = "y";
        }
        removeClasses(this.axis[axis].track.el, this.classNames.hover);
        removeClasses(this.axis[axis].scrollbar.el, this.classNames.hover);
        if (this.options.autoHide) {
          this.hideScrollbar(axis);
        }
      };
      SimpleBarCore2.prototype.onDragStart = function(e, axis) {
        var _a2;
        if (axis === void 0) {
          axis = "y";
        }
        this.isDragging = true;
        var elDocument = getElementDocument(this.el);
        var elWindow = getElementWindow(this.el);
        var scrollbar = this.axis[axis].scrollbar;
        var eventOffset = axis === "y" ? e.pageY : e.pageX;
        this.axis[axis].dragOffset = eventOffset - (((_a2 = scrollbar.rect) === null || _a2 === void 0 ? void 0 : _a2[this.axis[axis].offsetAttr]) || 0);
        this.draggedAxis = axis;
        addClasses(this.el, this.classNames.dragging);
        elDocument.addEventListener("mousemove", this.drag, true);
        elDocument.addEventListener("mouseup", this.onEndDrag, true);
        if (this.removePreventClickId === null) {
          elDocument.addEventListener("click", this.preventClick, true);
          elDocument.addEventListener("dblclick", this.preventClick, true);
        } else {
          elWindow.clearTimeout(this.removePreventClickId);
          this.removePreventClickId = null;
        }
      };
      SimpleBarCore2.prototype.onTrackClick = function(e, axis) {
        var _this = this;
        var _a2, _b, _c, _d;
        if (axis === void 0) {
          axis = "y";
        }
        var currentAxis = this.axis[axis];
        if (!this.options.clickOnTrack || !currentAxis.scrollbar.el || !this.contentWrapperEl)
          return;
        e.preventDefault();
        var elWindow = getElementWindow(this.el);
        this.axis[axis].scrollbar.rect = currentAxis.scrollbar.el.getBoundingClientRect();
        var scrollbar = this.axis[axis].scrollbar;
        var scrollbarOffset = (_b = (_a2 = scrollbar.rect) === null || _a2 === void 0 ? void 0 : _a2[this.axis[axis].offsetAttr]) !== null && _b !== void 0 ? _b : 0;
        var hostSize = parseInt((_d = (_c = this.elStyles) === null || _c === void 0 ? void 0 : _c[this.axis[axis].sizeAttr]) !== null && _d !== void 0 ? _d : "0px", 10);
        var scrolled = this.contentWrapperEl[this.axis[axis].scrollOffsetAttr];
        var t = axis === "y" ? this.mouseY - scrollbarOffset : this.mouseX - scrollbarOffset;
        var dir = t < 0 ? -1 : 1;
        var scrollSize = dir === -1 ? scrolled - hostSize : scrolled + hostSize;
        var speed = 40;
        var scrollTo = function() {
          if (!_this.contentWrapperEl)
            return;
          if (dir === -1) {
            if (scrolled > scrollSize) {
              scrolled -= speed;
              _this.contentWrapperEl[_this.axis[axis].scrollOffsetAttr] = scrolled;
              elWindow.requestAnimationFrame(scrollTo);
            }
          } else {
            if (scrolled < scrollSize) {
              scrolled += speed;
              _this.contentWrapperEl[_this.axis[axis].scrollOffsetAttr] = scrolled;
              elWindow.requestAnimationFrame(scrollTo);
            }
          }
        };
        scrollTo();
      };
      SimpleBarCore2.prototype.getContentElement = function() {
        return this.contentEl;
      };
      SimpleBarCore2.prototype.getScrollElement = function() {
        return this.contentWrapperEl;
      };
      SimpleBarCore2.prototype.removeListeners = function() {
        var elWindow = getElementWindow(this.el);
        this.el.removeEventListener("mouseenter", this.onMouseEnter);
        this.el.removeEventListener("pointerdown", this.onPointerEvent, true);
        this.el.removeEventListener("mousemove", this.onMouseMove);
        this.el.removeEventListener("mouseleave", this.onMouseLeave);
        if (this.contentWrapperEl) {
          this.contentWrapperEl.removeEventListener("scroll", this.onScroll);
        }
        elWindow.removeEventListener("resize", this.onWindowResize);
        if (this.mutationObserver) {
          this.mutationObserver.disconnect();
        }
        if (this.resizeObserver) {
          this.resizeObserver.disconnect();
        }
        this.onMouseMove.cancel();
        this.onWindowResize.cancel();
        this.onStopScrolling.cancel();
        this.onMouseEntered.cancel();
      };
      SimpleBarCore2.prototype.unMount = function() {
        this.removeListeners();
      };
      SimpleBarCore2.prototype.isWithinBounds = function(bbox) {
        return this.mouseX >= bbox.left && this.mouseX <= bbox.left + bbox.width && this.mouseY >= bbox.top && this.mouseY <= bbox.top + bbox.height;
      };
      SimpleBarCore2.prototype.findChild = function(el2, query) {
        var matches = el2.matches || el2.webkitMatchesSelector || el2.mozMatchesSelector || el2.msMatchesSelector;
        return Array.prototype.filter.call(el2.children, function(child) {
          return matches.call(child, query);
        })[0];
      };
      SimpleBarCore2.rtlHelpers = null;
      SimpleBarCore2.defaultOptions = {
        forceVisible: false,
        clickOnTrack: true,
        scrollbarMinSize: 25,
        scrollbarMaxSize: 0,
        ariaLabel: "scrollable content",
        tabIndex: 0,
        classNames: {
          contentEl: "simplebar-content",
          contentWrapper: "simplebar-content-wrapper",
          offset: "simplebar-offset",
          mask: "simplebar-mask",
          wrapper: "simplebar-wrapper",
          placeholder: "simplebar-placeholder",
          scrollbar: "simplebar-scrollbar",
          track: "simplebar-track",
          heightAutoObserverWrapperEl: "simplebar-height-auto-observer-wrapper",
          heightAutoObserverEl: "simplebar-height-auto-observer",
          visible: "simplebar-visible",
          horizontal: "simplebar-horizontal",
          vertical: "simplebar-vertical",
          hover: "simplebar-hover",
          dragging: "simplebar-dragging",
          scrolling: "simplebar-scrolling",
          scrollable: "simplebar-scrollable",
          mouseEntered: "simplebar-mouse-entered"
        },
        scrollableNode: null,
        contentNode: null,
        autoHide: true
      };
      SimpleBarCore2.getOptions = getOptions;
      SimpleBarCore2.helpers = helpers;
      return SimpleBarCore2;
    })()
  );

  // node_modules/simplebar/dist/index.mjs
  var extendStatics = function(d, b) {
    extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d2, b2) {
      d2.__proto__ = b2;
    } || function(d2, b2) {
      for (var p in b2) if (Object.prototype.hasOwnProperty.call(b2, p)) d2[p] = b2[p];
    };
    return extendStatics(d, b);
  };
  function __extends(d, b) {
    if (typeof b !== "function" && b !== null)
      throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
    extendStatics(d, b);
    function __() {
      this.constructor = d;
    }
    d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
  }
  var _a = SimpleBarCore.helpers;
  var getOptions2 = _a.getOptions;
  var addClasses2 = _a.addClasses;
  var canUseDOM2 = _a.canUseDOM;
  var SimpleBar = (
    /** @class */
    (function(_super) {
      __extends(SimpleBar2, _super);
      function SimpleBar2() {
        var args = [];
        for (var _i = 0; _i < arguments.length; _i++) {
          args[_i] = arguments[_i];
        }
        var _this = _super.apply(this, args) || this;
        SimpleBar2.instances.set(args[0], _this);
        return _this;
      }
      SimpleBar2.initDOMLoadedElements = function() {
        document.removeEventListener("DOMContentLoaded", this.initDOMLoadedElements);
        window.removeEventListener("load", this.initDOMLoadedElements);
        Array.prototype.forEach.call(document.querySelectorAll("[data-simplebar]"), function(el2) {
          if (el2.getAttribute("data-simplebar") !== "init" && !SimpleBar2.instances.has(el2))
            new SimpleBar2(el2, getOptions2(el2.attributes));
        });
      };
      SimpleBar2.removeObserver = function() {
        var _a2;
        (_a2 = SimpleBar2.globalObserver) === null || _a2 === void 0 ? void 0 : _a2.disconnect();
      };
      SimpleBar2.prototype.initDOM = function() {
        var _this = this;
        var _a2, _b, _c;
        if (!Array.prototype.filter.call(this.el.children, function(child) {
          return child.classList.contains(_this.classNames.wrapper);
        }).length) {
          this.wrapperEl = document.createElement("div");
          this.contentWrapperEl = document.createElement("div");
          this.offsetEl = document.createElement("div");
          this.maskEl = document.createElement("div");
          this.contentEl = document.createElement("div");
          this.placeholderEl = document.createElement("div");
          this.heightAutoObserverWrapperEl = document.createElement("div");
          this.heightAutoObserverEl = document.createElement("div");
          addClasses2(this.wrapperEl, this.classNames.wrapper);
          addClasses2(this.contentWrapperEl, this.classNames.contentWrapper);
          addClasses2(this.offsetEl, this.classNames.offset);
          addClasses2(this.maskEl, this.classNames.mask);
          addClasses2(this.contentEl, this.classNames.contentEl);
          addClasses2(this.placeholderEl, this.classNames.placeholder);
          addClasses2(this.heightAutoObserverWrapperEl, this.classNames.heightAutoObserverWrapperEl);
          addClasses2(this.heightAutoObserverEl, this.classNames.heightAutoObserverEl);
          while (this.el.firstChild) {
            this.contentEl.appendChild(this.el.firstChild);
          }
          this.contentWrapperEl.appendChild(this.contentEl);
          this.offsetEl.appendChild(this.contentWrapperEl);
          this.maskEl.appendChild(this.offsetEl);
          this.heightAutoObserverWrapperEl.appendChild(this.heightAutoObserverEl);
          this.wrapperEl.appendChild(this.heightAutoObserverWrapperEl);
          this.wrapperEl.appendChild(this.maskEl);
          this.wrapperEl.appendChild(this.placeholderEl);
          this.el.appendChild(this.wrapperEl);
          (_a2 = this.contentWrapperEl) === null || _a2 === void 0 ? void 0 : _a2.setAttribute("tabindex", this.options.tabIndex.toString());
          (_b = this.contentWrapperEl) === null || _b === void 0 ? void 0 : _b.setAttribute("role", "region");
          (_c = this.contentWrapperEl) === null || _c === void 0 ? void 0 : _c.setAttribute("aria-label", this.options.ariaLabel);
        }
        if (!this.axis.x.track.el || !this.axis.y.track.el) {
          var track = document.createElement("div");
          var scrollbar = document.createElement("div");
          addClasses2(track, this.classNames.track);
          addClasses2(scrollbar, this.classNames.scrollbar);
          track.appendChild(scrollbar);
          this.axis.x.track.el = track.cloneNode(true);
          addClasses2(this.axis.x.track.el, this.classNames.horizontal);
          this.axis.y.track.el = track.cloneNode(true);
          addClasses2(this.axis.y.track.el, this.classNames.vertical);
          this.el.appendChild(this.axis.x.track.el);
          this.el.appendChild(this.axis.y.track.el);
        }
        SimpleBarCore.prototype.initDOM.call(this);
        this.el.setAttribute("data-simplebar", "init");
      };
      SimpleBar2.prototype.unMount = function() {
        SimpleBarCore.prototype.unMount.call(this);
        SimpleBar2.instances["delete"](this.el);
      };
      SimpleBar2.initHtmlApi = function() {
        this.initDOMLoadedElements = this.initDOMLoadedElements.bind(this);
        if (typeof MutationObserver !== "undefined") {
          this.globalObserver = new MutationObserver(SimpleBar2.handleMutations);
          this.globalObserver.observe(document, { childList: true, subtree: true });
        }
        if (document.readyState === "complete" || // @ts-ignore: IE specific
        document.readyState !== "loading" && !document.documentElement.doScroll) {
          window.setTimeout(this.initDOMLoadedElements);
        } else {
          document.addEventListener("DOMContentLoaded", this.initDOMLoadedElements);
          window.addEventListener("load", this.initDOMLoadedElements);
        }
      };
      SimpleBar2.handleMutations = function(mutations) {
        mutations.forEach(function(mutation) {
          mutation.addedNodes.forEach(function(addedNode) {
            if (addedNode.nodeType === 1) {
              if (addedNode.hasAttribute("data-simplebar")) {
                !SimpleBar2.instances.has(addedNode) && document.documentElement.contains(addedNode) && new SimpleBar2(addedNode, getOptions2(addedNode.attributes));
              } else {
                addedNode.querySelectorAll("[data-simplebar]").forEach(function(el2) {
                  if (el2.getAttribute("data-simplebar") !== "init" && !SimpleBar2.instances.has(el2) && document.documentElement.contains(el2))
                    new SimpleBar2(el2, getOptions2(el2.attributes));
                });
              }
            }
          });
          mutation.removedNodes.forEach(function(removedNode) {
            var _a2;
            if (removedNode.nodeType === 1) {
              if (removedNode.getAttribute("data-simplebar") === "init") {
                !document.documentElement.contains(removedNode) && ((_a2 = SimpleBar2.instances.get(removedNode)) === null || _a2 === void 0 ? void 0 : _a2.unMount());
              } else {
                Array.prototype.forEach.call(removedNode.querySelectorAll('[data-simplebar="init"]'), function(el2) {
                  var _a3;
                  !document.documentElement.contains(el2) && ((_a3 = SimpleBar2.instances.get(el2)) === null || _a3 === void 0 ? void 0 : _a3.unMount());
                });
              }
            }
          });
        });
      };
      SimpleBar2.instances = /* @__PURE__ */ new WeakMap();
      return SimpleBar2;
    })(SimpleBarCore)
  );
  if (canUseDOM2) {
    SimpleBar.initHtmlApi();
  }

  // upstream/spicy-lyrics/src/modules/Scheduler.ts
  var SchedulerEnums = {
    timeout: 0,
    interval: 1,
    raf: 2
  };
  var Timeout = (cb, ms) => [
    SchedulerEnums.timeout,
    window.setTimeout(cb, ms),
    { cancelled: false }
  ];
  var Interval = (cb, ms) => [
    SchedulerEnums.interval,
    window.setInterval(cb, ms),
    { cancelled: false }
  ];
  var OnPreRender = (cb) => [
    SchedulerEnums.raf,
    requestAnimationFrame(cb),
    { cancelled: false }
  ];
  var Cancel = (scheduledItems) => {
    const normalizedItems = Array.isArray(scheduledItems[0]) ? scheduledItems : [scheduledItems];
    for (const scheduledItem of normalizedItems) {
      const [type, id, dataObject] = scheduledItem;
      if (dataObject.cancelled) continue;
      dataObject.cancelled = true;
      if (type === SchedulerEnums.timeout) window.clearTimeout(id);
      else if (type === SchedulerEnums.interval) window.clearInterval(id);
      else if (type === SchedulerEnums.raf) cancelAnimationFrame(id);
    }
  };
  var IsScheduled = (value) => Array.isArray(value) && value.length === 3 && typeof value[0] === "number" && typeof value[1] === "number" && typeof value[2] === "object";
  var Scheduler = {
    Timeout,
    Interval,
    OnPreRender,
    Cancel,
    IsScheduled
  };
  var Scheduler_default = Scheduler;

  // upstream/spicy-lyrics/src/modules/Maid.ts
  function uuidv4() {
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
      const r = Math.random() * 16 | 0;
      return (c === "x" ? r : r & 3 | 8).toString(16);
    });
  }
  function cleanItem(item) {
    if (typeof item === "function") {
      item();
    } else if (item instanceof MutationObserver || item instanceof ResizeObserver) {
      item.disconnect();
    } else if (item instanceof Element) {
      item.remove();
    } else if (Scheduler_default.IsScheduled(item)) {
      Scheduler_default.Cancel(item);
    } else if (typeof item === "object" && item !== null && "Destroy" in item && typeof item.Destroy === "function") {
      item.Destroy();
    } else {
      console.warn("[Maid] Unknown item type \u2014 cannot clean:", item);
    }
  }
  var Maid = class {
    _items = /* @__PURE__ */ new Map();
    _destroyed = false;
    Give(item, key) {
      const k = key ?? uuidv4();
      if (this._destroyed) {
        cleanItem(item);
        return item;
      }
      if (this._items.has(k)) {
        cleanItem(this._items.get(k));
      }
      this._items.set(k, item);
      return item;
    }
    GiveItems(...items) {
      for (const item of items) this.Give(item);
      return items;
    }
    Get(key) {
      return this._items.get(key);
    }
    Has(key) {
      return this._items.has(key);
    }
    Clean(key) {
      const item = this._items.get(key);
      if (item === void 0) return;
      this._items.delete(key);
      cleanItem(item);
    }
    CleanUp() {
      for (const item of this._items.values()) cleanItem(item);
      this._items.clear();
    }
    Destroy() {
      this.CleanUp();
      this._destroyed = true;
    }
    IsDestroyed() {
      return this._destroyed;
    }
  };

  // upstream/spicy-lyrics/src/utils/Logger.ts
  var RECENT_ERROR_LIMIT = 5;
  var RECENT_ERROR_LENGTH = 160;
  var recentErrors = [];
  var OWN_SCRIPT = /spicy-lyrics/i;
  function RedactForReport(text) {
    return text.replace(/(https?:\/\/[^\s?#"']+)[?#][^\s"']*/gi, "$1?\u2026").replace(/(\/(?:users?|home)\/)[^/\s?#"']+/gi, "$1\u2026").replace(/([a-z]:[\\/]+users[\\/]+)[^\\/\s"']+/gi, "$1\u2026").replace(/[\w.+-]+@[\w-]+\.[\w.-]+/g, "\u2026").replace(/spotify:user:[^\s"',]+/gi, "spotify:user:\u2026").replace(/\bbearer\s+[^\s"',]+/gi, "Bearer \u2026").replace(
      /(["']?[\w-]*(?:token|secret|auth|key|password|user|email|account|display[-_]?name)[\w-]*["']?\s*[:=]\s*)(?:"[^"]*"|'[^']*'|[^\s"',&}]+)/gi,
      "$1\u2026"
    ).replace(/[A-Za-z0-9_\-.]{40,}/g, "\u2026");
  }
  function ownFrame(stack) {
    for (const line of stack?.split("\n") ?? []) {
      const match = line.match(/at (?:(.+?) \()?([^\s()]+):(\d+):(\d+)\)?$/);
      if (!match || !OWN_SCRIPT.test(match[2])) continue;
      const file = match[2].split("/").pop()?.split("?")[0];
      return `${match[1] ? `${match[1]} ` : ""}${file}:${match[3]}:${match[4]}`;
    }
    return void 0;
  }
  function summarise(arg) {
    if (arg instanceof Error) {
      const where = ownFrame(arg.stack);
      return `${arg.name}: ${arg.message}${where ? ` @ ${where}` : ""}`;
    }
    if (typeof arg === "string") return arg;
    try {
      return JSON.stringify(arg) ?? String(arg);
    } catch {
      return String(arg);
    }
  }
  function rememberError(source, args) {
    const shown = args.filter((arg) => !(typeof arg === "string" && arg.startsWith("color:")));
    let message = RedactForReport(
      shown.map(summarise).join(" ").replace(/%c|\u001b?\[\d{1,3}(;\d{1,3})*m/g, "").replace(/\s+/g, " ").trim()
    );
    if (message.length > RECENT_ERROR_LENGTH) message = `${message.slice(0, RECENT_ERROR_LENGTH - 1)}\u2026`;
    const last = recentErrors[recentErrors.length - 1];
    if (last && last.source === source && last.message === message) {
      last.count++;
      last.time = Date.now();
      return;
    }
    recentErrors.push({ time: Date.now(), source, message, count: 1 });
    if (recentErrors.length > RECENT_ERROR_LIMIT) recentErrors.shift();
  }
  if (typeof window !== "undefined") {
    window.addEventListener("error", (event) => {
      const stack = event.error instanceof Error ? event.error.stack : void 0;
      if (!OWN_SCRIPT.test(`${event.filename ?? ""}
${stack ?? ""}`)) return;
      rememberError("uncaught", [event.error ?? event.message]);
    });
    window.addEventListener("unhandledrejection", (event) => {
      const stack = event.reason instanceof Error ? event.reason.stack : void 0;
      if (!OWN_SCRIPT.test(stack ?? "")) return;
      rememberError("unhandled promise", [event.reason]);
    });
  }
  var Logger = class {
    maid;
    isEnabled = false;
    prefix;
    source;
    constructor(prefix) {
      this.maid = new Maid();
      this.source = prefix ?? ProjectName;
      this.prefix = `[${ProjectName}]${prefix ? ` (${prefix})` : ""}`;
      this.isEnabled = $developerMode.get();
      this.maid.Give(
        $developerMode.subscribe((v) => {
          this.isEnabled = v;
        })
      );
    }
    getPrefixArgs() {
      return [`%c${this.prefix}`, "color: #c9c9c9;"];
    }
    info(...args) {
      if (this.maid.IsDestroyed() || !this.isEnabled) return;
      const [prefix, style] = this.getPrefixArgs();
      console.info(prefix, style, ...args);
    }
    warn(...args) {
      if (this.maid.IsDestroyed()) return;
      const [prefix, style] = this.getPrefixArgs();
      console.warn(prefix, style, ...args);
    }
    error(...args) {
      if (this.maid.IsDestroyed()) return;
      rememberError(this.source, args);
      const [prefix, style] = this.getPrefixArgs();
      console.error(prefix, style, ...args);
    }
    debug(...args) {
      if (this.maid.IsDestroyed() || !this.isEnabled) return;
      const [prefix, style] = this.getPrefixArgs();
      console.debug(prefix, style, ...args);
    }
    destroy() {
      if (this.maid.IsDestroyed()) return;
      this.maid.Destroy();
    }
  };
  var Logger_default = Logger;

  // upstream/spicy-lyrics/src/utils/AnimationFrameLoop.ts
  var frameLogger = new Logger_default("Animation Frame");
  var callbacks = /* @__PURE__ */ new Set();
  var FRAME_SLACK_MS = 1;
  var MIN_FPS_CAP = 15;
  var MAX_FPS_CAP = 240;
  var DEFAULT_FPS_CAP = 60;
  var computeFrameInterval = () => {
    if (!$animationFpsCapEnabled.get()) return 0;
    const saved = Number($animationFpsCap.get());
    const fps = Number.isFinite(saved) ? Math.min(MAX_FPS_CAP, Math.max(MIN_FPS_CAP, saved)) : DEFAULT_FPS_CAP;
    return 1e3 / fps;
  };
  var frameInterval = computeFrameInterval();
  var updateFrameInterval = () => {
    frameInterval = computeFrameInterval();
  };
  $animationFpsCapEnabled.listen(updateFrameInterval);
  $animationFpsCap.listen(updateFrameInterval);
  var lastRender = -Infinity;
  var shouldRender = (timestamp) => {
    if (frameInterval === 0) return true;
    const elapsed = timestamp - lastRender;
    if (elapsed < frameInterval - FRAME_SLACK_MS) return false;
    lastRender = elapsed >= frameInterval && elapsed < frameInterval * 2 ? timestamp - elapsed % frameInterval : timestamp;
    return true;
  };
  var pending = /* @__PURE__ */ new Map();
  var nextPendingId = 1;
  var run = (callback, timestamp) => {
    try {
      callback(timestamp);
    } catch (err) {
      frameLogger.error("Animation frame callback failed", err);
    }
  };
  var frame = (timestamp) => {
    if (!shouldRender(timestamp)) return;
    for (const callback of callbacks) run(callback, timestamp);
    if (pending.size > 0) {
      const due = pending;
      pending = /* @__PURE__ */ new Map();
      for (const callback of due.values()) run(callback, timestamp);
    }
  };
  var popupWindow = () => {
    const w = window.documentPictureInPicture?.window;
    return w && !w.closed && w.document.querySelector(".spicy-pip-wrapper") ? w : null;
  };
  var drivingPopup = null;
  var popupLoop = (timestamp) => {
    const popup = popupWindow();
    if (!popup || popup !== drivingPopup) {
      drivingPopup = null;
      return;
    }
    frame(timestamp + (popup.performance.timeOrigin - performance.timeOrigin));
    popup.requestAnimationFrame(popupLoop);
  };
  var loop = (timestamp) => {
    const popup = popupWindow();
    if (!popup) {
      drivingPopup = null;
      frame(timestamp);
    } else if (drivingPopup !== popup) {
      drivingPopup = popup;
      popup.requestAnimationFrame(popupLoop);
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
  function onAnimationFrame(callback) {
    callbacks.add(callback);
    return () => callbacks.delete(callback);
  }
  function requestCappedFrame(callback) {
    const id = nextPendingId++;
    pending.set(id, callback);
    return id;
  }
  function cancelCappedFrame(id) {
    pending.delete(id);
  }

  // upstream/spicy-lyrics/src/utils/IntervalManager.ts
  var intervalLogger = new Logger_default("Interval Manager");
  var IntervalManager = class {
    maid;
    callback;
    duration;
    // Duration in milliseconds
    unsubscribeFrame;
    intervalId;
    Running;
    Destroyed;
    constructor(duration, callback) {
      if (Number.isNaN(duration)) {
        throw new Error("Duration cannot be NaN.");
      }
      this.maid = new Maid();
      this.callback = callback;
      this.duration = duration === Infinity ? 0 : duration * 1e3;
      this.unsubscribeFrame = null;
      this.intervalId = null;
      this.Running = false;
      this.Destroyed = false;
      this.maid.Give(() => this.Stop());
    }
    // Starts the interval, or the per-frame callback when duration is Infinity
    Start() {
      if (this.Destroyed) {
        intervalLogger.warn("Cannot start; IntervalManager has been destroyed");
        return;
      }
      if (this.Running) {
        intervalLogger.warn("Interval is already running");
        return;
      }
      this.Running = true;
      if (this.duration > 0 && Number.isFinite(this.duration)) {
        this.intervalId = setInterval(() => {
          if (!this.Running || this.Destroyed) return;
          this.callback();
        }, this.duration);
        return;
      }
      this.unsubscribeFrame = onAnimationFrame(() => {
        if (!this.Running || this.Destroyed) return;
        this.callback();
      });
    }
    // Stops the animation frame loop without destroying the manager
    Stop() {
      if (this.intervalId !== null) {
        clearInterval(this.intervalId);
        this.intervalId = null;
      }
      if (this.unsubscribeFrame !== null) {
        this.unsubscribeFrame();
        this.unsubscribeFrame = null;
      }
      this.Running = false;
    }
    // Restarts the animation frame loop
    Restart() {
      if (this.Destroyed) {
        intervalLogger.warn("Cannot restart; IntervalManager has been destroyed");
        return;
      }
      this.Stop();
      this.Start();
    }
    // Fully cleans up the manager and makes it unusable
    Destroy() {
      if (this.Destroyed) {
        intervalLogger.warn("IntervalManager is already destroyed");
        return;
      }
      this.Stop();
      this.maid.CleanUp();
      this.Destroyed = true;
      this.Running = false;
    }
  };

  // upstream/spicy-lyrics/src/utils/Scrolling/Page/IsHovering.ts
  var IsMouseInLyricsPage = false;
  function LyricsPageMouseEnter() {
    IsMouseInLyricsPage = true;
  }
  function LyricsPageMouseLeave() {
    IsMouseInLyricsPage = false;
  }
  function SetIsMouseInLyricsPage(value) {
    IsMouseInLyricsPage = value;
  }

  // upstream/spicy-lyrics/src/utils/Scrolling/Simplebar/ScrollSimplebar.ts
  var ScrollSimplebar = null;
  var ElementEventQuery = ".ContentBox .LyricsContainer";
  function MountScrollSimplebar() {
    if (!PageContainer) {
      console.warn("Cannot mount ScrollSimplebar: PageContainer not found");
      return;
    }
    const LyricsContainer = PageContainer.querySelector(
      ".LyricsContainer .LyricsContent"
    );
    if (!LyricsContainer) {
      console.warn("Cannot mount ScrollSimplebar: LyricsContainer not found");
      return;
    }
    const scrollbarMinSize = LyricsContainer.closest(".spicy-pip-wrapper") ? 36 : 25;
    ScrollSimplebar = new SimpleBar(LyricsContainer, { autoHide: false, scrollbarMinSize });
    PageContainer.querySelector(ElementEventQuery)?.addEventListener("mouseenter", LyricsPageMouseEnter);
    PageContainer.querySelector(ElementEventQuery)?.addEventListener("mouseleave", LyricsPageMouseLeave);
  }
  function ClearScrollSimplebar() {
    ScrollSimplebar?.unMount();
    ScrollSimplebar = null;
    SetIsMouseInLyricsPage(false);
    if (PageContainer) {
      PageContainer.querySelector(ElementEventQuery)?.removeEventListener("mouseenter", LyricsPageMouseEnter);
      PageContainer.querySelector(ElementEventQuery)?.removeEventListener("mouseleave", LyricsPageMouseLeave);
    }
  }
  function RecalculateScrollSimplebar() {
    ScrollSimplebar?.recalculate();
  }
  function IsScrollbarDragging() {
    return ScrollSimplebar?.el?.classList.contains("simplebar-dragging") ?? false;
  }
  new IntervalManager(Infinity, () => {
    if (!PageContainer) return;
    const LyricsContainer = PageContainer.querySelector(
      ".LyricsContainer .LyricsContent"
    );
    if (!LyricsContainer || !ScrollSimplebar) return;
    const hide = !IsMouseInLyricsPage && !IsScrollbarDragging();
    if (LyricsContainer.classList.contains("hide-scrollbar") !== hide) {
      LyricsContainer.classList.toggle("hide-scrollbar", hide);
    }
  }).Start();

  // upstream/spicy-lyrics/src/utils/Lyrics/Animator/Shared.ts
  var IdleLyricsScale = 0.95;
  var IdleEmphasisLyricsScale = 0.95;
  var timeOffset = 0;
  var BlurMultiplier = 1.25;

  // upstream/spicy-lyrics/src/utils/Lyrics/ConvertTime.ts
  function ConvertTime(time) {
    return time * 1e3;
  }

  // upstream/spicy-lyrics/src/utils/Lyrics/isRtl.ts
  function isRtl(text) {
    if (!text || text.length === 0) return false;
    const rtlRegex = /[\u0590-\u05FF\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB1D-\uFB4F\uFB50-\uFDFF\uFE70-\uFEFF]/;
    for (let i = 0; i < text.length; i++) {
      const char = text[i];
      if (/[\d\s,.;:?!()[\]{}"'\\/<>@#$%^&*_=+-]/.test(char)) {
        continue;
      }
      return rtlRegex.test(char);
    }
    return false;
  }
  var isRtl_default = isRtl;

  // upstream/spicy-lyrics/src/utils/uiState.ts
  var UI_STATE_KEY = "SL:uiState";
  function readUiStateBlob() {
    const raw = Spicetify.LocalStorage.get(UI_STATE_KEY);
    if (raw === null || raw === void 0) return {};
    try {
      return JSON.parse(raw);
    } catch {
      return {};
    }
  }
  function saveUiStateBlob(obj) {
    Spicetify.LocalStorage.set(UI_STATE_KEY, JSON.stringify(obj));
  }
  function migrateUiStateKeys(blob) {
    const renames = {
      "IsNowBarOpen": "isNowBarOpen",
      "NowBarSide": "nowBarSide",
      "ForceCompactMode": "forceCompactMode",
      "previous-version": "previousVersion"
    };
    let changed = false;
    for (const [oldKey, newKey] of Object.entries(renames)) {
      if (oldKey in blob) {
        blob[newKey] = blob[oldKey];
        delete blob[oldKey];
        changed = true;
      }
    }
    if (changed) saveUiStateBlob(blob);
    return blob;
  }
  var _uiState = migrateUiStateKeys(readUiStateBlob());
  function persistAtom2(key, defaultValue) {
    const store4 = atom(_uiState[key] !== void 0 ? _uiState[key] : defaultValue);
    store4.listen((v) => {
      _uiState[key] = v;
      saveUiStateBlob(_uiState);
    });
    return store4;
  }
  var $isNowBarOpen = persistAtom2("isNowBarOpen", false);
  var $nowBarSide = persistAtom2("nowBarSide", "left");
  var $forceCompactMode = persistAtom2("forceCompactMode", false);
  var $romanization = persistAtom2("romanization", false);
  var $fromVersion = persistAtom2("fromVersion", "");
  var $lastFetchedUri = persistAtom2("lastFetchedUri", null);
  var $previousVersion = persistAtom2("previousVersion", "");
  var $npvLyricsOpen = persistAtom2("npvLyricsOpen", true);
  var $npvLyricsExpanded = persistAtom2("npvLyricsExpanded", false);
  var $isGlobalNav = atom(true);
  (function watchGlobalNav() {
    function sync(root2) {
      const globalNav = root2.classList.contains("global-nav");
      $isGlobalNav.set(globalNav);
      document.body.classList.toggle("SpicyLyrics_LegacyNav", !globalNav);
    }
    function observe(root2) {
      sync(root2);
      new MutationObserver(() => sync(root2)).observe(root2, { attributes: true, attributeFilter: ["class"] });
    }
    const existing = document.querySelector(".Root");
    if (existing) {
      observe(existing);
      return;
    }
    const mo = new MutationObserver((_, observer2) => {
      const el2 = document.querySelector(".Root");
      if (el2) {
        observer2.disconnect();
        observe(el2);
      }
    });
    mo.observe(document.documentElement, { childList: true, subtree: true });
  })();

  // upstream/spicy-lyrics/src/utils/EventManager.ts
  var eventRegistry = /* @__PURE__ */ new Map();
  var nextId = 1;
  var listen = (eventName, callback) => {
    if (!eventRegistry.has(eventName)) {
      eventRegistry.set(eventName, /* @__PURE__ */ new Map());
    }
    const id = nextId++;
    const listeners2 = eventRegistry.get(eventName);
    if (listeners2) {
      listeners2.set(id, callback);
    }
    return id;
  };
  var unListen = (id) => {
    for (const [eventName, listeners2] of eventRegistry) {
      if (listeners2.has(id)) {
        listeners2.delete(id);
        if (listeners2.size === 0) {
          eventRegistry.delete(eventName);
        }
        return true;
      }
    }
    return false;
  };
  var evoke = (eventName, ...args) => {
    const listeners2 = eventRegistry.get(eventName);
    if (listeners2) {
      for (const callback of listeners2.values()) {
        callback(...args);
      }
    }
  };
  var Event = {
    listen,
    unListen,
    evoke
  };
  var EventManager_default = Event;

  // upstream/spicy-lyrics/src/components/Global/Global.ts
  window._spicy_lyrics = {};
  var SCOPE_ROOT = window._spicy_lyrics;
  var Global = {
    Scope: SCOPE_ROOT,
    Event: EventManager_default,
    NonLocalTimeOffset: 0,
    Saves: {},
    SetScope: (key, value) => {
      const keys = key.split(".");
      let current3 = SCOPE_ROOT;
      for (let i = 0; i < keys.length; i++) {
        const part = keys[i];
        if (i === keys.length - 1) {
          current3[part] = current3[part] ?? value;
        } else {
          if (!current3[part]) {
            current3[part] = {};
          }
          if (typeof current3[part] !== "object" || Array.isArray(current3[part])) {
            throw new TypeError(
              `Cannot set nested property: ${keys.slice(0, i + 1).join(".")} is not an object.`
            );
          }
          current3 = current3[part];
        }
      }
    },
    GetScope: (key, fallback = void 0) => {
      const keys = key.split(".");
      let current3 = SCOPE_ROOT;
      for (const part of keys) {
        if (current3 === void 0 || current3 === null) {
          return fallback;
        }
        current3 = current3[part];
      }
      return current3 === void 0 ? fallback : current3;
    }
  };
  var Global_default = Global;

  // upstream/spicy-lyrics/src/utils/Lyrics/Animator/Lyrics/LyricsAnimator.ts
  var import_cubic_spline = __toESM(require_cubic_spline());

  // node_modules/d3-ease/src/sin.js
  var pi = Math.PI;
  var halfPi = pi / 2;
  function sinOut(t) {
    return Math.sin(t * halfPi);
  }

  // node_modules/@tanstack/virtual-core/dist/esm/lazy-measurements.js
  function getMeasurementKey(item) {
    return typeof item === "object" ? item.key : item;
  }
  function createLazyMeasurementsView(cache, flat) {
    const count = cache.length;
    return new Proxy(cache, {
      get(target, prop, receiver) {
        if (typeof prop === "string") {
          const c = prop.charCodeAt(0);
          if (c >= 48 && c <= 57) {
            const i = +prop;
            if (Number.isInteger(i) && i >= 0 && i < count) {
              let v = target[i];
              if (typeof v !== "object") {
                const s = flat[i * 2];
                v = target[i] = {
                  index: i,
                  key: v,
                  start: s,
                  size: flat[i * 2 + 1],
                  end: s + flat[i * 2 + 1],
                  lane: 0
                };
              }
              return v;
            }
          }
          if (prop === "length") return count;
        }
        return Reflect.get(target, prop, receiver);
      }
    });
  }

  // node_modules/@tanstack/virtual-core/dist/esm/utils.js
  function memo(getDeps, fn, opts) {
    let deps = opts.initialDeps ?? [];
    let result;
    let isInitial = true;
    function memoizedFunction() {
      var _a2;
      const debugEnabled = !!opts.key && !!((_a2 = opts.debug) == null ? void 0 : _a2.call(opts));
      let depTime = 0;
      if (debugEnabled) depTime = Date.now();
      const newDeps = getDeps();
      const depsChanged = newDeps.length !== deps.length || newDeps.some((dep, index) => deps[index] !== dep);
      if (!depsChanged) {
        return result;
      }
      deps = newDeps;
      let resultTime = 0;
      if (debugEnabled) resultTime = Date.now();
      result = fn(...newDeps);
      if (debugEnabled) {
        const depEndTime = Math.round((Date.now() - depTime) * 100) / 100;
        const resultEndTime = Math.round((Date.now() - resultTime) * 100) / 100;
        const resultFpsPercentage = resultEndTime / 16;
        const pad = (str, num) => {
          str = String(str);
          while (str.length < num) {
            str = " " + str;
          }
          return str;
        };
        console.info(
          `%c\u23F1 ${pad(resultEndTime, 5)} /${pad(depEndTime, 5)} ms`,
          `
            font-size: .6rem;
            font-weight: bold;
            color: hsl(${Math.max(
            0,
            Math.min(120 - 120 * resultFpsPercentage, 120)
          )}deg 100% 31%);`,
          opts == null ? void 0 : opts.key
        );
      }
      if ((opts == null ? void 0 : opts.onChange) && !(isInitial && opts.skipInitialOnChange)) {
        opts.onChange(result);
      }
      isInitial = false;
      return result;
    }
    memoizedFunction.updateDeps = (newDeps) => {
      deps = newDeps;
    };
    return memoizedFunction;
  }
  function notUndefined(value, msg) {
    if (value === void 0) {
      throw new Error(`Unexpected undefined${msg ? `: ${msg}` : ""}`);
    } else {
      return value;
    }
  }
  var approxEqual = (a, b) => Math.abs(a - b) < 1.01;
  var debounce2 = (targetWindow, fn, ms) => {
    let timeoutId;
    return Object.assign(
      function(...args) {
        targetWindow.clearTimeout(timeoutId);
        timeoutId = targetWindow.setTimeout(() => fn.apply(this, args), ms);
      },
      {
        // The handle is closure-local, so a caller that has already
        // unsubscribed has no way to stop a queued call. Teardown paths use
        // this to drop the pending invocation instead of letting it land.
        cancel: () => {
          targetWindow.clearTimeout(timeoutId);
        }
      }
    );
  };

  // node_modules/@tanstack/virtual-core/dist/esm/index.js
  var _isIOSResult;
  var isIOSWebKit = () => {
    if (_isIOSResult !== void 0) return _isIOSResult;
    if (typeof navigator === "undefined") return _isIOSResult = false;
    if (/iP(hone|od|ad)/.test(navigator.userAgent)) return _isIOSResult = true;
    const mtp = navigator.maxTouchPoints;
    return _isIOSResult = navigator.platform === "MacIntel" && mtp !== void 0 && mtp > 0;
  };
  var getRect = (element) => {
    const { offsetWidth, offsetHeight } = element;
    return { width: offsetWidth, height: offsetHeight };
  };
  var defaultKeyExtractor = (index) => index;
  var defaultRangeExtractor = (range) => {
    const start2 = Math.max(range.startIndex - range.overscan, 0);
    const end = Math.min(range.endIndex + range.overscan, range.count - 1);
    const len = end - start2 + 1;
    const arr = new Array(len);
    for (let i = 0; i < len; i++) {
      arr[i] = start2 + i;
    }
    return arr;
  };
  var observeElementRect = (instance, cb) => {
    const element = instance.scrollElement;
    if (!element) {
      return;
    }
    const targetWindow = instance.targetWindow;
    if (!targetWindow) {
      return;
    }
    const handler = (rect) => {
      const { width, height } = rect;
      cb({ width: Math.round(width), height: Math.round(height) });
    };
    handler(getRect(element));
    if (!targetWindow.ResizeObserver) {
      return () => {
      };
    }
    const observer2 = new targetWindow.ResizeObserver((entries) => {
      const run2 = () => {
        const entry = entries[0];
        if (entry == null ? void 0 : entry.borderBoxSize) {
          const box = entry.borderBoxSize[0];
          if (box) {
            handler({ width: box.inlineSize, height: box.blockSize });
            return;
          }
        }
        handler(getRect(element));
      };
      instance.options.useAnimationFrameWithResizeObserver ? requestAnimationFrame(run2) : run2();
    });
    observer2.observe(element, { box: "border-box" });
    return () => {
      observer2.unobserve(element);
    };
  };
  var addEventListenerOptions = {
    passive: true
  };
  var supportsScrollend = typeof window == "undefined" ? true : "onscrollend" in window;
  var observeOffset = (instance, cb, readOffset) => {
    const element = instance.scrollElement;
    if (!element) {
      return;
    }
    const targetWindow = instance.targetWindow;
    if (!targetWindow) {
      return;
    }
    const registerScrollendEvent = instance.options.useScrollendEvent && supportsScrollend;
    let offset2 = 0;
    const fallback = registerScrollendEvent ? null : debounce2(
      targetWindow,
      () => cb(readOffset(element), false),
      instance.options.isScrollingResetDelay
    );
    const createHandler = (isScrolling) => () => {
      offset2 = readOffset(element);
      fallback == null ? void 0 : fallback();
      cb(offset2, isScrolling);
    };
    const handler = createHandler(true);
    const endHandler = createHandler(false);
    element.addEventListener("scroll", handler, addEventListenerOptions);
    if (registerScrollendEvent) {
      element.addEventListener("scrollend", endHandler, addEventListenerOptions);
    }
    return () => {
      element.removeEventListener("scroll", handler);
      if (registerScrollendEvent) {
        element.removeEventListener("scrollend", endHandler);
      }
      fallback == null ? void 0 : fallback.cancel();
    };
  };
  var observeElementOffset = (instance, cb) => observeOffset(instance, cb, (el2) => {
    const { horizontal, isRtl: isRtl2 } = instance.options;
    return horizontal ? el2.scrollLeft * (isRtl2 && -1 || 1) : el2.scrollTop;
  });
  var measureElement = (element, entry, instance) => {
    if (instance.options.useCachedMeasurements) {
      const index = instance.indexFromElement(element);
      const key = instance.options.getItemKey(index);
      return instance.itemSizeCache.get(key) ?? instance.options.estimateSize(index);
    }
    if (entry == null ? void 0 : entry.borderBoxSize) {
      const box = entry.borderBoxSize[0];
      if (box) {
        const size = Math.round(
          box[instance.options.horizontal ? "inlineSize" : "blockSize"]
        );
        return size;
      }
    }
    if (!entry) {
      const index = instance.indexFromElement(element);
      const key = instance.options.getItemKey(index);
      const cachedSize = instance.itemSizeCache.get(key);
      if (cachedSize !== void 0) {
        return cachedSize;
      }
    }
    return element[instance.options.horizontal ? "offsetWidth" : "offsetHeight"];
  };
  var scrollWithAdjustments = (offset2, {
    adjustments = 0,
    behavior
  }, instance) => {
    var _a2, _b;
    (_b = (_a2 = instance.scrollElement) == null ? void 0 : _a2.scrollTo) == null ? void 0 : _b.call(_a2, {
      [instance.options.horizontal ? "left" : "top"]: offset2 + adjustments,
      behavior
    });
  };
  var elementScroll = scrollWithAdjustments;
  function isAppendWithTrim(prevCount, nextCount, getPreviousKey, getNextKey) {
    if (nextCount === 0) return false;
    const firstKey = getNextKey(0);
    const removedKeys = /* @__PURE__ */ new Set();
    let removedCount = 0;
    while (removedCount < prevCount) {
      const key = getPreviousKey(removedCount);
      if (key === firstKey) break;
      removedKeys.add(key);
      removedCount++;
    }
    const retainedCount = prevCount - removedCount;
    if (retainedCount === 0 || retainedCount >= nextCount) return false;
    for (let i = 0; i < retainedCount; i++) {
      if (getNextKey(i) !== getPreviousKey(removedCount + i)) return false;
    }
    for (let i = retainedCount; i < nextCount; i++) {
      if (removedKeys.has(getNextKey(i))) return false;
    }
    return true;
  }
  var Virtualizer = class {
    constructor(opts) {
      this.unsubs = [];
      this.scrollElement = null;
      this.targetWindow = null;
      this.isScrolling = false;
      this.scrollState = null;
      this.measurementsCache = [];
      this._singleLaneMeasurements = null;
      this.itemSizeCache = /* @__PURE__ */ new Map();
      this.itemSizeCacheVersion = 0;
      this.laneAssignments = /* @__PURE__ */ new Map();
      this.pendingMin = null;
      this.prevLanes = void 0;
      this.lanesChangedFlag = false;
      this.lanesSettling = false;
      this.pendingScrollAnchor = null;
      this.scrollRect = null;
      this.scrollOffset = null;
      this.scrollDirection = null;
      this.scrollAdjustments = 0;
      this._iosDeferredAdjustment = 0;
      this._iosTouching = false;
      this._iosJustTouchEnded = false;
      this._iosTouchEndTimerId = null;
      this._intendedScrollOffset = null;
      this._clampedAdjustment = null;
      this.elementsCache = /* @__PURE__ */ new Map();
      this.now = () => {
        var _a2, _b, _c;
        return ((_c = (_b = (_a2 = this.targetWindow) == null ? void 0 : _a2.performance) == null ? void 0 : _b.now) == null ? void 0 : _c.call(_b)) ?? Date.now();
      };
      this.observer = /* @__PURE__ */ (() => {
        let _ro = null;
        const get = () => {
          if (_ro) {
            return _ro;
          }
          if (!this.targetWindow || !this.targetWindow.ResizeObserver) {
            return null;
          }
          return _ro = new this.targetWindow.ResizeObserver((entries) => {
            entries.forEach((entry) => {
              const run2 = () => {
                const node = entry.target;
                const index = this.indexFromElement(node);
                if (!node.isConnected) {
                  this.observer.unobserve(node);
                  for (const [cacheKey, cachedNode] of this.elementsCache) {
                    if (cachedNode === node) {
                      this.elementsCache.delete(cacheKey);
                      break;
                    }
                  }
                  return;
                }
                if (!this.isIndexInRange(index)) return;
                if (this.shouldMeasureDuringScroll(index)) {
                  this.resizeItem(
                    index,
                    this.options.measureElement(node, entry, this)
                  );
                }
              };
              this.options.useAnimationFrameWithResizeObserver ? requestAnimationFrame(run2) : run2();
            });
          });
        };
        return {
          disconnect: () => {
            var _a2;
            (_a2 = get()) == null ? void 0 : _a2.disconnect();
            _ro = null;
          },
          observe: (target) => {
            var _a2;
            return (_a2 = get()) == null ? void 0 : _a2.observe(target, { box: "border-box" });
          },
          unobserve: (target) => {
            var _a2;
            return (_a2 = get()) == null ? void 0 : _a2.unobserve(target);
          }
        };
      })();
      this.range = null;
      this.setOptions = (opts2) => {
        var _a2;
        const merged = {
          debug: false,
          initialOffset: 0,
          overscan: 1,
          paddingStart: 0,
          paddingEnd: 0,
          scrollPaddingStart: 0,
          scrollPaddingEnd: 0,
          horizontal: false,
          getItemKey: defaultKeyExtractor,
          rangeExtractor: defaultRangeExtractor,
          onChange: () => {
          },
          measureElement,
          initialRect: { width: 0, height: 0 },
          scrollMargin: 0,
          gap: 0,
          indexAttribute: "data-index",
          initialMeasurementsCache: [],
          lanes: 1,
          anchorTo: "start",
          followOnAppend: false,
          scrollEndThreshold: 1,
          isScrollingResetDelay: 150,
          enabled: true,
          isRtl: false,
          useScrollendEvent: false,
          useAnimationFrameWithResizeObserver: false,
          laneAssignmentMode: "estimate",
          useCachedMeasurements: false
        };
        for (const key in opts2) {
          const v = opts2[key];
          if (v !== void 0) merged[key] = v;
        }
        const prevOptions = this.options;
        let anchor2 = null;
        let followOnAppend = null;
        let edgeKeysChanged = false;
        if (prevOptions !== void 0 && prevOptions.enabled && merged.enabled && merged.anchorTo === "end" && this.scrollElement !== null) {
          const prevCount = prevOptions.count;
          const nextCount = merged.count;
          const measurements = this.getMeasurements();
          const previousItems = ((_a2 = this._singleLaneMeasurements) == null ? void 0 : _a2.items) ?? measurements;
          const getPreviousKey = (index) => getMeasurementKey(previousItems[index]);
          const prevFirstKey = prevCount > 0 ? getPreviousKey(0) : null;
          const prevLastKey = prevCount > 0 ? getPreviousKey(prevCount - 1) : null;
          const didCountChange = nextCount !== prevCount;
          const didEdgeKeysChange = didCountChange || prevCount > 0 && nextCount > 0 && (merged.getItemKey(0) !== prevFirstKey || merged.getItemKey(nextCount - 1) !== prevLastKey);
          if (didEdgeKeysChange) {
            edgeKeysChanged = true;
            const item = prevCount > 0 ? this.getVirtualItemForOffset(this.getScrollOffset()) ?? measurements[0] : null;
            if (item) {
              anchor2 = [item.key, this.getScrollOffset() - item.start];
            }
            const behavior = merged.followOnAppend === true ? "auto" : merged.followOnAppend || null;
            if (behavior && nextCount > 0 && this.isAtEnd(prevOptions.scrollEndThreshold) && (prevCount === 0 || merged.getItemKey(nextCount - 1) !== prevLastKey)) {
              if (nextCount > prevCount || isAppendWithTrim(
                prevCount,
                nextCount,
                getPreviousKey,
                merged.getItemKey
              )) {
                followOnAppend = behavior;
              }
            }
          }
        }
        this.options = merged;
        if (edgeKeysChanged) {
          this.pendingMin = 0;
          this.itemSizeCacheVersion++;
        }
        let anchorResolved = false;
        let anchorDelta = 0;
        if (anchor2 && this.scrollOffset !== null) {
          const [anchorKey, anchorOffset] = anchor2;
          const newMeasurements = this.getMeasurements();
          const { count, getItemKey } = this.options;
          let idx = 0;
          while (idx < count && getItemKey(idx) !== anchorKey) {
            idx++;
          }
          if (idx < count) {
            const anchorItem = newMeasurements[idx];
            if (anchorItem) {
              const newOffset = Math.max(0, anchorItem.start + anchorOffset);
              if (!followOnAppend && newOffset !== this.scrollOffset) {
                anchorDelta = newOffset - this.scrollOffset;
                this.scrollOffset = newOffset;
                anchorResolved = true;
              }
            }
          }
        }
        if (anchorResolved || followOnAppend) {
          this.pendingScrollAnchor = [
            anchorResolved ? anchor2[0] : null,
            anchorResolved ? anchor2[1] : 0,
            followOnAppend,
            anchorDelta
          ];
        }
      };
      this.notify = (sync) => {
        var _a2, _b;
        (_b = (_a2 = this.options).onChange) == null ? void 0 : _b.call(_a2, this, sync);
      };
      this.maybeNotify = memo(
        () => {
          this.calculateRange();
          return [
            this.isScrolling,
            this.range ? this.range.startIndex : null,
            this.range ? this.range.endIndex : null
          ];
        },
        (isScrolling) => {
          this.notify(isScrolling);
        },
        {
          key: "maybeNotify",
          debug: () => this.options.debug,
          initialDeps: [
            this.isScrolling,
            this.range ? this.range.startIndex : null,
            this.range ? this.range.endIndex : null
          ]
        }
      );
      this.cleanup = () => {
        this.unsubs.filter(Boolean).forEach((d) => d());
        this.unsubs = [];
        this.observer.disconnect();
        if (this.rafId != null && this.targetWindow) {
          this.targetWindow.cancelAnimationFrame(this.rafId);
          this.rafId = null;
        }
        this.scrollState = null;
        this.isScrolling = false;
        this.scrollDirection = null;
        this._iosDeferredAdjustment = 0;
        this._iosTouching = false;
        this._iosJustTouchEnded = false;
        this._clampedAdjustment = null;
        this.scrollElement = null;
        this.targetWindow = null;
      };
      this._didMount = () => {
        return () => {
          this.cleanup();
        };
      };
      this._willUpdate = () => {
        var _a2, _b;
        const scrollElement = this.options.enabled ? this.options.getScrollElement() : null;
        if (this.scrollElement !== scrollElement) {
          this.cleanup();
          if (!scrollElement) {
            this.maybeNotify();
            return;
          }
          this.scrollElement = scrollElement;
          if (this.scrollElement && "ownerDocument" in this.scrollElement) {
            this.targetWindow = this.scrollElement.ownerDocument.defaultView;
          } else {
            this.targetWindow = ((_a2 = this.scrollElement) == null ? void 0 : _a2.window) ?? null;
          }
          this.elementsCache.forEach((cached) => {
            this.observer.observe(cached);
          });
          this.unsubs.push(
            this.options.observeElementRect(this, (rect) => {
              this.scrollRect = rect;
              this.maybeNotify();
            })
          );
          this.unsubs.push(
            this.options.observeElementOffset(this, (offset2, isScrolling) => {
              if (isScrolling && this._intendedScrollOffset === null && offset2 === this.scrollOffset) {
                return;
              }
              if (this._intendedScrollOffset !== null && Math.abs(offset2 - this._intendedScrollOffset) < 1.5) {
                offset2 = this._intendedScrollOffset;
              }
              this._intendedScrollOffset = null;
              if (this._clampedAdjustment !== null && Math.abs(offset2 - this._clampedAdjustment.maxAtWrite) >= 1.5) {
                this._clampedAdjustment = null;
              }
              this.scrollAdjustments = 0;
              const prevOffset = this.getScrollOffset();
              this.scrollDirection = isScrolling ? prevOffset === offset2 ? this.scrollDirection : prevOffset < offset2 ? "forward" : "backward" : null;
              this.scrollOffset = offset2;
              this.isScrolling = isScrolling;
              this._flushIosDeferredIfReady();
              if (this.scrollState) {
                this.scheduleScrollReconcile();
              }
              this.maybeNotify();
            })
          );
          if ("addEventListener" in this.scrollElement) {
            const scrollEl = this.scrollElement;
            const onTouchStart = () => {
              this._iosTouching = true;
              this._iosJustTouchEnded = false;
              if (this._iosTouchEndTimerId !== null && this.targetWindow != null) {
                this.targetWindow.clearTimeout(this._iosTouchEndTimerId);
                this._iosTouchEndTimerId = null;
              }
            };
            const onTouchEnd = () => {
              this._iosTouching = false;
              if (!isIOSWebKit() || this.targetWindow == null) {
                return;
              }
              this._iosJustTouchEnded = true;
              this._iosTouchEndTimerId = this.targetWindow.setTimeout(() => {
                this._iosJustTouchEnded = false;
                this._iosTouchEndTimerId = null;
                this._flushIosDeferredIfReady();
              }, 150);
            };
            scrollEl.addEventListener(
              "touchstart",
              onTouchStart,
              addEventListenerOptions
            );
            scrollEl.addEventListener(
              "touchend",
              onTouchEnd,
              addEventListenerOptions
            );
            this.unsubs.push(() => {
              scrollEl.removeEventListener("touchstart", onTouchStart);
              scrollEl.removeEventListener("touchend", onTouchEnd);
              if (this._iosTouchEndTimerId !== null && this.targetWindow != null) {
                this.targetWindow.clearTimeout(this._iosTouchEndTimerId);
                this._iosTouchEndTimerId = null;
              }
            });
          }
          this._scrollToOffset(this.getScrollOffset(), {
            adjustments: void 0,
            behavior: void 0
          });
        }
        const anchor2 = this.pendingScrollAnchor;
        this.pendingScrollAnchor = null;
        if (anchor2 && this.scrollElement && this.options.enabled) {
          const [key, _offset, followOnAppend, anchorDelta] = anchor2;
          if (key !== null && !followOnAppend) {
            if (isIOSWebKit() && (this.isScrolling || this._iosTouching || this._iosJustTouchEnded)) {
              if (anchorDelta !== 0) {
                this._iosDeferredAdjustment += anchorDelta;
              }
            } else if (((_b = this.scrollState) == null ? void 0 : _b.behavior) === "smooth" && !approxEqual(
              this.getScrollOffset() - anchorDelta,
              this.scrollState.lastTargetOffset
            )) ;
            else {
              this._scrollToOffset(this.getScrollOffset(), {
                adjustments: void 0,
                behavior: void 0
              });
            }
          }
          if (followOnAppend) {
            this.scrollToEnd({ behavior: followOnAppend });
          }
        }
        this._retryClampedAdjustment();
      };
      this._retryClampedAdjustment = () => {
        if (this._clampedAdjustment === null || !this.scrollElement || !this.options.enabled) {
          return;
        }
        const { target, maxAtWrite } = this._clampedAdjustment;
        const max = this.getMaxScrollOffset();
        if (max > maxAtWrite + 0.5) {
          this._clampedAdjustment = target > max + 0.5 ? { target, maxAtWrite: max } : null;
          this._scrollToOffset(target, {
            adjustments: void 0,
            behavior: void 0
          });
        }
      };
      this._flushIosDeferredIfReady = () => {
        if (this._iosDeferredAdjustment === 0) return;
        if (this.isScrolling) return;
        if (this._iosTouching) return;
        if (this._iosJustTouchEnded) return;
        const cur = this.getScrollOffset();
        const max = this.getMaxScrollOffset();
        if (cur < 0 || cur > max) return;
        if (this._iosDeferredAdjustment < 0 && cur >= max - 1) {
          this._iosDeferredAdjustment = 0;
          return;
        }
        const delta = this._iosDeferredAdjustment;
        this._iosDeferredAdjustment = 0;
        this._scrollToOffset(cur, {
          adjustments: this.scrollAdjustments += delta,
          behavior: void 0
        });
      };
      this.rafId = null;
      this.getSize = () => {
        if (!this.options.enabled) {
          this.scrollRect = null;
          return 0;
        }
        this.scrollRect = this.scrollRect ?? this.options.initialRect;
        return this.scrollRect[this.options.horizontal ? "width" : "height"];
      };
      this.getScrollOffset = () => {
        if (!this.options.enabled) {
          this.scrollOffset = null;
          return 0;
        }
        this.scrollOffset = this.scrollOffset ?? (typeof this.options.initialOffset === "function" ? this.options.initialOffset() : this.options.initialOffset);
        return this.scrollOffset;
      };
      this.getMeasurementOptions = memo(
        () => [
          this.options.count,
          this.options.paddingStart,
          this.options.scrollMargin,
          this.options.getItemKey,
          this.options.enabled,
          this.options.lanes,
          this.options.laneAssignmentMode,
          this.options.gap
        ],
        (count, paddingStart, scrollMargin, getItemKey, enabled, lanes, laneAssignmentMode, gap) => {
          const lanesChanged = this.prevLanes !== void 0 && this.prevLanes !== lanes;
          if (lanesChanged) {
            this.lanesChangedFlag = true;
          }
          this.prevLanes = lanes;
          this.pendingMin = null;
          return {
            count,
            paddingStart,
            scrollMargin,
            getItemKey,
            enabled,
            lanes,
            laneAssignmentMode,
            gap
          };
        },
        {
          key: false
        }
      );
      this.isIndexInRange = (index) => index >= 0 && index < this.options.count;
      this.getMeasurements = memo(
        () => [this.getMeasurementOptions(), this.itemSizeCacheVersion],
        ({
          count,
          paddingStart,
          scrollMargin,
          getItemKey,
          enabled,
          lanes,
          laneAssignmentMode,
          gap
        }, _itemSizeCacheVersion) => {
          var _a2;
          const itemSizeCache = this.itemSizeCache;
          if (!enabled) {
            this.measurementsCache = [];
            this._singleLaneMeasurements = null;
            this.itemSizeCache.clear();
            this.laneAssignments.clear();
            return [];
          }
          if (this.laneAssignments.size > count) {
            for (const index of this.laneAssignments.keys()) {
              if (index >= count) {
                this.laneAssignments.delete(index);
              }
            }
          }
          if (this.lanesChangedFlag) {
            this.lanesChangedFlag = false;
            this.lanesSettling = true;
            this.measurementsCache = [];
            this._singleLaneMeasurements = null;
            this.itemSizeCache.clear();
            this.laneAssignments.clear();
            this.pendingMin = null;
          }
          if (this.measurementsCache.length === 0 && !this.lanesSettling) {
            this.measurementsCache = this.options.initialMeasurementsCache;
            this.measurementsCache.forEach((item) => {
              this.itemSizeCache.set(item.key, item.size);
            });
          }
          const min = this.lanesSettling ? 0 : this.pendingMin ?? 0;
          this.pendingMin = null;
          if (this.lanesSettling && this.measurementsCache.length === count) {
            this.lanesSettling = false;
          }
          if (lanes === 1) {
            const need = count * 2;
            let flat = (_a2 = this._singleLaneMeasurements) == null ? void 0 : _a2.flat;
            if (!flat || flat.length < need) {
              const next = new Float64Array(need);
              if (flat && min > 0) next.set(flat.subarray(0, min * 2));
              flat = next;
            }
            const items = min === 0 ? new Array(count) : this._singleLaneMeasurements.items.slice();
            let runningStart;
            if (min === 0) {
              runningStart = paddingStart + scrollMargin;
            } else {
              const prevIdx = min - 1;
              runningStart = flat[prevIdx * 2] + flat[prevIdx * 2 + 1] + gap;
            }
            for (let i = min; i < count; i++) {
              const key = getItemKey(i);
              items[i] = key;
              const measuredSize = itemSizeCache.get(key);
              const size = typeof measuredSize === "number" ? measuredSize : this.options.estimateSize(i);
              flat[i * 2] = runningStart;
              flat[i * 2 + 1] = size;
              runningStart += size + gap;
            }
            this._singleLaneMeasurements = { flat, items };
            const view = createLazyMeasurementsView(items, flat);
            this.measurementsCache = view;
            return view;
          }
          const measurements = this.measurementsCache.slice(0, min);
          const laneLastIndex = new Array(lanes).fill(
            void 0
          );
          const laneEnds = new Float64Array(lanes);
          let filledLanes = 0;
          for (let m = 0; m < min; m++) {
            const item = measurements[m];
            if (item) {
              if (laneLastIndex[item.lane] === void 0) filledLanes++;
              laneLastIndex[item.lane] = m;
              laneEnds[item.lane] = item.end;
            }
          }
          for (let i = min; i < count; i++) {
            const key = getItemKey(i);
            const cachedLane = this.laneAssignments.get(i);
            let lane;
            let start2;
            const shouldCacheLane = laneAssignmentMode === "estimate" || itemSizeCache.has(key);
            if (cachedLane !== void 0 && this.options.lanes > 1) {
              lane = cachedLane;
              const prevIndex = laneLastIndex[lane];
              const prevInLane = prevIndex !== void 0 ? measurements[prevIndex] : void 0;
              start2 = prevInLane ? prevInLane.end + gap : paddingStart + scrollMargin;
            } else if (filledLanes === lanes) {
              let bestLane = 0;
              let bestEnd = laneEnds[0];
              let bestIdx = laneLastIndex[0];
              for (let l = 1; l < lanes; l++) {
                const e = laneEnds[l];
                if (e < bestEnd || e === bestEnd && laneLastIndex[l] < bestIdx) {
                  bestLane = l;
                  bestEnd = e;
                  bestIdx = laneLastIndex[l];
                }
              }
              lane = bestLane;
              start2 = bestEnd + gap;
              if (shouldCacheLane) {
                this.laneAssignments.set(i, lane);
              }
            } else {
              lane = i % this.options.lanes;
              start2 = paddingStart + scrollMargin;
              if (shouldCacheLane) {
                this.laneAssignments.set(i, lane);
              }
            }
            const measuredSize = itemSizeCache.get(key);
            const size = typeof measuredSize === "number" ? measuredSize : this.options.estimateSize(i);
            const end = start2 + size;
            measurements[i] = {
              index: i,
              start: start2,
              size,
              end,
              key,
              lane
            };
            if (laneLastIndex[lane] === void 0) filledLanes++;
            laneLastIndex[lane] = i;
            laneEnds[lane] = end;
          }
          this.measurementsCache = measurements;
          return measurements;
        },
        {
          key: "getMeasurements",
          debug: () => this.options.debug
        }
      );
      this.calculateRange = memo(
        () => [
          this.getMeasurements(),
          this.getSize(),
          this.getScrollOffset(),
          this.options.lanes
        ],
        (measurements, outerSize, scrollOffset, lanes) => {
          if (measurements.length === 0 || outerSize === 0) {
            this.range = null;
            return null;
          }
          this.range = calculateRangeImpl(
            measurements,
            outerSize,
            scrollOffset,
            lanes,
            // Pass the typed array so binary search + forward-walk can read
            // start/end directly from Float64Array, skipping the Proxy traps.
            lanes === 1 && this._singleLaneMeasurements !== null ? this._singleLaneMeasurements.flat : null
          );
          return this.range;
        },
        {
          key: "calculateRange",
          debug: () => this.options.debug
        }
      );
      this.getVirtualIndexes = memo(
        () => {
          let startIndex = null;
          let endIndex = null;
          const range = this.calculateRange();
          if (range) {
            startIndex = range.startIndex;
            endIndex = range.endIndex;
          }
          this.maybeNotify.updateDeps([this.isScrolling, startIndex, endIndex]);
          return [
            this.options.rangeExtractor,
            this.options.overscan,
            this.options.count,
            startIndex,
            endIndex
          ];
        },
        (rangeExtractor, overscan, count, startIndex, endIndex) => {
          return startIndex === null || endIndex === null ? [] : rangeExtractor({
            startIndex,
            endIndex,
            overscan,
            count
          });
        },
        {
          key: "getVirtualIndexes",
          debug: () => this.options.debug
        }
      );
      this.indexFromElement = (node) => {
        const attributeName = this.options.indexAttribute;
        const indexStr = node.getAttribute(attributeName);
        if (!indexStr) {
          console.warn(
            `Missing attribute name '${attributeName}={index}' on measured element.`
          );
          return -1;
        }
        return parseInt(indexStr, 10);
      };
      this.shouldMeasureDuringScroll = (index) => {
        var _a2;
        if (!this.scrollState || this.scrollState.behavior !== "smooth") {
          return true;
        }
        const scrollIndex = this.scrollState.index ?? ((_a2 = this.getVirtualItemForOffset(this.scrollState.lastTargetOffset)) == null ? void 0 : _a2.index);
        if (scrollIndex !== void 0 && this.range) {
          const bufferSize = Math.max(
            this.options.overscan,
            Math.ceil((this.range.endIndex - this.range.startIndex) / 2)
          );
          const minIndex = Math.max(0, scrollIndex - bufferSize);
          const maxIndex = Math.min(
            this.options.count - 1,
            scrollIndex + bufferSize
          );
          return index >= minIndex && index <= maxIndex;
        }
        return true;
      };
      this.measureElement = (node) => {
        if (!node) {
          this.elementsCache.forEach((cached, key2) => {
            if (!cached.isConnected) {
              this.observer.unobserve(cached);
              this.elementsCache.delete(key2);
            }
          });
          return;
        }
        const index = this.indexFromElement(node);
        if (!this.isIndexInRange(index)) return;
        const key = this.options.getItemKey(index);
        const prevNode = this.elementsCache.get(key);
        if (prevNode !== node) {
          if (prevNode) {
            this.observer.unobserve(prevNode);
          }
          this.observer.observe(node);
          this.elementsCache.set(key, node);
        }
        if ((!this.isScrolling || this.scrollState) && this.shouldMeasureDuringScroll(index)) {
          this.resizeItem(index, this.options.measureElement(node, void 0, this));
        }
      };
      this.resizeItem = (index, size) => {
        var _a2, _b, _c;
        if (!this.isIndexInRange(index)) return;
        let cachedSize;
        let itemStart;
        let key;
        const flat = (_a2 = this._singleLaneMeasurements) == null ? void 0 : _a2.flat;
        if (this.options.lanes === 1 && flat != null) {
          key = this.options.getItemKey(index);
          itemStart = flat[index * 2];
          cachedSize = flat[index * 2 + 1];
        } else {
          const item = this.measurementsCache[index];
          if (!item) return;
          key = item.key;
          itemStart = item.start;
          cachedSize = item.size;
        }
        const itemSize = this.itemSizeCache.get(key) ?? cachedSize;
        const delta = size - itemSize;
        if (delta !== 0) {
          const wasAtEnd = this.options.anchorTo === "end" && ((_b = this.scrollState) == null ? void 0 : _b.behavior) !== "smooth" && this.getVirtualDistanceFromEnd() <= this.options.scrollEndThreshold;
          const prevTotalSize = wasAtEnd ? this.getTotalSize() : 0;
          const scrollOffsetWithAdj = this.getScrollOffset() + this.scrollAdjustments;
          const isFirstMeasure = !this.itemSizeCache.has(key);
          const defaultShouldAdjust = isFirstMeasure ? (
            // First measurement: compensate any item whose top sits above the
            // fold — the estimate→actual delta must be corrected regardless of
            // scroll direction, since the whole estimated block was above it.
            itemStart < scrollOffsetWithAdj
          ) : (
            // Re-measurement: only compensate an item that is ENTIRELY above the
            // fold. An item that merely *spans* the fold (top above, bottom
            // below — e.g. a streaming chat message growing at its bottom)
            // changes size *below* the anchor point, so shifting scrollTop by the
            // delta would drag the viewport downward on every growth (#1218).
            // Also skip during backward scroll to avoid the "items jump while
            // scrolling up" cascade.
            itemStart + itemSize <= scrollOffsetWithAdj && this.scrollDirection !== "backward"
          );
          const shouldAdjustScroll = ((_c = this.scrollState) == null ? void 0 : _c.behavior) !== "smooth" && (this.shouldAdjustScrollPositionOnItemSizeChange !== void 0 ? this.shouldAdjustScrollPositionOnItemSizeChange(
            // The callback expects a VirtualItem; build one lazily only
            // when the consumer actually supplied a custom predicate.
            this.measurementsCache[index] ?? {
              index,
              key,
              start: itemStart,
              size: cachedSize,
              end: itemStart + cachedSize,
              lane: 0
            },
            delta,
            this
          ) : defaultShouldAdjust);
          if (this.pendingMin === null || index < this.pendingMin) {
            this.pendingMin = index;
          }
          this.itemSizeCache.set(key, size);
          this.itemSizeCacheVersion++;
          let adjustedSync = false;
          if (wasAtEnd) {
            adjustedSync = this.applyScrollAdjustment(
              this.getTotalSize() - prevTotalSize
            );
          } else if (shouldAdjustScroll) {
            adjustedSync = this.applyScrollAdjustment(delta);
          }
          this.notify(adjustedSync);
          this._retryClampedAdjustment();
        }
      };
      this.getVirtualItems = memo(
        () => [this.getVirtualIndexes(), this.getMeasurements()],
        (indexes, measurements) => {
          const virtualItems = [];
          for (let k = 0, len = indexes.length; k < len; k++) {
            const i = indexes[k];
            const measurement = measurements[i];
            virtualItems.push(measurement);
          }
          return virtualItems;
        },
        {
          key: "getVirtualItems",
          debug: () => this.options.debug
        }
      );
      this.getVirtualItemForOffset = (offset2) => {
        var _a2;
        const measurements = this.getMeasurements();
        if (measurements.length === 0) {
          return void 0;
        }
        const flat = (_a2 = this._singleLaneMeasurements) == null ? void 0 : _a2.flat;
        const useFlat = this.options.lanes === 1 && flat != null;
        const idx = findNearestBinarySearch(
          0,
          measurements.length - 1,
          useFlat ? (i) => flat[i * 2] : (i) => notUndefined(measurements[i]).start,
          offset2
        );
        return notUndefined(measurements[idx]);
      };
      this.getMaxScrollOffset = () => {
        if (!this.scrollElement) return 0;
        if ("scrollHeight" in this.scrollElement) {
          return this.options.horizontal ? this.scrollElement.scrollWidth - this.scrollElement.clientWidth : this.scrollElement.scrollHeight - this.scrollElement.clientHeight;
        } else {
          const doc = this.scrollElement.document.documentElement;
          return this.options.horizontal ? doc.scrollWidth - this.scrollElement.innerWidth : doc.scrollHeight - this.scrollElement.innerHeight;
        }
      };
      this.getVirtualDistanceFromEnd = () => {
        return Math.max(
          this.getTotalSize() - this.getSize() - this.getScrollOffset(),
          0
        );
      };
      this.getDistanceFromEnd = () => {
        return Math.max(this.getMaxScrollOffset() - this.getScrollOffset(), 0);
      };
      this.isAtEnd = (threshold = this.options.scrollEndThreshold) => {
        return this.getDistanceFromEnd() <= threshold;
      };
      this.getOffsetForAlignment = (toOffset, align, itemSize = 0) => {
        if (!this.scrollElement) return 0;
        const size = this.getSize();
        const scrollOffset = this.getScrollOffset();
        if (align === "auto") {
          align = toOffset >= scrollOffset + size ? "end" : "start";
        }
        if (align === "center") {
          toOffset += (itemSize - size) / 2;
        } else if (align === "end") {
          toOffset -= size;
        }
        const maxOffset = this.getMaxScrollOffset();
        return Math.max(Math.min(maxOffset, toOffset), 0);
      };
      this.getOffsetForIndex = (index, align = "auto") => {
        index = Math.max(0, Math.min(index, this.options.count - 1));
        const size = this.getSize();
        const scrollOffset = this.getScrollOffset();
        const item = this.measurementsCache[index];
        if (!item) return;
        if (align === "auto") {
          if (item.end >= scrollOffset + size - this.options.scrollPaddingEnd) {
            align = "end";
          } else if (item.start <= scrollOffset + this.options.scrollPaddingStart) {
            align = "start";
          } else {
            return [scrollOffset, align];
          }
        }
        if (align === "end" && index === this.options.count - 1) {
          return [this.getMaxScrollOffset(), align];
        }
        const toOffset = align === "end" ? item.end + this.options.scrollPaddingEnd : item.start - this.options.scrollPaddingStart;
        return [
          this.getOffsetForAlignment(toOffset, align, item.size),
          align
        ];
      };
      this.scrollToOffset = (toOffset, { align = "start", behavior = "auto" } = {}) => {
        this._iosDeferredAdjustment = 0;
        const offset2 = this.getOffsetForAlignment(toOffset, align);
        const now2 = this.now();
        this.scrollState = {
          index: null,
          align,
          behavior,
          startedAt: now2,
          lastTargetOffset: offset2,
          stableFrames: 0
        };
        this._scrollToOffset(offset2, { adjustments: void 0, behavior });
        this.scheduleScrollReconcile();
      };
      this.scrollToIndex = (index, {
        align: initialAlign = "auto",
        behavior = "auto"
      } = {}) => {
        this._iosDeferredAdjustment = 0;
        index = Math.max(0, Math.min(index, this.options.count - 1));
        const offsetInfo = this.getOffsetForIndex(index, initialAlign);
        if (!offsetInfo) {
          return;
        }
        const [offset2, align] = offsetInfo;
        const now2 = this.now();
        this.scrollState = {
          index,
          align,
          behavior,
          startedAt: now2,
          lastTargetOffset: offset2,
          stableFrames: 0
        };
        this._scrollToOffset(offset2, { adjustments: void 0, behavior });
        this.scheduleScrollReconcile();
      };
      this.scrollBy = (delta, { behavior = "auto" } = {}) => {
        const offset2 = this.getScrollOffset() + delta;
        const now2 = this.now();
        this.scrollState = {
          index: null,
          align: "start",
          behavior,
          startedAt: now2,
          lastTargetOffset: offset2,
          stableFrames: 0
        };
        this._scrollToOffset(offset2, { adjustments: void 0, behavior });
        this.scheduleScrollReconcile();
      };
      this.scrollToEnd = ({ behavior = "auto" } = {}) => {
        if (this.options.count > 0) {
          this.scrollToIndex(this.options.count - 1, {
            align: "end",
            behavior
          });
          return;
        }
        this.scrollToOffset(Math.max(this.getTotalSize() - this.getSize(), 0), {
          behavior
        });
      };
      this.getTotalSize = () => {
        var _a2, _b;
        const measurements = this.getMeasurements();
        let end;
        if (measurements.length === 0) {
          end = this.options.paddingStart;
        } else if (this.options.lanes === 1) {
          const lastIdx = measurements.length - 1;
          const flat = (_a2 = this._singleLaneMeasurements) == null ? void 0 : _a2.flat;
          if (flat != null) {
            end = flat[lastIdx * 2] + flat[lastIdx * 2 + 1];
          } else {
            end = ((_b = measurements[lastIdx]) == null ? void 0 : _b.end) ?? 0;
          }
        } else {
          const endByLane = Array(this.options.lanes).fill(null);
          let endIndex = measurements.length - 1;
          while (endIndex >= 0 && endByLane.some((val) => val === null)) {
            const item = measurements[endIndex];
            if (endByLane[item.lane] === null) {
              endByLane[item.lane] = item.end;
            }
            endIndex--;
          }
          end = Math.max(...endByLane.filter((val) => val !== null));
        }
        return Math.max(
          end - this.options.scrollMargin + this.options.paddingEnd,
          0
        );
      };
      this.takeSnapshot = () => {
        const snapshot = [];
        if (this.itemSizeCache.size === 0) return snapshot;
        const m = this.getMeasurements();
        for (const item of m) {
          if (item && this.itemSizeCache.has(item.key)) {
            snapshot.push({
              index: item.index,
              key: item.key,
              start: item.start,
              size: item.size,
              end: item.end,
              lane: item.lane
            });
          }
        }
        return snapshot;
      };
      this._scrollToOffset = (offset2, {
        adjustments,
        behavior
      }) => {
        this._intendedScrollOffset = offset2 + (adjustments ?? 0);
        this.options.scrollToFn(offset2, { behavior, adjustments }, this);
      };
      this.measure = () => {
        this.pendingMin = null;
        this.itemSizeCache.clear();
        this.laneAssignments.clear();
        this.itemSizeCacheVersion++;
        this.notify(false);
      };
      this.setOptions(opts);
    }
    // Returns `true` when it performed a synchronous `scrollTop` write this
    // tick, `false` when the delta was zero or the write was deferred (iOS).
    // `resizeItem` uses that to decide whether the follow-up `notify` must be
    // synchronous so the grown transforms commit in the same paint (#1227).
    applyScrollAdjustment(delta, behavior) {
      if (delta === 0) return false;
      if (this.options.debug) {
        console.info("correction", delta);
      }
      if (isIOSWebKit() && (this.isScrolling || this._iosTouching || this._iosJustTouchEnded)) {
        this._iosDeferredAdjustment += delta;
        return false;
      } else {
        const target = this.getScrollOffset() + this.scrollAdjustments + delta;
        const el2 = this.scrollElement;
        const maxAtWrite = el2 !== null && ("scrollHeight" in el2 || "document" in el2) ? this.getMaxScrollOffset() : null;
        this._clampedAdjustment = maxAtWrite !== null && target > maxAtWrite + 0.5 ? { target, maxAtWrite } : null;
        this._scrollToOffset(this.getScrollOffset(), {
          adjustments: this.scrollAdjustments += delta,
          behavior
        });
        if (this.scrollOffset !== null) {
          this.scrollOffset += this.scrollAdjustments;
          if (this.scrollOffset < 0) this.scrollOffset = 0;
          this.scrollAdjustments = 0;
        }
        return true;
      }
    }
    scheduleScrollReconcile() {
      if (!this.targetWindow) {
        this.scrollState = null;
        return;
      }
      if (this.rafId != null) return;
      this.rafId = this.targetWindow.requestAnimationFrame(() => {
        this.rafId = null;
        this.reconcileScroll();
      });
    }
    reconcileScroll() {
      if (!this.scrollState) return;
      const el2 = this.scrollElement;
      if (!el2) return;
      const MAX_RECONCILE_MS = 5e3;
      if (this.now() - this.scrollState.startedAt > MAX_RECONCILE_MS) {
        this.scrollState = null;
        return;
      }
      const offsetInfo = this.scrollState.index != null ? this.getOffsetForIndex(this.scrollState.index, this.scrollState.align) : void 0;
      const targetOffset = offsetInfo ? offsetInfo[0] : this.scrollState.lastTargetOffset;
      const STABLE_FRAMES = 1;
      const targetChanged = targetOffset !== this.scrollState.lastTargetOffset;
      if (!targetChanged && approxEqual(targetOffset, this.getScrollOffset())) {
        this.scrollState.stableFrames++;
        if (this.scrollState.stableFrames >= STABLE_FRAMES) {
          if (this.getScrollOffset() !== targetOffset) {
            this._scrollToOffset(targetOffset, {
              adjustments: void 0,
              behavior: "auto"
            });
          }
          this.scrollState = null;
          return;
        }
      } else {
        this.scrollState.stableFrames = 0;
        if (targetChanged) {
          const viewport = this.getSize() || 600;
          const distance = Math.abs(targetOffset - this.getScrollOffset());
          const keepSmooth = this.scrollState.behavior === "smooth" && distance > viewport;
          this.scrollState.lastTargetOffset = targetOffset;
          if (!keepSmooth) {
            this.scrollState.behavior = "auto";
          }
          this._scrollToOffset(targetOffset, {
            adjustments: void 0,
            behavior: keepSmooth ? "smooth" : "auto"
          });
        }
      }
      this.scheduleScrollReconcile();
    }
  };
  var findNearestBinarySearch = (low, high, getCurrentValue, value) => {
    while (low <= high) {
      const middle = (low + high) / 2 | 0;
      const currentValue = getCurrentValue(middle);
      if (currentValue < value) {
        low = middle + 1;
      } else if (currentValue > value) {
        high = middle - 1;
      } else {
        return middle;
      }
    }
    if (low > 0) {
      return low - 1;
    } else {
      return 0;
    }
  };
  function findNearestBinarySearchFlat(flat, high, value) {
    let low = 0;
    while (low <= high) {
      const middle = (low + high) / 2 | 0;
      const currentValue = flat[middle * 2];
      if (currentValue < value) {
        low = middle + 1;
      } else if (currentValue > value) {
        high = middle - 1;
      } else {
        return middle;
      }
    }
    return low > 0 ? low - 1 : 0;
  }
  function calculateRangeImpl(measurements, outerSize, scrollOffset, lanes, flat) {
    const lastIndex = measurements.length - 1;
    if (measurements.length <= lanes) {
      return { startIndex: 0, endIndex: lastIndex };
    }
    if (lanes === 1 && flat !== null) {
      const startIndex2 = findNearestBinarySearchFlat(
        flat,
        lastIndex,
        scrollOffset
      );
      let endIndex2 = startIndex2;
      const limit = scrollOffset + outerSize;
      while (endIndex2 < lastIndex && flat[endIndex2 * 2] + flat[endIndex2 * 2 + 1] < limit) {
        endIndex2++;
      }
      return { startIndex: startIndex2, endIndex: endIndex2 };
    }
    const getStart = (index) => measurements[index].start;
    let startIndex = findNearestBinarySearch(0, lastIndex, getStart, scrollOffset);
    let endIndex = startIndex;
    if (lanes === 1) {
      while (endIndex < lastIndex && measurements[endIndex].end < scrollOffset + outerSize) {
        endIndex++;
      }
    } else if (lanes > 1) {
      const endPerLane = Array(lanes).fill(0);
      while (endIndex < lastIndex && endPerLane.some((pos) => pos < scrollOffset + outerSize)) {
        const item = measurements[endIndex];
        endPerLane[item.lane] = item.end;
        endIndex++;
      }
      const startPerLane = Array(lanes).fill(scrollOffset + outerSize);
      while (startIndex >= 0 && startPerLane.some((pos) => pos >= scrollOffset)) {
        const item = measurements[startIndex];
        startPerLane[item.lane] = item.start;
        startIndex--;
      }
      startIndex = Math.max(0, startIndex - startIndex % lanes);
      endIndex = Math.min(lastIndex, endIndex + (lanes - 1 - endIndex % lanes));
    }
    return { startIndex, endIndex };
  }

  // upstream/spicy-lyrics/src/modules/Spring.ts
  var SLEEP_OFFSET_SQ_LIMIT = (1 / 3840) ** 2;
  var SLEEP_VELOCITY_SQ_LIMIT = 0.01 ** 2;
  var EPS = 1e-5;
  var pi2 = Math.PI;
  var exp = Math.exp;
  var sin = Math.sin;
  var cos = Math.cos;
  var sqrt = Math.sqrt;
  var Spring = class {
    d;
    f;
    g;
    p;
    v;
    constructor(startPosition, frequency, dampingRatio, goal) {
      this.d = dampingRatio;
      this.f = frequency;
      this.g = goal ?? startPosition;
      this.p = startPosition;
      this.v = 0;
    }
    Step(dt) {
      const d = this.d;
      const f = this.f * (2 * pi2);
      const g = this.g;
      let p = this.p;
      let v = this.v;
      if (d === 1) {
        const q = exp(-f * dt);
        const w = dt * q;
        const c0 = q + w * f;
        const c2 = q - w * f;
        const c3 = w * f * f;
        const o = p - g;
        p = o * c0 + v * w + g;
        v = v * c2 - o * c3;
      } else if (d < 1) {
        const q = exp(-d * f * dt);
        const c = sqrt(1 - d * d);
        const i = cos(dt * f * c);
        const j = sin(dt * f * c);
        let z;
        if (c > EPS) {
          z = j / c;
        } else {
          const a = dt * f;
          z = a + (a * a * (c * c) * (c * c) / 20 - c * c) * (a * a * a) / 6;
        }
        let y;
        if (f * c > EPS) {
          y = j / (f * c);
        } else {
          const b = f * c;
          y = dt + (dt * dt * (b * b) * (b * b) / 20 - b * b) * (dt * dt * dt) / 6;
        }
        const o = p - g;
        p = (o * (i + z * d) + v * y) * q + g;
        v = (v * (i - z * d) - o * (z * f)) * q;
      } else {
        const c = sqrt(d * d - 1);
        const r1 = -f * (d + c);
        const r2 = -f * (d - c);
        const ec1 = exp(r1 * dt);
        const ec2 = exp(r2 * dt);
        const o = p - g;
        const co2 = (v - o * r1) / (2 * f * c);
        const co1 = ec1 * (o - co2);
        p = co1 + co2 * ec2 + g;
        v = co1 * r1 + co2 * ec2 * r2;
      }
      this.p = p;
      this.v = v;
      return p;
    }
    CanSleep() {
      if (this.v * this.v > SLEEP_VELOCITY_SQ_LIMIT) return false;
      const offset2 = this.p - this.g;
      if (offset2 * offset2 > SLEEP_OFFSET_SQ_LIMIT) return false;
      return true;
    }
    GetGoal() {
      return this.g;
    }
    SetGoal(goal, replacePosition) {
      this.g = goal;
      if (replacePosition) {
        this.p = goal;
        this.v = 0;
      }
    }
    SetDampingRatio(dampingRatio) {
      this.d = dampingRatio;
    }
    SetFrequency(frequency) {
      this.f = frequency;
    }
  };

  // upstream/spicy-lyrics/src/modules/Store.ts
  var instantStoreRegistry = /* @__PURE__ */ new Set();
  var expireStoreRegistry = /* @__PURE__ */ new Set();
  var deepClone = (value) => JSON.parse(JSON.stringify(value));
  var isPlainObject = (v) => typeof v === "object" && v !== null && !Array.isArray(v);
  var topUp = (target, template, path) => {
    for (const key of Object.keys(template)) {
      const tplValue = template[key];
      const subPath = `${path}.${key}`;
      if (!(key in target)) {
        target[key] = deepClone(tplValue);
        continue;
      }
      const tgtValue = target[key];
      const tplIsObj = isPlainObject(tplValue);
      const tgtIsObj = isPlainObject(tgtValue);
      if (tplIsObj && tgtIsObj) {
        topUp(tgtValue, tplValue, subPath);
        continue;
      }
      if (typeof tplValue !== typeof tgtValue) {
        throw new Error(`Template Type mismatch at ${subPath}`);
      }
    }
  };
  var computeExpiresAt = (settings) => {
    const date = /* @__PURE__ */ new Date();
    const { Duration, Unit } = settings;
    switch (Unit) {
      case "Seconds":
        return date.getTime() + Duration * 1e3;
      case "Minutes":
        return date.getTime() + Duration * 6e4;
      case "Hours":
        return date.getTime() + Duration * 36e5;
      case "Days":
        return date.getTime() + Duration * 864e5;
      case "Weeks":
        return date.getTime() + Duration * 7 * 864e5;
      case "Months":
        date.setMonth(date.getMonth() + Duration);
        return date.getTime();
    }
  };
  function GetInstantStore(storeName, version, template, forceNewData) {
    if (instantStoreRegistry.has(storeName)) {
      throw new Error(`InstantStore "${storeName}" has already been retrieved`);
    }
    instantStoreRegistry.add(storeName);
    let items;
    if (forceNewData) {
      items = deepClone(template);
    } else {
      const raw = localStorage.getItem(storeName);
      let parsed = null;
      if (raw !== null) {
        try {
          parsed = JSON.parse(raw);
        } catch {
          parsed = null;
        }
      }
      items = deepClone(template);
      if (parsed !== null && parsed.Version === version && isPlainObject(parsed.Items)) {
        try {
          topUp(
            parsed.Items,
            template,
            `${storeName}.Items`
          );
          items = parsed.Items;
        } catch (err) {
          console.warn(`InstantStore "${storeName}": stored data is malformed, resetting`, err);
        }
      }
    }
    const envelope = { Version: version, Items: items };
    const SaveChanges = () => {
      localStorage.setItem(storeName, JSON.stringify(envelope));
    };
    return Object.freeze({ Items: items, SaveChanges });
  }
  function GetExpireStore(storeName, version, itemExpirationSettings, forceNewData) {
    if (expireStoreRegistry.has(storeName)) {
      throw new Error(`ExpireStore "${storeName}" has already been retrieved`);
    }
    expireStoreRegistry.add(storeName);
    const requestUrl = (itemName) => `/${itemName}`;
    const GetItem = async (itemName) => {
      if (forceNewData) return void 0;
      const cache = await caches.open(storeName);
      const response = await cache.match(requestUrl(itemName));
      if (!response) return void 0;
      const wrapped = await response.json();
      if (wrapped.CacheVersion !== version) return void 0;
      if (wrapped.ExpiresAt < Date.now()) return void 0;
      return wrapped.Content;
    };
    const SetItem = async (itemName, content) => {
      const wrapped = {
        ExpiresAt: computeExpiresAt(itemExpirationSettings),
        CacheVersion: version,
        Content: content
      };
      try {
        const cache = await caches.open(storeName);
        await cache.put(
          requestUrl(itemName),
          new Response(JSON.stringify(wrapped), {
            headers: { "Content-Type": "application/json" }
          })
        );
      } catch (err) {
        console.warn(
          `ExpireStore "${storeName}": failed to write item "${itemName}"`,
          err
        );
      }
      return content;
    };
    const RemoveItem = async (itemName) => {
      try {
        const cache = await caches.open(storeName);
        const ok = await cache.delete(requestUrl(itemName));
        if (!ok) {
          console.warn(
            `ExpireStore "${storeName}": item "${itemName}" not found on remove`
          );
        }
      } catch (err) {
        console.warn(
          `ExpireStore "${storeName}": error removing item "${itemName}"`,
          err
        );
        throw err;
      }
    };
    const Destroy = async () => {
      try {
        const ok = await caches.delete(storeName);
        if (!ok) {
          console.warn(
            `ExpireStore "${storeName}": cache not found on destroy`
          );
        }
        expireStoreRegistry.delete(storeName);
      } catch (err) {
        console.warn(`ExpireStore "${storeName}": error destroying`, err);
        throw err;
      }
    };
    return Object.freeze({ GetItem, SetItem, RemoveItem, Destroy });
  }

  // upstream/spicy-lyrics/src/utils/API/EdgeService.ts
  var EDGE_SERVICE_URL = "https://api.spicylyrics.org/bp/svc";
  var EDGE_INIT_URL = "https://api.spicylyrics.org/bp/init";
  var TOKENLESS_LOOKUPS = /* @__PURE__ */ new Set(["config", "legal"]);
  var TOKEN_REFRESH_AT = 0.8;
  var currentToken = null;
  var pendingToken = null;
  function versionHeader() {
    return {
      "SpicyLyrics-Version": window._spicy_lyrics_metadata?.LoadedVersion ?? ProjectVersion
    };
  }
  function EdgeLookupUrl(lookup) {
    return `${EDGE_SERVICE_URL}?selector=${encodeURIComponent(lookup)}`;
  }
  async function requestToken(timeoutMs) {
    const res = await fetch(`${EDGE_INIT_URL}?_=${Date.now()}`, {
      signal: AbortSignal.timeout(timeoutMs),
      cache: "no-store",
      headers: versionHeader()
    });
    if (!res.ok) return res;
    const body = await res.json().catch(() => null);
    if (typeof body?.token !== "string" || typeof body.expiresIn !== "number" || !(body.expiresIn > 0)) {
      return new Response(null, { status: 502, statusText: "Malformed edge token" });
    }
    currentToken = {
      value: body.token,
      refreshAt: performance.now() + body.expiresIn * 1e3 * TOKEN_REFRESH_AT
    };
    return currentToken;
  }
  function untilAborted(promise, signal) {
    if (signal.aborted) return Promise.reject(signal.reason);
    return new Promise((resolve2, reject) => {
      const onAbort = () => reject(signal.reason);
      signal.addEventListener("abort", onAbort, { once: true });
      promise.then(resolve2, reject).finally(() => signal.removeEventListener("abort", onAbort));
    });
  }
  function ensureToken(timeoutMs, signal) {
    if (currentToken && performance.now() < currentToken.refreshAt) {
      return Promise.resolve(currentToken);
    }
    pendingToken ??= requestToken(timeoutMs).finally(() => {
      pendingToken = null;
    });
    return untilAborted(pendingToken, signal);
  }
  async function tokenWithin(timeoutMs, signal) {
    try {
      return await ensureToken(timeoutMs, signal);
    } catch (error) {
      if (signal.aborted || error?.name !== "TimeoutError") throw error;
      return ensureToken(timeoutMs, signal);
    }
  }
  function fetchLookup(lookup, signal, token) {
    return fetch(EdgeLookupUrl(lookup), {
      signal,
      cache: "no-store",
      headers: token ? { ...versionHeader(), Authorization: `Bearer ${token}` } : versionHeader()
    });
  }
  async function EdgeLookup(lookup, { timeoutMs }) {
    const signal = AbortSignal.timeout(timeoutMs);
    if (TOKENLESS_LOOKUPS.has(lookup)) return fetchLookup(lookup, signal);
    const token = await tokenWithin(timeoutMs, signal);
    if (token instanceof Response) return token;
    const res = await fetchLookup(lookup, signal, token.value);
    if (res.status !== 401) return res;
    if (currentToken === token) currentToken = null;
    const retryToken = await tokenWithin(timeoutMs, signal);
    if (retryToken instanceof Response) return retryToken;
    return fetchLookup(lookup, signal, retryToken.value);
  }

  // upstream/spicy-lyrics/src/utils/remoteConfig.ts
  var logger = new Logger_default("Remote Config");
  var DEFAULT_REMOTE_CONFIG = {
    query: {
      requestTimeoutMs: 15e3
    },
    breaker: {
      tripStatuses: [403, 408, 425, 429, 500, 502, 503, 504],
      failureThreshold: 2,
      ladderMs: [
        3e4,
        3e4,
        3e4,
        6e4,
        12e4,
        12e4,
        12e4,
        12e4,
        12e4,
        12e4,
        12e4,
        12e4,
        3e5
      ],
      ladderJitterRatio: 0.5,
      openUntilSanityMs: 27e5,
      ladderDecayMs: 36e5,
      probeMinIntervalMs: 3e4,
      probeStaleAfterMs: 6e4
    },
    lyricsQueue: {
      baseDelayMs: 2e3,
      maxDelayMs: 1e4,
      backoffFactor: 1.5
    },
    lyricsFetch: {
      rapidSwitchWindowMs: 1e3,
      rapidSwitchBackoffMs: 400,
      loaderRevealDelayMs: 2e3,
      safetyNetRefetchDelayMs: 1e3
    },
    cache: {
      lyricsTtlDays: 3,
      artistVisualsTtlDays: 3,
      audioAnalysisTtlMonths: 1,
      audioAnalysisNotFoundTtlHours: 24,
      canvasMediaCacheSize: 4
    },
    canvas: {
      loadTimeoutMs: 2e4,
      // Pauses before each retry of a failed canvas download; empty disables retries.
      retryDelaysMs: [3e3, 1e4, 3e4]
    },
    animatedArtwork: {
      // Kill switch for the looping cover video in the NowBar.
      enabled: true,
      metadataTimeoutMs: 1e4,
      signTimeoutMs: 8e3,
      // Pause before signing again after the signer failed or was unreachable.
      signRetryMs: 6e4,
      // From setting the source to the first played frame.
      loadTimeoutMs: 2e4,
      // How long an album whose video failed twice keeps the static cover.
      missTtlMs: 18e5,
      // Wait before checking whether an album has a video (only asked when it decides Canvas vs.
      // cover), so skipping tracks costs no requests; a Canvas waiting on it shows that much later.
      checkDelayMs: 400,
      checkTimeoutMs: 8e3,
      // How long the Canvas Stage waits for the check before going ahead without it.
      stageHoldMs: 2500,
      // On a track change the cover keeps its video this long before dropping it for another album:
      // a relinked track first reports the album it was played from, then its own.
      albumSettleMs: 500,
      // Quiet time after a song or queue change before the next track's album is checked ahead.
      prefetchDelayMs: 3e3
    },
    updates: {
      checkIntervalMs: 12e4,
      checkJitterRatio: 0.2,
      firstCheckDelayMs: 1e3,
      latestVersionTimeoutMs: 15e3
    },
    session: {
      pingJitterRatio: 0.2,
      refreshJitterRatio: 0.1,
      backoffBaseMs: 5e3,
      backoffMaxMs: 6e4,
      createJitterRatio: 0.3,
      recreateJitterRatio: 0.3,
      recoverSpreadMs: 45e3,
      pingFailureMaxMs: 18e5,
      pingFailureJitterRatio: 0.2,
      refreshFailureBaseMs: 6e4,
      refreshFailureMaxMs: 9e5,
      refreshFailureJitterRatio: 0.2
    },
    token: {
      expiryMarginMs: 6e4,
      renewCooldownMs: 1e4,
      renewTimeoutMs: 1e4,
      // Bounds each single source: the provider load and the Cosmos oauth lookup.
      sourceTimeoutMs: 4e3,
      // Bounds the whole lookup, so keep it above 2 × sourceTimeoutMs +
      // renewTimeoutMs, or a slow chain never reaches the last-resort token.
      resolveTimeoutMs: 2e4
    },
    audioAnalysis: {
      timeoutMs: 15e3
    },
    pebbles: {
      // The Winter tab, its snow and frost, and the `pebbles` query sent next to lyrics
      // requests. Off hides all of it; on shows it, and it runs unless the user turns it off.
      // Turn on only once the API serves `pebbles`: one without it refuses the whole
      // request, lyrics included.
      enabled: false,
      // How long a track's answer is kept before its next uncached lyrics request asks again.
      cacheDays: 3
    },
    romanization: {
      // How long lyrics wait for the Japanese dictionary before showing kana-only romaji.
      dictionaryWaitMs: 5e3
    },
    experimentsSync: {
      timeoutMs: 5e3,
      intervalMs: 6e4
    },
    legal: {
      // The `legal` lookup (where the documents live) and each document download.
      lookupTimeoutMs: 5e3,
      // Short: every load waits on it, and a hung mirror only delays the next one.
      docTimeoutMs: 4e3,
      // First run with the documents unreachable: retry after this, doubling up to the max.
      retryBaseMs: 1e4,
      retryMaxMs: 3e5
    },
    remoteConfig: {
      timeoutMs: 5e3,
      intervalMs: 15e3
    },
    client_requirements: {
      bt: false
    },
    clientChecks: {
      noticeDelayMs: 600,
      silentWaitMs: 15e3,
      runTimeoutMs: 25e3,
      refreshBeforeMs: 18e5,
      intakeTimeoutMs: 1e4,
      sessionWaitMs: 1e4,
      heldRetryMs: 6e5,
      failBackoffBaseMs: 6e4,
      failBackoffMaxMs: 18e5,
      skipCooldownMs: 18e5
    },
    // Load Stats: where each server named in bproxy-route-region is. Served only, so none here.
    loadStats: {
      servers: {},
      // An API request at or under this many ms gets the bolt.
      fastMs: 150
    }
  };
  var MAX_TIMER_MS = 2147483647;
  var MIN_SELF_MS = 1e3;
  var POLL_INTERVALS = [
    ["experimentsSync", "intervalMs"],
    ["updates", "checkIntervalMs"],
    ["legal", "retryBaseMs"],
    ["animatedArtwork", "prefetchDelayMs"]
  ];
  var NON_EMPTY_LISTS = /* @__PURE__ */ new Set(["breaker.ladderMs"]);
  var isPlainObject2 = (v) => typeof v === "object" && v !== null && !Array.isArray(v);
  function sanitizeNumber(value) {
    if (typeof value !== "number" || !Number.isFinite(value) || value < 0) return void 0;
    return Math.min(value, MAX_TIMER_MS);
  }
  function sanitizeList(value, nonEmpty) {
    if (!Array.isArray(value)) return void 0;
    if (nonEmpty && value.length === 0) return void 0;
    const out = [];
    for (const entry of value) {
      const n = sanitizeNumber(entry);
      if (n === void 0) return void 0;
      out.push(n);
    }
    return out;
  }
  function sanitizeRecords(value) {
    if (!isPlainObject2(value)) return void 0;
    return Object.fromEntries(
      Object.entries(value).filter(([, entry]) => isPlainObject2(entry)).map(([name, entry]) => [
        name,
        Object.fromEntries(Object.entries(entry).filter(([, field]) => typeof field === "string"))
      ])
    );
  }
  var show = (value) => JSON.stringify(value) ?? String(value);
  function sanitizeRemoteConfig(data, issues) {
    const source = isPlainObject2(data) ? data : {};
    const result = {};
    for (const group of Object.keys(source)) {
      if (!Object.hasOwn(DEFAULT_REMOTE_CONFIG, group)) issues?.push(`${group}: unknown group, ignored`);
    }
    for (const group of Object.keys(DEFAULT_REMOTE_CONFIG)) {
      const defaults = DEFAULT_REMOTE_CONFIG[group];
      const incoming = isPlainObject2(source[group]) ? source[group] : {};
      const out = {};
      if (!isPlainObject2(source[group])) issues?.push(`${group}: group missing, using defaults`);
      for (const key of Object.keys(incoming)) {
        if (!Object.hasOwn(defaults, key)) issues?.push(`${group}.${key}: unknown key, ignored`);
      }
      for (const key of Object.keys(defaults)) {
        const fallback = defaults[key];
        const raw = incoming[key];
        const value = Array.isArray(fallback) ? sanitizeList(raw, NON_EMPTY_LISTS.has(`${group}.${key}`)) : isPlainObject2(fallback) ? sanitizeRecords(raw) : typeof fallback === "boolean" ? typeof raw === "boolean" ? raw : void 0 : sanitizeNumber(raw);
        out[key] = value ?? (Array.isArray(fallback) ? [...fallback] : isPlainObject2(fallback) ? { ...fallback } : fallback);
        if (!isPlainObject2(source[group])) continue;
        if (!Object.hasOwn(incoming, key)) {
          issues?.push(`${group}.${key}: missing, using default ${show(fallback)}`);
        } else if (value === void 0) {
          issues?.push(`${group}.${key}: invalid ${show(raw)}, using default ${show(fallback)}`);
        } else if (show(value) !== show(raw)) {
          if (isPlainObject2(fallback)) {
            issues?.push(`${group}.${key}: entries or fields that aren't text were dropped`);
            continue;
          }
          issues?.push(`${group}.${key}: ${show(raw)} capped to ${show(value)} (setTimeout limit)`);
        }
      }
      result[group] = out;
    }
    const config = result;
    for (const key of ["timeoutMs", "intervalMs"]) {
      if (config.remoteConfig[key] >= MIN_SELF_MS) continue;
      issues?.push(`remoteConfig.${key}: ${config.remoteConfig[key]} raised to ${MIN_SELF_MS} (keeps config fetches working)`);
      config.remoteConfig[key] = MIN_SELF_MS;
    }
    for (const [group, key] of POLL_INTERVALS) {
      const values = config[group];
      if (values[key] >= MIN_SELF_MS) continue;
      issues?.push(`${group}.${key}: ${values[key]} raised to ${MIN_SELF_MS} (would poll back-to-back)`);
      values[key] = MIN_SELF_MS;
    }
    return config;
  }
  function describeChanges(from, to) {
    const lines = [];
    for (const group of Object.keys(to)) {
      const before = from[group];
      const after = to[group];
      for (const key of Object.keys(after)) {
        if (show(before[key]) !== show(after[key])) {
          lines.push(`${group}.${key}: ${show(before[key])} \u2192 ${show(after[key])}`);
        }
      }
    }
    return lines;
  }
  var store = GetInstantStore(
    "SpicyLyrics_RemoteConfig_g1",
    1,
    { payload: {} }
  );
  var current = sanitizeRemoteConfig(store.Items.payload);
  var currentJson = JSON.stringify(current);
  {
    const overrides = describeChanges(sanitizeRemoteConfig({}), current);
    if (overrides.length) {
      logger.info(`Starting on last session's config, ${overrides.length} value(s) off default:
  ${overrides.join("\n  ")}`);
    } else {
      logger.debug("Starting on the default config");
    }
  }
  var listeners = /* @__PURE__ */ new Set();
  function getRemoteConfig() {
    return current;
  }
  function onRemoteConfigChange(cb) {
    listeners.add(cb);
    return () => listeners.delete(cb);
  }

  // upstream/spicy-lyrics/src/utils/experiments.ts
  var EXPERIMENTS = [
    {
      id: "newProgressBarStyling",
      category: "player",
      label: "New SliderBar Styling",
      description: "New glass-like style for the SliderBar. Disable to revert back to the original one.",
      default: true,
      pageClass: "Exp_NewProgressBar"
    },
    {
      id: "lyricsSkeleton",
      category: "lyrics",
      label: "Lyrics Loading Skeleton",
      description: 'Shows placeholder lines and a small "Loading Lyrics" label while lyrics fetch and render, instead of the blurred spinner. Disable to bring the spinner back.',
      default: true,
      pageClass: "Exp_LyricsSkeleton"
    },
    {
      id: "canvasImmersive",
      category: "background",
      label: "Canvas Stage",
      description: "When a song has a Spotify Canvas, it fills the Now Bar side of the screen in place of the album cover, and its colors drive the page background. Only applies with the dynamic background. Disable to keep the cover and the animated cover background.",
      default: true
    },
    {
      id: "npvCanvasBackground",
      category: "background",
      label: "Canvas NPV Background",
      description: "When a song has a Spotify Canvas, the Now Playing View's dynamic background is drawn from the Canvas video playing there, frame for frame, instead of the album cover. Disable to keep the cover.",
      default: true
    },
    {
      id: "popupDock",
      category: "player",
      label: "Popup Player Dock",
      description: "Popup lyrics fill the whole window, with the player docked along the bottom like the Canvas Stage: title and artist at rest, the timeline and controls rising in when you move the mouse. Disable to bring back the cover header and the controls over the enlarged cover.",
      default: true,
      pageClass: "Exp_PopupDock"
    },
    {
      id: "refinedBackground",
      category: "background",
      label: "Refined Background",
      description: "Background changes crossfade in place, including switching styles in Settings, and Cover Colors use the cover's deeper tones, changing with the song instead of a second later. Image backgrounds keep their edges instead of being cropped. Disable to bring back the sliding image transition and the brighter Cover Colors.",
      default: true,
      pageClass: "Exp_RefinedBackground"
    },
    {
      id: "musicReactiveBackground",
      category: "background",
      label: "Music-Reactive Background",
      description: "The Dynamic (Kawarp) background follows the song as it plays: it flows faster and swells slightly through loud parts, and slows through quiet ones. On the lyrics page, in Cinema View and in fullscreen it's also less blurred, so the movement shows. Disable to bring back the steadier, more blurred flow that only loosely follows the tempo.",
      default: true
    },
    {
      id: "largerCinemaLyrics",
      category: "lyrics",
      label: "Larger Cinema View Lyrics (Bloom style only)",
      description: "In Cinema View and fullscreen, Bloom lyrics grow with the screen instead of stopping at their usual size, so they read well from a distance on a big display. Small windows, the popup and compact mode keep the usual size. Disable to keep the usual size everywhere.",
      default: false,
      pageClass: "Exp_LargerCinemaLyrics"
    },
    {
      id: "springLineSpacing",
      category: "lyrics",
      label: "Increased Line Spacing (Spring style only)",
      description: "With the Spring renderer style, lyrics lines sit further apart, spaced by the text size like Bloom (a little tighter) instead of by a sliver of the window width. Disable to bring back Spring's tighter spacing.",
      default: true
    },
    {
      id: "refinedCredits",
      category: "lyrics",
      label: "Refined Credits",
      description: "The credits under the lyrics become quiet type close under the last line, with no box: the songwriters, then the lyrics source beneath. Community lyrics say so on that second line, with the people who made and uploaded them linked by name. In synced lyrics the credits stay dim until the last line has been sung. Disable to bring back the previous credit lines.",
      default: true,
      pageClass: "Exp_RefinedCredits"
    },
    {
      id: "scrubPreview",
      category: "player",
      label: "Scrub Preview",
      description: "Hovering or dragging the progress bar shows the time a click would seek to, and the volume bar shows the level it would set. Disable to hide these previews.",
      default: true,
      pageClass: "Exp_ScrubPreview"
    },
    {
      id: "backgroundLinePop",
      category: "lyrics",
      label: "Background Vocal Pop-Out",
      description: "Background vocal lines stay tucked away under their line until it's sung, then slide out from beneath it while the lines below make room, and tuck back in once both are done. Only applies with the Bloom renderer style. Disable to keep every background vocal line on screen at all times.",
      default: true,
      pageClass: "Exp_BackgroundLinePop"
    },
    {
      id: "keepOverlappingLines",
      category: "lyrics",
      label: "Keep Overlapping Lines",
      description: "With Fade Away Previous Lines on, a line that ends while one above it is still being sung (overlapping lines, background vocals) stays on screen, dimmed, instead of fading out early. Disable to fade every sung line out as soon as it ends.",
      default: true,
      pageClass: "Exp_KeepOverlappingLines"
    },
    {
      id: "portraitFullscreen",
      category: "player",
      label: "Portrait Fullscreen Layout",
      description: "In compact fullscreen on a window taller than it is wide, the lyrics use nearly the full width, the cover header sits as far from the top as the lyrics are from the sides, the song title and artist sit beside the cover, level with its bottom edge, and are sized to the lyrics, and the cover grows on hover without covering them. Disable to bring back the regular compact layout.",
      default: true,
      pageClass: "Exp_PortraitFullscreen"
    },
    {
      id: "romajiAsWritten",
      category: "lyrics",
      label: "Romaji as Written",
      description: "Japanese romaji is spelled the way romanized lyrics usually are: long vowels as written (kyou, toukyou, koohii), particles as said (wa, e, wo), endings kept on their word (yonde ita), gaps between words even where the syllables are joined, and a capital at the start of the line. Disable to bring back the previous spelling (ky\u014D, t\u014Dky\u014D, o, one word per token).",
      default: true
    },
    {
      id: "nextUpCard",
      category: "player",
      label: "Up Next",
      description: "In fullscreen and Cinema View, the last 30 seconds of a song show the next one in the queue (cover, title and artist) at the bottom of the lyrics. Disable to never show it.",
      default: true,
      pageClass: "Exp_NextUpCard"
    },
    {
      id: "playerBelowCover",
      category: "player",
      label: "Player Below the Cover",
      description: "In Cinema View, when no Canvas is showing, the cover moves out toward the screen edge and the player sits under it, always on screen: the title and artist with the like button beside them, then the progress bar with its times, the playback controls and the volume bar. The view buttons line up in a column beside the cover instead of over it. Disable to keep the centered cover and title, with the controls that appear over the cover.",
      default: false,
      pageClass: "Exp_PlayerBelowCover"
    },
    {
      id: "groupedViewControls",
      category: "player",
      label: "Grouped View Controls",
      description: "The view buttons share one frosted capsule instead of each having its own. Buttons that switch something on, like romanization, compact mode or the NowBar, fill in white with their icon cut out while it is on. The button back to the current line becomes a matching frosted circle in the bottom corner. Disable to bring back the separate frosted buttons that change their icon instead, and the round button at the lyrics' edge.",
      default: true,
      pageClass: "Exp_GroupedViewControls"
    },
    {
      id: "loadStats",
      category: "lyrics",
      label: "Load Stats",
      description: "A small line under the credits says how fast the lyrics loaded and which server answered. Clicking it opens the details: each step of the request, the server, the size and where the lyrics came from. Disable to hide the line.",
      default: true,
      pageClass: "Exp_LoadStats"
    }
  ];
  var REGISTRY = EXPERIMENTS;
  var $experimentOverrides = atom({});
  function resolve(exp2, overrides) {
    const override = overrides[exp2.id];
    return override ? { ...exp2, ...override } : exp2;
  }
  function getExperiment(id) {
    const exp2 = REGISTRY.find((e) => e.id === id);
    if (!exp2) throw new Error(`Unknown experiment "${id}"`);
    return resolve(exp2, $experimentOverrides.get());
  }
  var userChoices = new Map(
    REGISTRY.map((exp2) => [
      exp2.id,
      persistAtom(`experiment:${exp2.id}`, void 0)
    ])
  );
  var stores = new Map(
    REGISTRY.map((exp2) => [
      exp2.id,
      computed([userChoices.get(exp2.id), $experimentOverrides], (choice, overrides) => {
        const resolved = resolve(exp2, overrides);
        return resolved.forceState ?? choice ?? resolved.default;
      })
    ])
  );
  function $experiment(id) {
    const store4 = stores.get(id);
    if (!store4) throw new Error(`Unknown experiment "${id}"`);
    return store4;
  }
  function isExperimentEnabled(id) {
    return stores.get(id)?.get() ?? false;
  }
  var knownPageClasses = new Set(
    REGISTRY.flatMap((exp2) => exp2.pageClass ? [exp2.pageClass] : [])
  );
  function onExperimentChange(cb) {
    for (const exp2 of REGISTRY) {
      stores.get(exp2.id)?.listen(() => cb(getExperiment(exp2.id)));
    }
  }
  var KNOWN_IDS = new Set(REGISTRY.map((exp2) => exp2.id));
  var $experimentsSyncing = atom(false);

  // upstream/spicy-lyrics/src/utils/Lyrics/Animator/CubicBezier.ts
  function cubicBezier(x1, y1, x2, y2) {
    const cx = 3 * x1;
    const bx = 3 * (x2 - x1) - cx;
    const ax = 1 - cx - bx;
    const cy = 3 * y1;
    const by = 3 * (y2 - y1) - cy;
    const ay = 1 - cy - by;
    const curveX = (t) => ((ax * t + bx) * t + cx) * t;
    const curveY = (t) => ((ay * t + by) * t + cy) * t;
    const slopeX = (t) => (3 * ax * t + 2 * bx) * t + cx;
    return (x) => {
      if (x <= 0) return 0;
      if (x >= 1) return 1;
      let t = x;
      for (let i = 0; i < 8; i++) {
        const error = curveX(t) - x;
        if (Math.abs(error) < 1e-6) return curveY(t);
        const slope = slopeX(t);
        if (Math.abs(slope) < 1e-6) break;
        t = Math.min(1, Math.max(0, t - error / slope));
      }
      let lo = 0;
      let hi = 1;
      t = x;
      while (hi - lo > 1e-6) {
        if (curveX(t) < x) lo = t;
        else hi = t;
        t = (lo + hi) / 2;
      }
      return curveY(t);
    };
  }

  // upstream/spicy-lyrics/src/utils/Lyrics/LyricsVirtualizer.ts
  var GAP_NORMAL = 1;
  var GAP_LINE_TO_BG = 0.2;
  var ESTIMATE = {
    // Inactive musical-lines have line-height: 0 → measured height ~0.
    "musical-line": 0,
    // bg-lines are smaller than regular lines (no lead vocal padding).
    "bg-line": 50,
    // Single-line actual height is ~66px.
    default: 66
  };
  var virtualizerLogger = new Logger_default("Lyrics Virtualizer");
  var SMOOTH_SCROLL_FREQUENCY = 1;
  var SMOOTH_SCROLL_DAMPING = 1;
  var SMOOTH_SCROLL_SETTLE_PX = 0.25;
  var SMOOTH_SCROLL_SETTLE_SPEED = 0.05;
  var SMOOTH_SCROLL_MAX_STEP = 0.05;
  var SMOOTH_SCROLL_MAX_ELAPSED = 0.1;
  var SMOOTH_SCROLL_MAX_RECONCILES = 3;
  var GLIDE_HOLD_MAX_ROWS = 40;
  var OVERSCAN = 5;
  function scrollStep(el2) {
    return 1 / (el2.ownerDocument.defaultView?.devicePixelRatio || 1);
  }
  var LAYOUT_GLIDE_MS = 500;
  var LAYOUT_GLIDE_EASING = "cubic-bezier(0.22, 1, 0.36, 1)";
  var LAYOUT_GLIDE_TRANSITION = `transform ${LAYOUT_GLIDE_MS / 1e3}s ${LAYOUT_GLIDE_EASING}`;
  var LAYOUT_GLIDE_BLOCK_INIT_MS = 1500;
  var LAYOUT_GLIDE_BLOCK_MS = 800;
  var REFRESHED_GAP_EM = 0.8;
  var CASCADE_FREQUENCY = 2.1;
  var CASCADE_STEP_MS = 42;
  var CASCADE_STEP_FALLOFF = 0.9;
  var CASCADE_MAX_JUMP = 0.7;
  var CASCADE_SETTLE_PX = 0.2;
  var CASCADE_SETTLE_SPEED = 4;
  var CASCADE_MAX_STEP = 0.05;
  var CASCADE_MAX_ELAPSED = 0.1;
  var BLOOM_SCROLL_EASE = cubicBezier(0.4, 0.1, 0, 1);
  var BLOOM_ROW_DELAYS_MS = [25, 44, 56, 63];
  var bloomScrollMs = 750;
  function setBloomScrollDuration(ms) {
    bloomScrollMs = ms;
  }
  var isOpenInterlude = (el2) => el2.classList.contains("Active") || el2.classList.contains("BloomFocus");
  function fadesAwayPreviousLines(page2) {
    return !!page2 && page2.classList.contains("Fullscreen") && page2.classList.contains("MinimalLyricsMode") && !page2.classList.contains("CompactMode");
  }
  function stepCascadeRow(row, dt, w) {
    const q = Math.exp(-w * dt);
    const o = row.p - row.goal;
    const k = row.v + w * o;
    row.p = (o + k * dt) * q + row.goal;
    row.v = (row.v - w * k * dt) * q;
  }
  var isRefreshedSimpleLyrics = () => isBloomRenderer();
  var SPRING_WIDE_GAP_EM = REFRESHED_GAP_EM * 0.75;
  var wideLineGapEm = () => isRefreshedSimpleLyrics() ? REFRESHED_GAP_EM : isExperimentEnabled("springLineSpacing") ? SPRING_WIDE_GAP_EM : 0;
  var isBgPopActive = () => isRefreshedSimpleLyrics() && isExperimentEnabled("backgroundLinePop");
  var romanizedRowKind = (row) => row.parentElement?.classList.contains("bg-line") ? "bg" : row.classList.contains("BeforeBackground") ? "leadBeforeBg" : "lead";
  var LyricsVirtualizer = class _LyricsVirtualizer {
    _virtualizer = null;
    _allElements = [];
    _indexByElement = /* @__PURE__ */ new Map();
    // One positioning wrapper per line element. The wrapper gets position:absolute +
    // translateY from the virtualizer; the .line lives inside it so a CSS `scale` on
    // .line acts around its own center instead of composing with translateY through
    // transform-origin (which would shift elements down proportionally to translateY).
    _wrappers = [];
    _mountedIndices = /* @__PURE__ */ new Set();
    _virtualContainer = null;
    _scrollEl = null;
    // Invoked when a new element is mounted. Used by the animator to invalidate its
    // active-line blur cache so newly visible elements get the correct --BlurAmount
    // next frame instead of a stale value from a run that skipped them while disconnected.
    _onNewElementMounted = null;
    // Shared ResizeObserver — fires after every layout recalc for observed elements.
    _resizeObserver = null;
    // Timer for the scroll-settle remeasure pass (fallback for browsers without scrollend).
    _scrollEndTimer = null;
    _resizeDebounceTimer = null;
    // RAF handle used to coalesce multiple ResizeObserver entries into one _willUpdate()
    // call per frame.
    _resizeRAF = null;
    // Last observed clientWidth of the scroll element.
    _containerWidth = 0;
    // How far below the top of the scroll element's content the lines start (its
    // top padding), as last read where the layout was read anyway. -1 until then.
    _containerOffset = -1;
    // Last observed clientHeight of the scroll element. Lets the watchdog and the
    // width observer detect height-only resizes (which change the visible window
    // and the bottom spacer, but not individual item heights).
    _containerHeight = 0;
    // ResizeObserver dedicated to tracking clientWidth changes on the scroll element.
    _widthObserver = null;
    // MutationObserver that watches class attribute changes on musical-line elements.
    _classObserver = null;
    // Permanent spacer appended after the virtual container so the last item can
    // always be scrolled to center without temporarily inflating container height.
    _spacer = null;
    _maid = null;
    _lastVirtualWindowSignature = "";
    // Pending verification rAF for scrollToIndex. Programmatic scroll targets a
    // position from measurementsCache, but unmounted items only have _estimateSize,
    // so the first scroll after init (e.g. mid-song open) lands on a stale, clamped
    // position. We retry one frame after every scroll so the updated cache can
    // re-compute the target until it stabilises.
    _scrollVerifyRAF = null;
    // Walk far targets (mid-song open) until the line is actually mounted; bounded so a
    // pathological case can't loop forever (~0.5s at 60fps).
    static _MAX_SCROLL_RETRIES = 30;
    // True while a programmatic scrollToIndex is converging. During this window we
    // disable TanStack's own scroll-position adjustment (see _shouldAdjustScroll) so we are
    // the sole writer of scrollTop and the retry chain's "external scroll" abort only
    // trips on a genuine user scroll.
    _converging = false;
    // The SimpleBar root, which carries .simplebar-dragging while its thumb is held.
    _scrollbarRoot = null;
    // Re-entry guard for _onVirtualizerChange. TanStack's resizeItem calls onChange
    // synchronously on a non-zero size delta, so v.measureElement() inside the mount
    // loop can recurse back in; without this guard the outer loop's stale items
    // snapshot would overwrite correct transforms set by the inner call.
    _inOnChange = false;
    _onChangePending = false;
    _changeQueued = false;
    // Smooth-scroll state (see _smoothScrollToIndex). The spring persists across
    // scrolls so its velocity can carry over into the next target.
    _smoothSpring = null;
    // Stepped on the frame-capped loop: every glide frame writes scrollTop and a
    // translate, so at the display's own rate (240 Hz on some setups) the glide
    // alone redrew the whole page every refresh for the second or two it runs.
    _smoothRAF = null;
    _smoothTarget = null;
    _smoothLastTs = null;
    // Running average of the glide's frame interval (seconds). Kept across glides:
    // it's a property of the display and the frame cap, not of one glide.
    _smoothFrameAvg = null;
    _smoothLastPosition = null;
    // Whole-pixel scrollTop last written; the sub-pixel remainder lives in
    // _smoothFraction and is applied as a translate on the virtual container.
    _smoothLastWhole = null;
    _smoothFraction = 0;
    // Layout the glide needs every frame, read once per retarget rather than per
    // frame — each read here forces a layout on top of the lyrics animator's writes.
    // Null means "stale, re-read next frame" (set on viewport resizes).
    _smoothGeometry = null;
    _smoothReconciles = 0;
    // Rows kept mounted for the glide in flight: the ones on screen when it started
    // plus the ones its destination needs. Mounting or unmounting a row restyles the
    // whole document (Spotify's CSS has :has() rules that every insertion re-checks,
    // 20+ ms a time), and mid-glide that dropped frame shows as the list jumping.
    // With the hold, the mounts happen as the glide starts, from rest, and the
    // unmounts once it has landed.
    _glideHold = null;
    // performance.now() until which row glides stay off. See LAYOUT_GLIDE_BLOCK_MS.
    _layoutGlideBlockedUntil = 0;
    // romanizationToggled is resizing rows and moves scrollTop itself.
    _holdForRowResize = false;
    // Bloom state (see REFRESHED_GAP_EM / CASCADE_*). The flag
    // is cached because _itemGap runs for every row on every estimate.
    _refreshed = false;
    // Line gap in em of the font size (wideLineGapEm), 0 for the 1cqw gap; cached like _refreshed.
    _gapEm = 0;
    // Font size of a lyrics line, for the wide gap; 0 until one is mounted.
    _gapFontPx = 0;
    // Background Vocal Pop-Out (experiment), cached like _refreshed. While it's on,
    // a background line without GroupActive is collapsed (Mixed.css) and sized 0.
    _bgPop = false;
    // The last scroll made through the retry chain, so it can be re-aimed when a
    // background line above its target folds or opens while it is still moving.
    _lastRetryTarget = null;
    _cascadeRows = /* @__PURE__ */ new Map();
    // scrollTop the ripple is converging on.
    _cascadeScroll = 0;
    _cascadeRAF = null;
    _cascadeLastTs = null;
    // The retry chain in flight was started by a ripple scroll.
    _cascadeChain = false;
    // The credits, provider and song info under the list are plain flow content,
    // so they move with scrollTop alone. They get the last row's ripple offset or
    // the glide's sub-pixel remainder, whichever is running, through `translate`.
    _trailingOffset = 0;
    // Those elements, kept between frames. The observer watches the list's parent for
    // children coming and going, and its pending records are checked on every read, so the
    // cache never lags a change, even one made earlier in the same task.
    _trailingCache = null;
    _trailingObserver = null;
    // Total size at the last layout pass, so the credits can glide when it changes.
    _lastTotalSize = 0;
    setOnNewElementMounted(cb) {
      this._onNewElementMounted = cb;
    }
    _isCollapsedBg(el2) {
      return this._bgPop && el2 != null && el2.classList.contains("bg-line") && !el2.classList.contains("GroupActive");
    }
    // Collapsed background lines take no space, so the gap is set by the first
    // line after them that does.
    _isNextBgLine(index) {
      let i = index + 1;
      while (this._isCollapsedBg(this._allElements[i])) i++;
      const next = this._allElements[i];
      return next != null && next.classList.contains("bg-line");
    }
    _itemGap(index) {
      if (index >= this._allElements.length - 1) return 0;
      if (this._isCollapsedBg(this._allElements[index])) return 0;
      const el2 = this._allElements[index];
      if (el2?.classList.contains("musical-line") && !isOpenInterlude(el2)) return 0;
      const cqw = this._containerWidth / 100;
      if (this._isNextBgLine(index)) return GAP_LINE_TO_BG * cqw;
      if (this._gapEm > 0 && this._gapFontPx > 0) return this._gapFontPx * this._gapEm;
      return GAP_NORMAL * cqw;
    }
    // Reads a mounted lyrics line's font size into _gapFontPx. Costs a style
    // recalc, so it only runs where a layout read follows anyway. True on change.
    _readGapFont() {
      for (const idx of this._mountedIndices) {
        const el2 = this._allElements[idx];
        if (!el2?.isConnected) continue;
        if (el2.classList.contains("musical-line") || el2.classList.contains("bg-line")) continue;
        const px = parseFloat(getComputedStyle(el2).fontSize);
        if (!(px > 0)) continue;
        const changed = Math.abs(px - this._gapFontPx) >= 0.5;
        if (changed) this._gapFontPx = px;
        return changed;
      }
      return false;
    }
    // The renderer style changed: only Bloom ripples.
    _applyRefreshed(next) {
      if (next === this._refreshed) return;
      this._refreshed = next;
      if (this._scrollEl) this._scrollEl.style.overflowAnchor = next ? "none" : "";
      if (!next) this._stopCascade();
    }
    // The line gap changed (renderer style, or Increased Line Spacing). Rows off
    // screen keep their measured height, so it is moved by the change in their gap;
    // otherwise the list would shift as each one next mounts.
    _applyGapEm(next) {
      if (next === this._gapEm) return;
      const v = this._virtualizer;
      const sizes = v ? v.itemSizeCache : void 0;
      const oldGaps = /* @__PURE__ */ new Map();
      if (sizes) {
        for (const idx of sizes.keys()) {
          if (!this._mountedIndices.has(idx)) oldGaps.set(idx, this._itemGap(idx));
        }
      }
      this._gapEm = next;
      if (next > 0) this._readGapFont();
      if (!v || !sizes) return;
      for (const [idx, oldGap] of oldGaps) {
        const size = sizes.get(idx);
        const gap = this._itemGap(idx);
        const delta = gap - oldGap;
        if (size === void 0 || Math.abs(delta) < 0.5) continue;
        v.resizeItem(idx, size + delta);
        const wrapper = this._wrappers[idx];
        if (wrapper) wrapper.style.paddingBottom = `${gap}px`;
      }
      this._blockLayoutGlide(LAYOUT_GLIDE_BLOCK_MS);
      this._remeasureVisible();
    }
    // Background Vocal Pop-Out turned on or off (the experiment, or the refreshed
    // layout it needs). Off-screen background lines and the rows
    // above them keep their measured size, so they are resized here to what they
    // would measure now; otherwise the list would shift as each one next mounts.
    _applyBgPop(next) {
      if (next === this._bgPop) return;
      const v = this._virtualizer;
      const sizes = v ? v.itemSizeCache : void 0;
      const old = /* @__PURE__ */ new Map();
      if (sizes) {
        for (const idx of sizes.keys()) {
          if (this._mountedIndices.has(idx)) continue;
          old.set(idx, {
            gap: this._itemGap(idx),
            collapsed: this._isCollapsedBg(this._allElements[idx])
          });
        }
      }
      this._bgPop = next;
      if (!v || !sizes) return;
      for (const [idx, prev] of old) {
        const size = sizes.get(idx);
        if (size === void 0) continue;
        const collapsed = this._isCollapsedBg(this._allElements[idx]);
        const gap = this._itemGap(idx);
        let target;
        if (collapsed) target = 0;
        else if (prev.collapsed) target = this._estimateSize(idx);
        else target = size + gap - prev.gap;
        if (Math.abs(target - size) < 0.5) continue;
        v.resizeItem(idx, target);
        const wrapper = this._wrappers[idx];
        if (wrapper) wrapper.style.paddingBottom = `${gap}px`;
      }
      this._blockLayoutGlide(LAYOUT_GLIDE_BLOCK_MS);
      this._remeasureVisible();
    }
    // Lyrics Size changed; the new size is already on the page. Rows off screen can't
    // be measured, so their cached text height is scaled instead, which keeps the
    // list's total height and the rows' starts close until each one next mounts.
    lyricsSizeChanged(ratio) {
      const v = this._virtualizer;
      if (!v) return;
      const sizes = v.itemSizeCache;
      const oldGaps = /* @__PURE__ */ new Map();
      if (sizes) {
        for (const idx of sizes.keys()) {
          if (!this._mountedIndices.has(idx)) oldGaps.set(idx, this._itemGap(idx));
        }
      }
      if (this._refreshed) this._readGapFont();
      this._blockLayoutGlide(LAYOUT_GLIDE_BLOCK_MS);
      this._stopSmoothScroll();
      this._stopCascade();
      if (sizes) {
        for (const [idx, oldGap] of oldGaps) {
          const size = sizes.get(idx);
          if (size === void 0) continue;
          const gap = this._itemGap(idx);
          v.resizeItem(idx, (size - oldGap) * ratio + gap);
          const wrapper = this._wrappers[idx];
          if (wrapper) wrapper.style.paddingBottom = `${gap}px`;
        }
      }
      this._remeasureVisible();
    }
    // Height a shown romanized row adds to its line, per kind of line, read from
    // mounted lines. The shortest one, so a row that wraps isn't taken for all.
    // Null when no mounted line has a row showing.
    _sampleRomanizedRows() {
      const out = /* @__PURE__ */ new Map();
      for (const idx of this._mountedIndices) {
        const row = this._allElements[idx]?.querySelector(":scope > .RomanizedRow");
        if (!row?.isConnected) continue;
        const height = row.offsetHeight;
        if (height <= 0) continue;
        const style = getComputedStyle(row);
        const total = height + (parseFloat(style.marginTop) || 0) + (parseFloat(style.marginBottom) || 0);
        const kind = romanizedRowKind(row);
        const prev = out.get(kind);
        if (prev === void 0 || total < prev) out.set(kind, total);
      }
      return out.size > 0 ? out : null;
    }
    // The line to hold still while rows change height: the one being sung while
    // it's on screen, else the one the list last scrolled to, else the one at the
    // middle of the view.
    _holdAnchor(v) {
      const scrollEl = this._scrollEl;
      if (!scrollEl || !this._virtualContainer) return null;
      const top = scrollEl.getBoundingClientRect().top - this._virtualContainer.getBoundingClientRect().top;
      const bottom = top + scrollEl.clientHeight;
      const middle = (top + bottom) / 2;
      const inView = (idx) => {
        const item = v.measurementsCache[idx];
        return !!item && this._mountedIndices.has(idx) && item.end > top && item.start < bottom;
      };
      let atMiddle = null;
      for (const idx of [...this._mountedIndices].sort((a, b) => a - b)) {
        const el2 = this._allElements[idx];
        if (el2?.classList.contains("Active") && !el2.classList.contains("bg-line") && inView(idx)) {
          return idx;
        }
        const item = v.measurementsCache[idx];
        if (atMiddle === null && item && item.end > middle) atMiddle = idx;
      }
      const target = this._lastRetryTarget?.index;
      if (target !== void 0 && inView(target)) return target;
      return atMiddle;
    }
    // Romanization under each line was shown or hidden; `flip` switches the page
    // class. Every row's size is set in one pass: mounted rows are measured, and
    // rows off screen, which can't be, are moved by a row's sampled height. The
    // scroll moves by the change above the anchor line, so that line holds still,
    // and the rows on screen glide from where they were to their new places
    // while each row slides out or fades, as a background vocal opens.
    romanizationToggled(flip) {
      const v = this._virtualizer;
      const scrollEl = this._scrollEl;
      if (!v || !scrollEl || !this._virtualContainer) {
        flip();
        return;
      }
      const before = this._sampleRomanizedRows();
      const anchor2 = this._holdAnchor(v);
      flip();
      const after = this._sampleRomanizedRows();
      const sample = after ?? before;
      const sign = after ? 1 : -1;
      const sizes = v.itemSizeCache;
      const resized = [];
      let shift = 0;
      const add = (idx, size, prev) => {
        if (Math.abs(size - prev) < 0.5) return;
        resized.push([idx, size]);
        if (anchor2 !== null && idx < anchor2) shift += size - prev;
      };
      const mounted = [];
      for (const idx of this._mountedIndices) {
        const wrapper = this._wrappers[idx];
        if (!wrapper?.isConnected) continue;
        mounted.push(wrapper);
        const prev = sizes?.get(idx);
        if (prev !== void 0) add(idx, this._measureHeight(wrapper), prev);
      }
      if (sample && sizes) {
        for (const [idx, prev] of sizes) {
          if (this._mountedIndices.has(idx)) continue;
          const el2 = this._allElements[idx];
          if (!el2 || this._isCollapsedBg(el2)) continue;
          const row = el2.querySelector(":scope > .RomanizedRow");
          if (!row) continue;
          const height = sample.get(romanizedRowKind(row)) ?? sample.get("lead") ?? sample.values().next().value ?? 0;
          if (height > 0) add(idx, Math.max(0, prev + sign * height), prev);
        }
      }
      if (resized.length === 0) return;
      this._holdForRowResize = true;
      try {
        for (const [idx, size] of resized) v.resizeItem(idx, size);
      } finally {
        this._holdForRowResize = false;
      }
      if (Math.abs(shift) >= 0.5) {
        this._stopSmoothScroll();
        this._stopCascade();
        const seen = mounted.map((wrapper) => new DOMMatrixReadOnly(getComputedStyle(wrapper).transform).m42);
        const from = scrollEl.scrollTop;
        this._virtualContainer.style.height = `${v.getTotalSize()}px`;
        scrollEl.scrollTo({ top: from + shift, behavior: "instant" });
        v.scrollOffset = scrollEl.scrollTop;
        const moved = scrollEl.scrollTop - from;
        mounted.forEach((wrapper, i) => {
          wrapper.style.transition = "";
          wrapper.dataset.glide = "";
          wrapper.style.transform = `translateY(${seen[i] + moved}px)`;
        });
        this._lastTotalSize += moved;
        void this._virtualContainer.offsetHeight;
      }
      this._changeQueued = false;
      this._onVirtualizerChange(v);
    }
    // Rows whose classes changed: each one's gap is set again, and a background
    // line folding or opening also changes the gap of the rows above it, back to
    // its lead line. Mounted rows are re-measured. The animator flags background
    // lines whether they're mounted or not, so a row can also change while
    // unmounted; it can't be measured then, so its cached size is set to what it
    // would measure now. Otherwise the rows below keep the old space until it
    // mounts again, and the list shifts at that point.
    _rowsChanged(v, indices) {
      const sizeOf = (i) => v.itemSizeCache?.get(i);
      let bgFirst = Infinity;
      if (this._bgPop) {
        for (const index of indices) {
          if (index < bgFirst && this._allElements[index]?.classList.contains("bg-line")) bgFirst = index;
        }
      }
      const toMeasure = [];
      const resized = [];
      let firstMounted = null;
      const resize = (index, size) => {
        const prev = sizeOf(index);
        if (prev === void 0 || Math.abs(size - prev) < 0.5) return;
        resized.push({ index, prev });
        firstMounted ??= this._mountedIndices.size > 0 ? Math.min(...this._mountedIndices) : -1;
        if (index < firstMounted && !this.moving) this._blockLayoutGlide(LAYOUT_GLIDE_BLOCK_MS);
        v.resizeItem(index, size);
      };
      const repad = (index) => {
        const wrapper = this._wrappers[index];
        if (!wrapper) return;
        const gap = this._itemGap(index);
        const prev = parseFloat(wrapper.style.paddingBottom) || 0;
        if (Math.abs(gap - prev) < 0.5) return;
        wrapper.style.paddingBottom = `${gap}px`;
        if (wrapper.isConnected) {
          if (!toMeasure.includes(wrapper)) toMeasure.push(wrapper);
          return;
        }
        const size = sizeOf(index);
        if (size !== void 0) resize(index, size + gap - prev);
      };
      for (const index of indices) {
        const isBg = this._bgPop && !!this._allElements[index]?.classList.contains("bg-line");
        const wrapper = this._wrappers[index];
        if (isBg && !wrapper?.isConnected) {
          if (wrapper) wrapper.style.paddingBottom = `${this._itemGap(index)}px`;
          resize(index, this._estimateSize(index));
        } else {
          repad(index);
        }
        if (!isBg) continue;
        for (let i = index - 1; i >= 0; i--) {
          repad(i);
          if (!this._allElements[i]?.classList.contains("bg-line")) break;
        }
      }
      const target = bgFirst < Infinity ? this._lastRetryTarget : null;
      const above = target ? toMeasure.map((w) => Number(w.dataset.index)).filter((i) => i < target.index) : [];
      const before = above.map((i) => sizeOf(i) ?? 0);
      this._measureBatch(v, toMeasure, bgFirst < Infinity);
      if (target && bgFirst < target.index && this._smoothRAF === null && this._retryMotion()) {
        let moved = 0;
        above.forEach((i, k) => moved += (sizeOf(i) ?? 0) - before[k]);
        for (const { index, prev } of resized) {
          if (index < target.index) moved += (sizeOf(index) ?? prev) - prev;
        }
        if (Math.abs(moved) >= 1) this._reaimNextFrame(v, target);
      }
      if (toMeasure.length > 0 && this._resizeRAF === null) {
        this._resizeRAF = requestAnimationFrame(() => {
          this._resizeRAF = null;
          if (this._virtualizer === v) {
            virtualizerLogger.debug("Class mutation scheduled virtualizer update");
            v._willUpdate();
          }
        });
      }
    }
    // Background lines the animator folded or opened while they were unmounted,
    // which the class observer can't see.
    detachedRowsChanged(lines) {
      const v = this._virtualizer;
      if (!v) return;
      const indices = [];
      for (const el2 of lines) {
        const index = this._indexByElement.get(el2);
        if (index !== void 0) indices.push(index);
      }
      if (indices.length > 0) this._rowsChanged(v, indices);
    }
    /** Whether a scroll, glide or ripple the list made itself is still moving. */
    get moving() {
      return this._smoothRAF !== null || this._retryMotion();
    }
    // A retry-chain scroll still moving: converging, rippling, or, with Smooth
    // Scrolling off, the browser's own smooth scroll still under way. The user
    // scrolling clears _lastRetryTarget, so their scroll never counts.
    _retryMotion() {
      return this._converging || this._cascadeRows.size > 0 || this._lastRetryTarget !== null && this._virtualizer?.isScrolling === true;
    }
    get refreshedLayout() {
      return this._refreshed;
    }
    // The rows to mount. TanStack takes scrollTop as the lines' own offset, so its
    // window starts below the real one by the scroll element's top padding: the
    // rows in that band are reached here, by size. Its overscan also counts rows,
    // and folded background lines take none of the space it is there to cover, so
    // only rows with a height count towards it.
    _rangeExtractor = (range) => {
      const m = this._virtualizer?.measurementsCache;
      let start2 = range.startIndex;
      if (m) {
        let above = this._containerOffset >= 0 ? this._containerOffset : this._containerHeight / 2;
        while (start2 > 0 && above > 0) above -= m[--start2]?.size ?? 0;
        for (let left = range.overscan; start2 > 0 && left > 0; ) {
          if ((m[--start2]?.size ?? 0) >= 1) left--;
        }
      } else {
        start2 = Math.max(0, start2 - range.overscan);
      }
      const end = Math.min(range.count - 1, range.endIndex + range.overscan);
      const out = [];
      for (let i = start2; i <= end; i++) out.push(i);
      return out;
    };
    _estimateSize = (index) => {
      const el2 = this._allElements[index];
      let h;
      if (!el2) h = ESTIMATE.default;
      else if (el2.classList.contains("musical-line")) {
        h = isOpenInterlude(el2) ? ESTIMATE.default : ESTIMATE["musical-line"];
      } else if (el2.classList.contains("bg-line")) h = this._isCollapsedBg(el2) ? 0 : ESTIMATE["bg-line"];
      else h = ESTIMATE.default;
      return h * $lyricsSize.get() / 100 + this._itemGap(index);
    };
    // offsetHeight is the most reliable measurement: it reflects the true rendered
    // layout height and is unaffected by translateY, scrollTop, or paint clipping.
    _measureHeight(el2) {
      return el2.offsetHeight;
    }
    _remeasureVisible() {
      const v = this._virtualizer;
      if (!v) return;
      virtualizerLogger.debug("Remeasure pass started", {
        mountedCount: this._mountedIndices.size,
        containerWidth: this._containerWidth
      });
      if (this._gapEm > 0) this._readGapFont();
      const toMeasure = [];
      for (const idx of this._mountedIndices) {
        const wrapper = this._wrappers[idx];
        if (!wrapper?.isConnected) continue;
        const gap = this._itemGap(idx);
        const prevPad = parseFloat(wrapper.style.paddingBottom) || 0;
        if (Math.abs(prevPad - gap) >= 0.5) {
          wrapper.style.paddingBottom = `${gap}px`;
        }
        toMeasure.push(wrapper);
      }
      this._measureBatch(v, toMeasure);
      if (toMeasure.length > 0) {
        virtualizerLogger.debug("Remeasure pass updated virtualizer layout");
        v._willUpdate();
      } else {
        virtualizerLogger.debug("Remeasure pass completed with no changes");
      }
    }
    remeasure() {
      this._remeasureVisible();
    }
    // Push the live viewport size into TanStack's cached scrollRect when it has gone
    // stale. TanStack writes scrollRect only from observeElementRect's ResizeObserver,
    // which has no zero-guard: while hidden/occluded (Wayland) it caches a 0×0 rect and
    // does not reliably re-fire on restore, so scrollRect stays {0,0} → getSize() 0 →
    // calculateRange() null → the whole list unmounts and never comes back until a manual
    // scroll. Nothing else repairs this, so we write the real size here; offsetWidth/Height
    // matches TanStack's getRect() basis so we don't thrash its RO. Returns true on change.
    _syncScrollRect() {
      const v = this._virtualizer;
      const el2 = this._scrollEl;
      if (!v || !el2 || document.hidden) return false;
      const w = Math.round(el2.offsetWidth);
      const h = Math.round(el2.offsetHeight);
      if (w === 0 || h === 0) return false;
      const r = v.scrollRect;
      if (!r || Math.abs(r.width - w) >= 1 || Math.abs(r.height - h) >= 1) {
        v.scrollRect = { width: w, height: h };
        if (v.scrollOffset == null || Math.abs(v.scrollOffset - el2.scrollTop) >= 1) {
          v.scrollOffset = el2.scrollTop;
        }
        return true;
      }
      return false;
    }
    // Time-based fallback that self-heals layout drift the reactive observers miss.
    // ResizeObserver notifications can be coalesced/dropped/delivered as a transient
    // 0×0 size (Wayland, CPU lag, fast resizes), so the settle callback never lands and
    // the list stays wedged (stale width or measurements) until a scroll fires
    // _remeasureVisible(). This runs on a low-frequency Maid interval, does read-only
    // layout queries, and only runs the same recovery when it finds drift — returning
    // after the first acting branch to keep steady state at one reflow per tick.
    _selfHealCheck = () => {
      const v = this._virtualizer;
      const el2 = this._scrollEl;
      if (!v || !el2) return;
      if (document.hidden) return;
      const clientWidth = el2.clientWidth;
      if (clientWidth === 0) return;
      const clientHeight = el2.clientHeight;
      if (this._syncScrollRect()) {
        virtualizerLogger.debug("Self-heal: refreshed stale TanStack scrollRect");
        this._onVirtualizerChange(v);
        return;
      }
      if (Math.abs(clientWidth - this._containerWidth) >= 1) {
        virtualizerLogger.debug("Self-heal: width drift detected", {
          previous: this._containerWidth,
          current: clientWidth
        });
        this._containerWidth = clientWidth;
        this._containerHeight = clientHeight;
        this._blockLayoutGlide(LAYOUT_GLIDE_BLOCK_MS);
        this._smoothGeometry = null;
        if (this._spacer) this._spacer.style.height = `${clientHeight / 2}px`;
        this._remeasureVisible();
        v._willUpdate();
        return;
      }
      if (Math.abs(clientHeight - this._containerHeight) >= 1) {
        virtualizerLogger.debug("Self-heal: height drift detected", {
          previous: this._containerHeight,
          current: clientHeight
        });
        this._containerHeight = clientHeight;
        this._smoothGeometry = null;
        if (this._spacer) this._spacer.style.height = `${clientHeight / 2}px`;
        v._willUpdate();
        return;
      }
      for (const idx of this._mountedIndices) {
        const wrapper = this._wrappers[idx];
        if (!wrapper?.isConnected) continue;
        const cached = v.measurementsCache[idx]?.size;
        if (cached === void 0) continue;
        if (Math.abs(wrapper.offsetHeight - cached) >= 1) {
          virtualizerLogger.debug("Self-heal: measurement drift detected", {
            index: idx,
            cached,
            measured: wrapper.offsetHeight
          });
          this._remeasureVisible();
          v._willUpdate();
          return;
        }
      }
    };
    _onScrollEnd = () => {
      if (this._smoothRAF !== null) return;
      if (this._scrollEndTimer !== null) {
        clearTimeout(this._scrollEndTimer);
        this._scrollEndTimer = null;
      }
      this._remeasureVisible();
    };
    _onScrollDebounced = () => {
      if (this._smoothRAF !== null) return;
      if (this._scrollEndTimer !== null) clearTimeout(this._scrollEndTimer);
      this._scrollEndTimer = setTimeout(() => {
        this._scrollEndTimer = null;
        this._remeasureVisible();
      }, 200);
    };
    init(scrollEl, virtualContainer, lineElements) {
      virtualizerLogger.info("Initializing lyrics virtualizer", {
        lineCount: lineElements.length,
        scrollClientHeight: scrollEl.clientHeight,
        scrollClientWidth: scrollEl.clientWidth
      });
      this.destroy();
      this._maid = new Maid();
      this._maid.Give(() => {
        if (this._scrollEndTimer !== null) {
          clearTimeout(this._scrollEndTimer);
          this._scrollEndTimer = null;
        }
        if (this._resizeRAF !== null) {
          cancelAnimationFrame(this._resizeRAF);
          this._resizeRAF = null;
        }
      });
      this._allElements = lineElements;
      this._indexByElement = new Map(lineElements.map((el2, i) => [el2, i]));
      this._wrappers = new Array(lineElements.length).fill(null);
      this._virtualContainer = virtualContainer;
      this._scrollEl = scrollEl;
      this._trailingCache = null;
      const listParent = virtualContainer.parentElement;
      if (listParent) {
        this._trailingObserver = this._maid.Give(
          new MutationObserver(() => {
            this._trailingCache = null;
          })
        );
        this._trailingObserver.observe(listParent, { childList: true });
      }
      this._refreshed = isRefreshedSimpleLyrics();
      this._gapEm = wideLineGapEm();
      this._bgPop = isBgPopActive();
      if (this._refreshed) scrollEl.style.overflowAnchor = "none";
      const containerWidth = scrollEl.clientWidth || virtualContainer.clientWidth || 0;
      this._containerWidth = containerWidth;
      this._containerHeight = scrollEl.clientHeight;
      virtualizerLogger.debug("Initial container width resolved", containerWidth);
      this._resizeObserver = this._maid.Give(new ResizeObserver((entries) => {
        const v = this._virtualizer;
        if (!v) return;
        if (this._scrollEl && this._scrollEl.clientWidth === 0) {
          virtualizerLogger.debug("Skipping resize measure: container width is zero");
          return;
        }
        const toMeasure = [];
        for (const entry of entries) {
          const el2 = entry.target;
          if (!el2.isConnected) continue;
          if (el2.getAttribute("data-index") === null) continue;
          toMeasure.push(el2);
        }
        const target = this._smoothRAF === null ? this._lastRetryTarget : null;
        const above = target ? toMeasure.filter((w) => Number(w.dataset.index) < target.index) : [];
        const sizes = v.itemSizeCache;
        let moved = 0;
        for (const w of above) {
          const cached = sizes?.get(Number(w.dataset.index));
          if (cached !== void 0) moved += this._measureHeight(w) - cached;
        }
        if (!target || Math.abs(moved) < 1 || !this._scrollEl) {
          this._measureBatch(v, toMeasure);
        } else {
          this._blockLayoutGlide(LAYOUT_GLIDE_BLOCK_MS);
          this._measureBatch(v, above, true);
          this._measureBatch(v, toMeasure.filter((w) => !above.includes(w)));
          virtualizerLogger.debug("Re-aiming after rows above the target resized", { moved, index: target.index });
          this._flushQueuedChange(v);
          if (this._scrollVerifyRAF !== null) cancelAnimationFrame(this._scrollVerifyRAF);
          this._scrollVerifyRAF = null;
          this._setConverging(true);
          this._scrollToIndexWithRetry(
            target.index,
            target.align,
            target.instant,
            target.padding,
            1,
            this._scrollEl.scrollTop
          );
        }
        if (toMeasure.length > 0 && this._resizeRAF === null) {
          this._resizeRAF = requestAnimationFrame(() => {
            this._resizeRAF = null;
            if (this._virtualizer === v) {
              virtualizerLogger.debug("ResizeObserver scheduled virtualizer update");
              v._willUpdate();
            }
          });
        }
      }));
      this._classObserver = this._maid.Give(new MutationObserver((mutations) => {
        const v = this._virtualizer;
        if (!v) return;
        const indices = [];
        for (const mutation of mutations) {
          const index = this._indexByElement.get(mutation.target);
          if (index !== void 0) indices.push(index);
        }
        this._rowsChanged(v, indices);
      }));
      this._classObserver.observe(virtualContainer, {
        subtree: true,
        attributes: true,
        attributeFilter: ["class"]
      });
      this._virtualizer = new Virtualizer({
        count: lineElements.length,
        getScrollElement: () => scrollEl,
        estimateSize: this._estimateSize,
        overscan: OVERSCAN,
        rangeExtractor: this._rangeExtractor,
        gap: 0,
        scrollToFn: elementScroll,
        observeElementRect,
        observeElementOffset,
        onChange: (v) => this._queueChange(v),
        measureElement: this._measureHeight
      });
      this._virtualizer.shouldAdjustScrollPositionOnItemSizeChange = this._shouldAdjustScroll;
      this._maid.Give(
        $smoothScrolling.listen((enabled) => {
          if (!enabled) this._handOffSmoothScroll();
        })
      );
      const syncLayout2 = () => {
        this._applyGapEm(wideLineGapEm());
        this._applyRefreshed(isRefreshedSimpleLyrics());
        this._applyBgPop(isBgPopActive());
      };
      this._maid.Give($rendererVisualStyle.listen(syncLayout2));
      this._maid.Give($experiment("backgroundLinePop").listen(syncLayout2));
      this._maid.Give($experiment("springLineSpacing").listen(syncLayout2));
      this._blockLayoutGlide(LAYOUT_GLIDE_BLOCK_INIT_MS);
      scrollEl.scrollTop = 0;
      virtualizerLogger.debug("Scroll position reset to top during init");
      this._virtualizer._willUpdate();
      this._flushQueuedChange(this._virtualizer);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          const v = this._virtualizer;
          if (!v || !this._scrollEl) return;
          const settled = this._scrollEl.clientWidth;
          if (settled > 0 && Math.abs(settled - this._containerWidth) >= 1) {
            virtualizerLogger.debug("Post-init width settled to new value", {
              previous: this._containerWidth,
              settled
            });
            this._containerWidth = settled;
            this._remeasureVisible();
          }
          this._syncScrollRect();
          this._onVirtualizerChange(v);
        });
      });
      scrollEl.addEventListener("scrollend", this._onScrollEnd, { passive: true });
      scrollEl.addEventListener("scroll", this._onScrollDebounced, { passive: true });
      this._maid.Give(() => {
        this._scrollEl?.removeEventListener("scrollend", this._onScrollEnd);
        this._scrollEl?.removeEventListener("scroll", this._onScrollDebounced);
      });
      const intentRoot = scrollEl.closest("[data-simplebar]") ?? scrollEl;
      this._scrollbarRoot = intentRoot;
      for (const type of ["wheel", "touchstart", "keydown"]) {
        scrollEl.addEventListener(type, this._onUserScrollIntent, { passive: true });
      }
      intentRoot.addEventListener("pointerdown", this._onUserScrollIntent, { passive: true });
      this._maid.Give(() => {
        for (const type of ["wheel", "touchstart", "keydown"]) {
          scrollEl.removeEventListener(type, this._onUserScrollIntent);
        }
        intentRoot.removeEventListener("pointerdown", this._onUserScrollIntent);
      });
      const spacer = document.createElement("div");
      spacer.style.flexShrink = "0";
      spacer.style.pointerEvents = "none";
      spacer.setAttribute("aria-hidden", "true");
      spacer.style.height = `${scrollEl.clientHeight / 2}px`;
      scrollEl.appendChild(spacer);
      this._spacer = spacer;
      this._maid.Give(() => spacer.parentElement?.removeChild(spacer));
      this._widthObserver = this._maid.Give(new ResizeObserver(() => {
        const v = this._virtualizer;
        const el2 = this._scrollEl;
        if (!v || !el2) return;
        const newWidth = el2.clientWidth;
        if (newWidth === 0) {
          virtualizerLogger.debug("Ignoring width change to 0 (likely minimized)");
          return;
        }
        this._smoothGeometry = null;
        if (this._spacer) this._spacer.style.height = `${el2.clientHeight / 2}px`;
        if (Math.abs(newWidth - this._containerWidth) < 1) {
          if (Math.abs(el2.clientHeight - this._containerHeight) >= 1) {
            virtualizerLogger.debug("Container height changed (width stable)", {
              previous: this._containerHeight,
              next: el2.clientHeight
            });
            this._containerHeight = el2.clientHeight;
            this._blockLayoutGlide(LAYOUT_GLIDE_BLOCK_MS);
            v._willUpdate();
          }
          return;
        }
        this._blockLayoutGlide(LAYOUT_GLIDE_BLOCK_MS);
        virtualizerLogger.info("Container width changed", {
          previous: this._containerWidth,
          next: newWidth
        });
        this._containerWidth = newWidth;
        this._containerHeight = el2.clientHeight;
        if (this._resizeDebounceTimer !== null) {
          clearTimeout(this._resizeDebounceTimer);
        }
        this._resizeDebounceTimer = setTimeout(() => {
          this._resizeDebounceTimer = null;
          virtualizerLogger.debug("Applying debounced resize remeasure");
          this._remeasureVisible();
          v._willUpdate();
        }, 150);
      }));
      this._widthObserver.observe(scrollEl);
      const healInterval = setInterval(this._selfHealCheck, 250);
      this._maid.Give(() => clearInterval(healInterval));
      const _handleVisibilityRestore = () => {
        if (document.hidden) return;
        this._blockLayoutGlide(LAYOUT_GLIDE_BLOCK_MS);
        virtualizerLogger.debug("Visibility restored; forcing remeasure cycle");
        requestAnimationFrame(() => {
          const v = this._virtualizer;
          if (!v || !this._scrollEl) return;
          const w = this._scrollEl.clientWidth;
          if (w > 0 && Math.abs(w - this._containerWidth) >= 0.5) {
            this._containerWidth = w;
          }
          this._syncScrollRect();
          this._remeasureVisible();
          this._onVirtualizerChange(v);
        });
      };
      document.addEventListener("visibilitychange", _handleVisibilityRestore);
      this._maid.Give(
        () => document.removeEventListener("visibilitychange", _handleVisibilityRestore)
      );
    }
    // Get or create the positioning wrapper for the given index.
    _getOrCreateWrapper(index) {
      let wrapper = this._wrappers[index];
      if (!wrapper) {
        wrapper = document.createElement("div");
        wrapper.setAttribute("data-index", String(index));
        wrapper.style.position = "absolute";
        wrapper.style.left = "0";
        wrapper.style.width = "100%";
        wrapper.style.willChange = "transform";
        wrapper.style.paddingBottom = `${this._itemGap(index)}px`;
        this._wrappers[index] = wrapper;
        const el2 = this._allElements[index];
        if (el2) {
          el2.style.position = "";
          el2.style.transform = "";
          el2.style.left = "";
          el2.style.width = "100%";
          wrapper.appendChild(el2);
        }
      }
      return wrapper;
    }
    // TanStack notifies once per resized item, and its ResizeObserver resizes items
    // one at a time: running the mount pass on each notify forced a layout per line.
    // Coalesce to one pass per task; the microtask still lands before paint.
    _queueChange(v) {
      if (this._inOnChange) {
        this._onChangePending = true;
        return;
      }
      if (this._changeQueued) return;
      this._changeQueued = true;
      queueMicrotask(() => this._flushQueuedChange(v));
    }
    // Run a queued pass now. Needed right after our own DOM insertions: Spicetify's
    // wrapper rescans the page once per mutation delivery, so mounting in a later
    // microtask would cost a second full scan.
    _flushQueuedChange(v) {
      if (!this._changeQueued) return;
      this._changeQueued = false;
      this._onVirtualizerChange(v);
    }
    // measureElement can synchronously re-enter onChange, whose DOM writes would
    // force a fresh layout for every following read. Hold onChange until the batch
    // is measured, then run it once.
    // `force` writes the sizes even while the list is scrolling, when TanStack's
    // measureElement holds them back until the scroll has been still for a moment.
    _measureBatch(v, wrappers, force = false) {
      const measure = (wrapper) => {
        if (!force) v.measureElement(wrapper);
        else if (wrapper.isConnected) v.resizeItem(Number(wrapper.dataset.index), this._measureHeight(wrapper));
      };
      if (this._inOnChange) {
        for (const wrapper of wrappers) measure(wrapper);
        return;
      }
      this._inOnChange = true;
      try {
        for (const wrapper of wrappers) measure(wrapper);
      } finally {
        this._inOnChange = false;
      }
      if (this._onChangePending) {
        this._onChangePending = false;
        this._onVirtualizerChange(v);
      }
    }
    _onVirtualizerChange(v) {
      if (v !== this._virtualizer) return;
      if (!this._virtualContainer) return;
      if (this._inOnChange) {
        this._onChangePending = true;
        return;
      }
      this._inOnChange = true;
      try {
        do {
          this._onChangePending = false;
          this._doOnVirtualizerChange(v);
        } while (this._onChangePending && this._virtualizer === v);
      } finally {
        this._inOnChange = false;
      }
    }
    _doOnVirtualizerChange(v) {
      if (!this._virtualContainer) return;
      const totalSize = v.getTotalSize();
      this._virtualContainer.style.height = `${totalSize}px`;
      const sizeDelta = totalSize - this._lastTotalSize;
      if (this._lastTotalSize > 0 && Math.abs(sizeDelta) >= 0.5 && this._mountedIndices.has(this._allElements.length - 1) && this._layoutGlideEnabled()) {
        this._glideTrailing(sizeDelta);
      }
      this._lastTotalSize = totalSize;
      const items = v.getVirtualItems();
      const nextVisible = new Set(items.map((i) => i.index));
      const firstVisible = items[0]?.index ?? -1;
      const lastVisible = items[items.length - 1]?.index ?? -1;
      const signature = `${firstVisible}:${lastVisible}:${items.length}:${totalSize}`;
      if (signature !== this._lastVirtualWindowSignature) {
        this._lastVirtualWindowSignature = signature;
        virtualizerLogger.debug("Visible window updated", {
          firstVisible,
          lastVisible,
          visibleCount: items.length,
          totalSize
        });
      }
      const hold = this._glideHold;
      const rendered = hold ? [
        ...items,
        ...[...hold].filter((idx) => !nextVisible.has(idx) && v.measurementsCache[idx]).map((idx) => v.measurementsCache[idx])
      ] : items;
      const toUnmount = [];
      for (const idx of this._mountedIndices) {
        if (!nextVisible.has(idx) && !hold?.has(idx)) toUnmount.push(idx);
      }
      const unmountWrappers = [];
      for (const idx of toUnmount) {
        const wrapper = this._wrappers[idx];
        if (wrapper) {
          const gap = this._itemGap(idx);
          const prevPad = parseFloat(wrapper.style.paddingBottom) || 0;
          if (Math.abs(prevPad - gap) >= 0.5) {
            wrapper.style.paddingBottom = `${gap}px`;
          }
          unmountWrappers.push(wrapper);
          if (this._cascadeRows.delete(idx)) {
            wrapper.style.translate = "";
            if (idx === this._allElements.length - 1) this._setTrailingOffset(0);
          }
        }
        this._mountedIndices.delete(idx);
      }
      for (const wrapper of unmountWrappers) v.measureElement(wrapper);
      for (const wrapper of unmountWrappers) {
        this._resizeObserver?.unobserve(wrapper);
        wrapper.parentElement?.removeChild(wrapper);
      }
      if (unmountWrappers.length > 0 && this._resizeRAF === null) {
        this._resizeRAF = requestAnimationFrame(() => {
          this._resizeRAF = null;
          if (this._virtualizer === v) {
            virtualizerLogger.debug("Unmount pass scheduled virtualizer update");
            v._willUpdate();
          }
        });
      }
      const toMeasure = [];
      let mountedAny = false;
      const glide = this._layoutGlideEnabled();
      for (const item of rendered) {
        const wrapper = this._getOrCreateWrapper(item.index);
        const gap = this._itemGap(item.index);
        const prevPad = parseFloat(wrapper.style.paddingBottom) || 0;
        const gapChanged = Math.abs(prevPad - gap) >= 0.5;
        if (gapChanged) {
          wrapper.style.paddingBottom = `${gap}px`;
        }
        const wantGlide = glide && this._mountedIndices.has(item.index);
        if (wrapper.dataset.glide === "1" !== wantGlide) {
          wrapper.style.transition = wantGlide ? LAYOUT_GLIDE_TRANSITION : "";
          wrapper.dataset.glide = wantGlide ? "1" : "";
        }
        wrapper.style.transform = `translateY(${Math.round(item.start)}px)`;
        if (!this._mountedIndices.has(item.index)) {
          this._virtualContainer.appendChild(wrapper);
          this._mountedIndices.add(item.index);
          this._resizeObserver?.observe(wrapper);
          toMeasure.push(wrapper);
          mountedAny = true;
          if (this._cascadeRows.size > 0) this._joinCascade(item.index);
        } else if (gapChanged) {
          toMeasure.push(wrapper);
        }
      }
      if (mountedAny && this._gapEm > 0 && this._gapFontPx === 0 && this._readGapFont()) {
        for (const item of rendered) {
          const wrapper = this._wrappers[item.index];
          if (!wrapper) continue;
          wrapper.style.paddingBottom = `${this._itemGap(item.index)}px`;
          if (!toMeasure.includes(wrapper)) toMeasure.push(wrapper);
        }
      }
      for (const wrapper of toMeasure) v.measureElement(wrapper);
      if (mountedAny) this._onNewElementMounted?.();
      const didMeasure = toMeasure.length > 0;
      if (didMeasure && this._resizeRAF === null) {
        this._resizeRAF = requestAnimationFrame(() => {
          this._resizeRAF = null;
          if (this._virtualizer === v) {
            virtualizerLogger.debug("Mount pass scheduled virtualizer update");
            v._willUpdate();
          }
        });
      }
    }
    _trailingElements() {
      if (this._trailingObserver?.takeRecords().length) this._trailingCache = null;
      if (this._trailingCache) return this._trailingCache;
      const out = [];
      let el2 = this._virtualContainer?.nextElementSibling;
      while (el2) {
        if (el2 !== this._spacer) out.push(el2);
        el2 = el2.nextElementSibling;
      }
      if (this._trailingObserver) this._trailingCache = out;
      return out;
    }
    _setTrailingOffset(offset2) {
      if (Math.abs(offset2 - this._trailingOffset) < 0.01 && offset2 !== 0) return;
      if (offset2 === 0 && this._trailingOffset === 0) return;
      this._trailingOffset = offset2;
      const value = offset2 === 0 ? "" : `0 ${offset2.toFixed(2)}px`;
      for (const el2 of this._trailingElements()) el2.style.translate = value;
    }
    // The list grew or shrank by `delta` while its rows glide to their new places:
    // start the credits where they were and glide them along with the last row.
    // Additive, so a glide started mid-glide stacks instead of jumping.
    _glideTrailing(delta) {
      for (const el2 of this._trailingElements()) {
        el2.animate(
          [{ transform: `translateY(${-delta}px)` }, { transform: "translateY(0)" }],
          { duration: LAYOUT_GLIDE_MS, easing: LAYOUT_GLIDE_EASING, composite: "add" }
        );
      }
    }
    /**
     * How much a "•••" interlude line right above `index` will give up. Once the
     * line after it starts the interlude collapses to nothing, but a scroll to
     * that line often starts first (Early Scroll, the ripple, Smooth Scrolling).
     * Aimed at the line's current place, it would end up this far above centre
     * when the collapse lands, so the scroll aims where the line is going.
     */
    _collapsingAbove(v, index) {
      if (!this._allElements[index - 1]?.classList.contains("musical-line")) return 0;
      const above = v.measurementsCache[index - 1];
      return above ? above.size : 0;
    }
    getVirtualizer() {
      return this._virtualizer;
    }
    /**
     * The scrollTop that centres a point `position` lines into the list. It can fall between
     * lines: 2.5 is halfway from line 2's middle to line 3's.
     */
    centerScrollTopAt(position) {
      const v = this._virtualizer;
      const scrollEl = v?.scrollElement;
      const count = this._allElements.length;
      if (!v || !scrollEl || !this._virtualContainer || !count || !scrollEl.clientHeight) return null;
      const clamped = Math.min(Math.max(position, 0), count - 1);
      const index = Math.floor(clamped);
      const a = this._getItemRect(v, index);
      const b = this._getItemRect(v, Math.min(index + 1, count - 1));
      const fraction = clamped - index;
      const middle = (a.start + a.size / 2) * (1 - fraction) + (b.start + b.size / 2) * fraction;
      const containerOffset = this._virtualContainer.getBoundingClientRect().top - scrollEl.getBoundingClientRect().top + scrollEl.scrollTop + this._smoothFraction;
      return Math.max(0, containerOffset + middle - scrollEl.clientHeight / 2);
    }
    /**
     * Puts the list at a scroll position between device pixels: scrollTop takes the whole
     * steps and the remainder rides on the same translate the smooth scroll uses, so slow
     * movement glides instead of ticking a step at a time. Returns where the list now is.
     */
    setScrollPosition(position) {
      const v = this._virtualizer;
      const scrollEl = v?.scrollElement;
      if (!v || !scrollEl) return null;
      const step = scrollStep(scrollEl);
      const maxScroll = Math.max(0, scrollEl.scrollHeight - scrollEl.clientHeight);
      const clamped = Math.min(Math.max(position, 0), maxScroll);
      const whole = Math.min(Math.round(clamped / step) * step, Math.floor(maxScroll / step + 1e-6) * step);
      if (Math.abs(scrollEl.scrollTop - whole) > step / 2) {
        scrollEl.scrollTo({ top: whole, behavior: "instant" });
        v.scrollOffset = whole;
        this._onVirtualizerChange(v);
      }
      this._setSmoothFraction(clamped - whole);
      return clamped;
    }
    /** Drops the sub-pixel offset left by setScrollPosition, so the list sits on scrollTop. */
    clearScrollFraction() {
      if (this._smoothRAF === null) this._setSmoothFraction(0);
    }
    /**
     * Scroll the virtualizer to center (or align) a specific line index.
     *
     * Bypasses TanStack's scrollToIndex() (its offset ignores the scroll
     * container's margin-top). We read item.start/size from measurementsCache,
     * measure the absolute containerOffset, compute the target scrollTop, set it
     * directly, then schedule a one-frame retry that re-reads the cache and
     * re-scrolls if measurements drifted or the browser clamped scrollTop —
     * converging when the first call relied on estimates (mid-song open).
     */
    scrollToIndex(index, align = "center", instant = false, padding = 0, glide = false) {
      if (this._scrollVerifyRAF !== null) {
        cancelAnimationFrame(this._scrollVerifyRAF);
        this._scrollVerifyRAF = null;
      }
      if (glide) {
        this._cascadeChain = false;
        this._stopCascade();
        this._smoothScrollToIndex(index, align, padding);
        return;
      }
      this._cascadeChain = !instant && this._refreshed;
      if (this._cascadeChain) {
        this._stopSmoothScroll();
        this._setConverging(true);
        this._scrollToIndexWithRetry(index, align, true, padding, 0, null);
        return;
      }
      this._stopCascade();
      if (!instant && $smoothScrolling.get()) {
        this._smoothScrollToIndex(index, align, padding);
        return;
      }
      this._stopSmoothScroll();
      this._setConverging(true);
      this._scrollToIndexWithRetry(index, align, instant, padding, 0, null);
    }
    /**
     * Hand a scroll the list just made (`from` → `to`) to the rows, so they reach
     * it in a ripple. `target` is the line being scrolled to, or -1 for a retry
     * correcting the same move, which leaves each row's place in the ripple as it
     * was. Must run in the same task as the scrollTop write, before paint.
     */
    _cascadeTo(from, to, target, containerOffset, viewportHeight) {
      const v = this._virtualizer;
      if (!v || Math.abs(to - from) < 0.5) return;
      if (target >= 0 && Math.abs(to - from) > viewportHeight * CASCADE_MAX_JUMP) {
        this._stopCascade();
        return;
      }
      const now2 = performance.now();
      let delay = 0;
      let step = CASCADE_STEP_MS;
      const indices = [...this._mountedIndices].sort((a, b) => a - b);
      if (!fadesAwayPreviousLines(this._scrollEl?.closest("#SpicyLyricsPage"))) {
        for (const idx of indices) {
          let row = this._cascadeRows.get(idx);
          if (!row) {
            row = { p: from, v: 0, goal: from, next: from, at: 0, drawn: 0 };
            this._cascadeRows.set(idx, row);
          }
          row.v = 0;
          row.at = 0;
          row.goal = to;
          row.next = to;
          if (target < 0 && row.tweenDur) continue;
          const below = target < 0 ? 0 : idx - target;
          row.tweenFrom = row.p;
          row.tweenAt = now2 + (below > 0 ? BLOOM_ROW_DELAYS_MS[Math.min(below, 4) - 1] : 0);
          row.tweenDur = bloomScrollMs;
        }
        this._cascadeScroll = to;
        for (const [idx, row] of this._cascadeRows) this._drawCascadeRow(idx, row);
        if (this._cascadeRAF === null) {
          this._cascadeLastTs = null;
          this._cascadeRAF = requestCappedFrame(this._cascadeStep);
        }
        return;
      }
      for (const idx of indices) {
        let row = this._cascadeRows.get(idx);
        if (!row) {
          row = { p: from, v: 0, goal: from, next: from, at: 0, drawn: 0 };
          this._cascadeRows.set(idx, row);
        }
        row.tweenDur = void 0;
        if (target < 0) {
          if (row.at) row.next = to;
          else row.goal = to;
          continue;
        }
        const item = v.measurementsCache[idx];
        if (item && containerOffset + item.end - from <= 0) {
          row.goal = to;
          row.at = 0;
          continue;
        }
        row.next = to;
        row.at = now2 + delay;
        delay += step;
        if (idx >= target) step *= CASCADE_STEP_FALLOFF;
      }
      this._cascadeScroll = to;
      for (const [idx, row] of this._cascadeRows) this._drawCascadeRow(idx, row);
      if (this._cascadeRAF === null) {
        this._cascadeLastTs = null;
        this._cascadeRAF = requestCappedFrame(this._cascadeStep);
      }
    }
    // A row mounted mid-ripple (scrolled into the window) moves with its neighbour.
    _joinCascade(index) {
      for (let d = 1; d < 8; d++) {
        const near = this._cascadeRows.get(index - d) ?? this._cascadeRows.get(index + d);
        if (!near) continue;
        const row = { ...near, drawn: 0 };
        this._cascadeRows.set(index, row);
        this._drawCascadeRow(index, row);
        return;
      }
    }
    _drawCascadeRow(index, row) {
      const offset2 = this._cascadeScroll - row.p;
      if (Math.abs(offset2 - row.drawn) < 0.01 && (offset2 !== 0 || row.drawn === 0)) return;
      row.drawn = offset2;
      const wrapper = this._wrappers[index];
      if (wrapper) wrapper.style.translate = offset2 === 0 ? "" : `0 ${offset2.toFixed(2)}px`;
      if (index === this._allElements.length - 1) this._setTrailingOffset(offset2);
    }
    _cascadeStep = (ts) => {
      this._cascadeRAF = null;
      const elapsed = this._cascadeLastTs === null ? 1 / 60 : Math.min((ts - this._cascadeLastTs) / 1e3, CASCADE_MAX_ELAPSED);
      this._cascadeLastTs = ts;
      const now2 = performance.now();
      const w = CASCADE_FREQUENCY * 2 * Math.PI;
      for (const [idx, row] of this._cascadeRows) {
        if (row.tweenDur) {
          const u = Math.min(1, Math.max(0, (now2 - row.tweenAt) / row.tweenDur));
          row.p = row.tweenFrom + (row.goal - row.tweenFrom) * BLOOM_SCROLL_EASE(u);
          if (u >= 1 && row.goal === this._cascadeScroll) {
            row.p = row.goal;
            this._drawCascadeRow(idx, row);
            this._cascadeRows.delete(idx);
          } else {
            this._drawCascadeRow(idx, row);
          }
          continue;
        }
        if (row.at && now2 >= row.at) {
          row.goal = row.next;
          row.at = 0;
        }
        for (let left = elapsed; left > 0; left -= CASCADE_MAX_STEP) {
          stepCascadeRow(row, Math.min(left, CASCADE_MAX_STEP), w);
        }
        const home2 = row.at === 0 && row.goal === this._cascadeScroll && Math.abs(row.p - row.goal) < CASCADE_SETTLE_PX && Math.abs(row.v) < CASCADE_SETTLE_SPEED;
        if (home2) {
          row.p = row.goal;
          this._drawCascadeRow(idx, row);
          this._cascadeRows.delete(idx);
        } else {
          this._drawCascadeRow(idx, row);
        }
      }
      if (this._cascadeRows.size > 0) this._cascadeRAF = requestCappedFrame(this._cascadeStep);
      else this._cascadeLastTs = null;
    };
    // Puts every row back where the list has it, at once.
    _stopCascade() {
      if (this._cascadeRAF !== null) {
        cancelCappedFrame(this._cascadeRAF);
        this._cascadeRAF = null;
      }
      for (const idx of this._cascadeRows.keys()) {
        const wrapper = this._wrappers[idx];
        if (wrapper) wrapper.style.translate = "";
      }
      this._cascadeRows.clear();
      this._setTrailingOffset(0);
      this._cascadeLastTs = null;
      this._cascadeChain = false;
    }
    // Where item N sits in the virtual container. Unmeasured items fall back to an
    // average-size estimate; callers re-read this as measurements land.
    // Re-aims `target` on the next frame, after the virtualizer's own pass has
    // placed the rows at their new sizes. Held in the retry chain's slot, so any
    // new scroll cancels it.
    _reaimNextFrame(v, target) {
      if (this._scrollVerifyRAF !== null) cancelAnimationFrame(this._scrollVerifyRAF);
      this._setConverging(true);
      this._scrollVerifyRAF = requestAnimationFrame(() => {
        this._scrollVerifyRAF = null;
        if (this._virtualizer !== v || this._lastRetryTarget !== target || !this._scrollEl) {
          this._setConverging(false);
          return;
        }
        this._scrollToIndexWithRetry(
          target.index,
          target.align,
          target.instant,
          target.padding,
          1,
          this._scrollEl.scrollTop
        );
      });
    }
    _getItemRect(v, index) {
      const cached = v.measurementsCache[index];
      if (cached) return { start: cached.start, size: cached.size };
      const count = this._allElements.length;
      const totalSize = v.getTotalSize();
      const avgItemSize = count > 1 ? totalSize / count : totalSize;
      return { start: index * avgItemSize, size: this._estimateSize(index) };
    }
    /**
     * Spring-driven alternative to the native smooth scroll. Each frame re-reads
     * the target line's position (items mounting above it shift it while we
     * travel), so this converges on far targets the same way the retry chain
     * does, without needing it. Calling again mid-flight just retargets.
     */
    _smoothScrollToIndex(index, align, padding) {
      const v = this._virtualizer;
      const scrollEl = v?.scrollElement;
      if (!v || !scrollEl || !this._virtualContainer) return;
      const viewportHeight = scrollEl.clientHeight;
      if (!viewportHeight) return;
      const animating = this._smoothRAF !== null;
      const current3 = animating && this._smoothSpring ? scrollEl.scrollTop + this._smoothFraction : scrollEl.scrollTop;
      if (!this._smoothSpring) {
        this._smoothSpring = new Spring(current3, SMOOTH_SCROLL_FREQUENCY, SMOOTH_SCROLL_DAMPING);
      } else if (!animating) {
        this._smoothSpring.SetGoal(current3, true);
      }
      this._smoothGeometry = this._readSmoothGeometry(v, scrollEl);
      this._smoothReconciles = 0;
      this._smoothTarget = { index, align, padding };
      this._lastRetryTarget = null;
      this._setConverging(true);
      this._holdForGlide(v, index, align, padding);
      if (!animating) {
        this._smoothLastTs = null;
        this._smoothLastPosition = null;
        this._smoothLastWhole = null;
        this._smoothRAF = requestCappedFrame(this._smoothStep);
      }
    }
    /**
     * Mounts, now, the rows the glide to `index` will end on (with overscan), and
     * keeps everything mounted until it lands. See _glideHold.
     */
    _holdForGlide(v, index, align, padding) {
      const geometry = this._smoothGeometry;
      const items = v.measurementsCache;
      if (!geometry || items.length === 0) return;
      const item = this._getItemRect(v, index);
      const goal = Math.min(
        geometry.maxScroll,
        this._computeFinalScrollTop(
          item.start - this._collapsingAbove(v, index),
          item.size,
          geometry.viewportHeight,
          geometry.containerOffset,
          align,
          padding
        )
      );
      const top = goal - geometry.containerOffset;
      const bottom = goal + geometry.viewportHeight;
      let first = items.findIndex((m) => m.end > top);
      if (first < 0) first = items.length - 1;
      let last = first;
      while (last + 1 < items.length && items[last + 1].start < bottom) last++;
      let from = Math.max(0, first - OVERSCAN);
      let to = Math.min(items.length - 1, last + OVERSCAN);
      for (const idx of [...this._glideHold ?? [], ...this._mountedIndices]) {
        if (idx < from) from = idx;
        if (idx > to) to = idx;
      }
      if (to - from + 1 > GLIDE_HOLD_MAX_ROWS) {
        this._releaseGlideHold();
        return;
      }
      const hold = /* @__PURE__ */ new Set();
      for (let i = from; i <= to; i++) hold.add(i);
      this._glideHold = hold;
      this._onVirtualizerChange(v);
    }
    // Drops the hold and lets the window shrink back to what's on screen.
    _releaseGlideHold() {
      if (!this._glideHold) return;
      this._glideHold = null;
      if (this._virtualizer) this._onVirtualizerChange(this._virtualizer);
    }
    // Layout reads for the glide. Done at retarget and after invalidation only —
    // never on an ordinary frame. Null when the list isn't laid out.
    _readSmoothGeometry(v, scrollEl) {
      const container = this._virtualContainer;
      const viewportHeight = scrollEl.clientHeight;
      if (!container || !viewportHeight) return null;
      const containerRect = container.getBoundingClientRect();
      const scrollElRect = scrollEl.getBoundingClientRect();
      return {
        containerOffset: this._containerOffset = containerRect.top - scrollElRect.top + scrollEl.scrollTop + this._smoothFraction,
        viewportHeight,
        maxScroll: Math.max(0, scrollEl.scrollHeight - viewportHeight),
        totalSize: v.getTotalSize()
      };
    }
    /**
     * One frame of the glide. Ordinarily reads no layout: the goal comes from
     * TanStack's measurement cache (items mounting above the target move it while
     * we travel, so it is re-read every frame) plus geometry cached at retarget,
     * with the scroll limit kept current from the change in total size. The only
     * DOM work is the scroll write and the sub-pixel translate.
     */
    _smoothStep = (ts) => {
      this._smoothRAF = null;
      const v = this._virtualizer;
      const target = this._smoothTarget;
      const spring = this._smoothSpring;
      const scrollEl = v?.scrollElement;
      const container = this._virtualContainer;
      if (!v || !target || !spring || !scrollEl || !container) {
        this._stopSmoothScroll();
        return;
      }
      if (!this._smoothGeometry) this._smoothGeometry = this._readSmoothGeometry(v, scrollEl);
      const geometry = this._smoothGeometry;
      if (!geometry) {
        this._stopSmoothScroll();
        return;
      }
      const maxScroll = Math.max(0, geometry.maxScroll + (v.getTotalSize() - geometry.totalSize));
      const step = scrollStep(scrollEl);
      const maxWhole = Math.floor(maxScroll / step + 1e-6) * step;
      const item = this._getItemRect(v, target.index);
      const goal = Math.min(
        maxWhole,
        Math.round(
          this._computeFinalScrollTop(
            item.start - this._collapsingAbove(v, target.index),
            item.size,
            geometry.viewportHeight,
            geometry.containerOffset,
            target.align,
            target.padding
          ) / step
        ) * step
      );
      spring.SetGoal(goal);
      const raw = this._smoothLastTs === null ? 1 / 60 : Math.min((ts - this._smoothLastTs) / 1e3, SMOOTH_SCROLL_MAX_ELAPSED);
      this._smoothLastTs = ts;
      const usual = this._smoothFrameAvg ?? raw;
      let elapsed = Math.min(raw, Math.max(usual * 2, 1 / 60));
      this._smoothFrameAvg = usual * 0.9 + raw * 0.1;
      let stepped = spring.Step(Math.min(elapsed, SMOOTH_SCROLL_MAX_STEP));
      elapsed -= SMOOTH_SCROLL_MAX_STEP;
      while (elapsed > 0) {
        stepped = spring.Step(Math.min(elapsed, SMOOTH_SCROLL_MAX_STEP));
        elapsed -= SMOOTH_SCROLL_MAX_STEP;
      }
      const position = Math.max(0, stepped);
      const moved = this._smoothLastPosition === null ? Infinity : Math.abs(position - this._smoothLastPosition);
      this._smoothLastPosition = position;
      const settled = Math.abs(position - goal) < SMOOTH_SCROLL_SETTLE_PX && moved < SMOOTH_SCROLL_SETTLE_SPEED && this._mountedIndices.has(target.index);
      const whole = settled ? goal : Math.min(Math.round(position / step) * step, maxWhole);
      const fraction = settled ? 0 : Math.max(0, Math.min(position, maxScroll)) - whole;
      if (this._smoothLastWhole === null || Math.abs(whole - this._smoothLastWhole) > step / 2) {
        scrollEl.scrollTo({ top: whole, behavior: "instant" });
        this._smoothLastWhole = whole;
      }
      this._setSmoothFraction(fraction);
      if (v.scrollOffset == null || Math.abs(v.scrollOffset - whole) >= 1) {
        v.scrollOffset = whole;
        this._onVirtualizerChange(v);
      }
      if (settled) {
        const actual = scrollEl.scrollTop;
        if (Math.abs(actual - v.scrollOffset) >= 1) {
          v.scrollOffset = actual;
          this._onVirtualizerChange(v);
        }
        if (Math.abs(actual - goal) > 1 && this._smoothReconciles < SMOOTH_SCROLL_MAX_RECONCILES) {
          virtualizerLogger.debug("Smooth scroll landed off target, re-aiming", { actual, goal });
          this._smoothReconciles += 1;
          this._smoothGeometry = null;
          this._smoothLastWhole = actual;
          this._smoothLastPosition = null;
          spring.SetGoal(actual, true);
          this._smoothRAF = requestCappedFrame(this._smoothStep);
          return;
        }
        this._stopSmoothScroll();
        this._remeasureVisible();
      } else {
        this._smoothRAF = requestCappedFrame(this._smoothStep);
      }
    };
    // Smooth Scrolling was switched off mid-glide: stop the spring and let the
    // standard path finish the move, so the line still ends up in place.
    _handOffSmoothScroll() {
      const target = this._smoothTarget;
      const active = this._smoothRAF !== null;
      this._stopSmoothScroll();
      if (active && target) this.scrollToIndex(target.index, target.align, false, target.padding);
      if (this._virtualizer) this._onVirtualizerChange(this._virtualizer);
    }
    _setSmoothFraction(fraction) {
      if (Math.abs(fraction - this._smoothFraction) < 0.01 && fraction !== 0) return;
      this._smoothFraction = fraction;
      if (this._virtualContainer) {
        this._virtualContainer.style.translate = fraction === 0 ? "" : `0 ${-fraction}px`;
      }
      this._setTrailingOffset(-fraction);
    }
    _stopSmoothScroll() {
      const wasActive = this._smoothRAF !== null || this._smoothTarget !== null;
      if (this._smoothRAF !== null) {
        cancelCappedFrame(this._smoothRAF);
        this._smoothRAF = null;
      }
      this._smoothTarget = null;
      this._smoothGeometry = null;
      this._smoothLastTs = null;
      this._smoothLastPosition = null;
      this._smoothLastWhole = null;
      this._setSmoothFraction(0);
      if (wasActive) this._setConverging(false);
      this._releaseGlideHold();
    }
    // The user is about to move the list themselves: let go of any glide, and hold
    // off row glides so measurement corrections while they scroll stay instant.
    _onUserScrollIntent = () => {
      this._blockLayoutGlide(LAYOUT_GLIDE_BLOCK_MS);
      this._lastRetryTarget = null;
      if (this._smoothRAF !== null) {
        virtualizerLogger.debug("Smooth scroll cancelled: user scroll");
        this._stopSmoothScroll();
      }
      for (const row of this._cascadeRows.values()) {
        if (row.tweenDur && row.tweenAt > performance.now()) row.tweenAt = performance.now();
        if (!row.at) continue;
        row.goal = row.next;
        row.at = 0;
      }
    };
    _blockLayoutGlide(ms) {
      this._layoutGlideBlockedUntil = Math.max(this._layoutGlideBlockedUntil, performance.now() + ms);
    }
    _layoutGlideEnabled() {
      return ($smoothScrolling.get() || this._refreshed) && performance.now() >= this._layoutGlideBlockedUntil;
    }
    // Converging (a programmatic scroll in flight): we are the only scrollTop
    // writer. Without this, TanStack's automatic scrollTop correction (for
    // above-viewport items measured larger than estimate) writes scrollTop out from
    // under the manual scroll and trips the retry's external-scroll guard — the
    // root cause of the active line never centering on a mid-song open.
    _setConverging(active) {
      this._converging = active;
    }
    /**
     * Installed as TanStack's shouldAdjustScrollPositionOnItemSizeChange. Outside
     * the two cases below it reproduces TanStack's default heuristic.
     */
    _shouldAdjustScroll = (item, _delta, instance) => {
      if (this._converging) return false;
      if (this._holdForRowResize) return false;
      if (this._scrollbarRoot?.classList.contains("simplebar-dragging")) return false;
      if (this._layoutGlideEnabled()) return false;
      const internals = instance;
      return item.start < internals.getScrollOffset() + internals.scrollAdjustments && instance.scrollDirection !== "backward";
    };
    _computeFinalScrollTop(itemStart, itemSize, viewportHeight, containerOffset, align, padding) {
      let target;
      if (align === "center" || align === "auto") {
        const minTop = Math.min(85, Math.round(viewportHeight * 0.12));
        const top = Math.max(minTop, (viewportHeight - itemSize) / 2 - padding);
        return Math.max(0, containerOffset + itemStart - top);
      } else if (align === "start") {
        target = containerOffset + itemStart;
      } else {
        target = containerOffset + itemStart - viewportHeight + itemSize;
      }
      return Math.max(0, target + padding);
    }
    _scrollToIndexWithRetry(index, align, instant, padding, retry, expectedScrollTop) {
      const v = this._virtualizer;
      if (!v || !this._virtualContainer) {
        this._setConverging(false);
        return;
      }
      if (retry === 0) this._lastRetryTarget = { index, align, instant, padding };
      const scrollEl = v.scrollElement;
      if (!scrollEl) {
        this._setConverging(false);
        return;
      }
      const viewportHeight = scrollEl.clientHeight;
      if (!viewportHeight) {
        this._setConverging(false);
        return;
      }
      if (expectedScrollTop !== null && Math.abs(scrollEl.scrollTop - expectedScrollTop) > 2) {
        virtualizerLogger.debug("Aborting scrollToIndex retry: external scroll detected", {
          expectedScrollTop,
          actualScrollTop: scrollEl.scrollTop,
          retry
        });
        this._setConverging(false);
        return;
      }
      const rect = this._getItemRect(v, index);
      const itemStart = rect.start - this._collapsingAbove(v, index);
      const itemSize = rect.size;
      const containerRect = this._virtualContainer.getBoundingClientRect();
      const scrollElRect = scrollEl.getBoundingClientRect();
      const containerOffset = containerRect.top - scrollElRect.top + scrollEl.scrollTop;
      this._containerOffset = containerOffset;
      const finalScrollTop = this._computeFinalScrollTop(
        itemStart,
        itemSize,
        viewportHeight,
        containerOffset,
        align,
        padding
      );
      if (retry === 0) {
        virtualizerLogger.debug("scrollToIndex computed target", {
          index,
          align,
          instant,
          padding
        });
        virtualizerLogger.debug("scrollToIndex computed offsets", {
          itemStart,
          itemSize,
          viewportHeight,
          containerOffset,
          finalScrollTop
        });
      } else {
        virtualizerLogger.debug("scrollToIndex retry pass", {
          index,
          retry,
          itemStart,
          itemSize,
          finalScrollTop
        });
      }
      if (instant && !this._cascadeChain) this._blockLayoutGlide(LAYOUT_GLIDE_BLOCK_MS);
      const scrollTopBefore = this._cascadeChain ? scrollEl.scrollTop : 0;
      if (instant) {
        scrollEl.classList.add("InstantScroll");
      } else {
        scrollEl.classList.remove("InstantScroll");
      }
      scrollEl.scrollTo({
        top: finalScrollTop,
        behavior: instant ? "instant" : "auto"
      });
      const observedScrollTop = scrollEl.scrollTop;
      const maxScrollTop = scrollEl.scrollHeight - viewportHeight;
      const tanstackOffsetBefore = v.scrollOffset;
      if (virtualizerLogger.isEnabled) {
        const scrollHeight = scrollEl.scrollHeight;
        const clientHeight = scrollEl.clientHeight;
        virtualizerLogger.debug("scrollToIndex applied", {
          retry,
          finalScrollTop: Math.round(finalScrollTop),
          observedScrollTop: Math.round(observedScrollTop),
          tanstackOffset: tanstackOffsetBefore == null ? null : Math.round(tanstackOffsetBefore),
          scrollHeight,
          clientHeight,
          maxScroll: scrollHeight - clientHeight,
          virtualHeight: this._virtualContainer.offsetHeight,
          scrollBehavior: getComputedStyle(scrollEl).scrollBehavior,
          hasInstantScroll: scrollEl.classList.contains("InstantScroll"),
          targetMounted: this._mountedIndices.has(index)
        });
      }
      if (v.scrollOffset == null || Math.abs(v.scrollOffset - observedScrollTop) >= 1) {
        v.scrollOffset = observedScrollTop;
        this._onVirtualizerChange(v);
      }
      if (this._cascadeChain) {
        this._cascadeTo(
          scrollTopBefore,
          observedScrollTop,
          retry === 0 ? index : -1,
          containerOffset,
          viewportHeight
        );
      }
      if (retry < _LyricsVirtualizer._MAX_SCROLL_RETRIES) {
        this._scrollVerifyRAF = requestAnimationFrame(() => {
          this._scrollVerifyRAF = null;
          if (this._virtualizer !== v) {
            this._setConverging(false);
            return;
          }
          const fresh = v.measurementsCache[index];
          const drift = fresh ? Math.abs(fresh.start - this._collapsingAbove(v, index) - itemStart) + Math.abs(fresh.size - itemSize) : 0;
          const wasClamped = finalScrollTop - maxScrollTop > 1;
          const targetMounted = this._mountedIndices.has(index);
          if (!targetMounted || drift >= 1 || wasClamped) {
            this._scrollToIndexWithRetry(
              index,
              align,
              instant,
              padding,
              retry + 1,
              observedScrollTop
            );
          } else {
            this._setConverging(false);
          }
        });
      } else {
        this._setConverging(false);
      }
    }
    destroy() {
      virtualizerLogger.info("Destroying lyrics virtualizer", {
        mountedCount: this._mountedIndices.size,
        wrappers: this._wrappers.length,
        hasVirtualizer: Boolean(this._virtualizer)
      });
      if (this._scrollVerifyRAF !== null) {
        cancelAnimationFrame(this._scrollVerifyRAF);
        this._scrollVerifyRAF = null;
      }
      this._glideHold = null;
      this._stopSmoothScroll();
      this._stopCascade();
      this._trailingOffset = 0;
      this._trailingCache = null;
      this._trailingObserver = null;
      this._lastTotalSize = 0;
      this._gapFontPx = 0;
      this._smoothSpring = null;
      this._layoutGlideBlockedUntil = 0;
      this._converging = false;
      this._lastRetryTarget = null;
      this._scrollbarRoot = null;
      this._maid?.Destroy();
      this._maid = null;
      if (this._scrollEl) this._scrollEl.style.overflowAnchor = "";
      this._scrollEl = null;
      this._resizeObserver = null;
      this._widthObserver = null;
      this._containerWidth = 0;
      this._containerHeight = 0;
      this._classObserver = null;
      this._spacer = null;
      try {
        this._virtualizer._cleanup?.();
      } catch {
      }
      for (const idx of this._mountedIndices) {
        this._wrappers[idx]?.parentElement?.removeChild(this._wrappers[idx]);
      }
      this._virtualizer = null;
      this._allElements = [];
      this._indexByElement.clear();
      this._wrappers = [];
      this._mountedIndices.clear();
      this._lastVirtualWindowSignature = "";
      this._virtualContainer = null;
      if (this._resizeDebounceTimer !== null) {
        clearTimeout(this._resizeDebounceTimer);
        this._resizeDebounceTimer = null;
      }
    }
  };
  var lyricsVirtualizer = new LyricsVirtualizer();
  function initLyricsVirtualizer(scrollEl, virtualContainer, lineElements) {
    lyricsVirtualizer.init(scrollEl, virtualContainer, lineElements);
  }
  function getLyricsVirtualizer() {
    return lyricsVirtualizer.getVirtualizer();
  }
  function scrollLyricsToIndex(index, align = "center", instant = false, padding = 0, glide = false) {
    lyricsVirtualizer.scrollToIndex(index, align, instant, padding, glide);
  }
  function lyricsCenterScrollTopAt(position) {
    return lyricsVirtualizer.centerScrollTopAt(position);
  }
  function setLyricsScrollPosition(position) {
    return lyricsVirtualizer.setScrollPosition(position);
  }
  function clearLyricsScrollFraction() {
    lyricsVirtualizer.clearScrollFraction();
  }
  function lyricsUseRefreshedLayout() {
    return lyricsVirtualizer.refreshedLayout;
  }
  function destroyLyricsVirtualizer() {
    lyricsVirtualizer.destroy();
  }
  function setOnNewElementMounted(cb) {
    lyricsVirtualizer.setOnNewElementMounted(cb);
  }
  function syncDetachedBackgroundLines(lines) {
    lyricsVirtualizer.detachedRowsChanged(lines);
  }
  function isLyricsListMoving() {
    return lyricsVirtualizer.moving;
  }

  // upstream/spicy-lyrics/src/utils/Lyrics/Applyer/Utils/StripZeroWidth.ts
  var ZeroWidthRegex = /[\u200B\u200E\u200F\u2060\uFEFF]/g;
  function StripZeroWidth(text) {
    return text.replace(ZeroWidthRegex, "");
  }

  // upstream/spicy-lyrics/src/utils/Lyrics/EmptyLines.ts
  var HasLyricsText = (text) => typeof text === "string" && StripZeroWidth(text).trim() !== "";
  var HasRenderableText = (entry) => HasLyricsText(entry?.Text) || HasLyricsText(entry?.TransliteratedText);
  var IsEmptySyllableGroup = (group) => !Array.isArray(group?.Syllables) || !group.Syllables.some((syllable) => HasRenderableText(syllable));
  var IsEmptyLyricsLine = (line) => {
    if (line?.Lead !== void 0 || line?.Background !== void 0) {
      return IsEmptySyllableGroup(line.Lead) && !(Array.isArray(line.Background) ? line.Background.some((background) => !IsEmptySyllableGroup(background)) : false);
    }
    return !HasRenderableText(line);
  };
  var RemoveEmptyLyricsLines = (lines) => Array.isArray(lines) ? lines.filter((line) => !IsEmptyLyricsLine(line)) : [];

  // upstream/spicy-lyrics/src/utils/Lyrics/Applyer/Utils/RomanizedRow.ts
  var RomanizeUnderLine = () => $romanizationDisplay.get() === "underLine";
  var timedRows = /* @__PURE__ */ new WeakMap();
  var hasRomanization = (entry) => HasLyricsText(entry?.TransliteratedText);
  var bare = (text) => StripZeroWidth(text).replace(/\s+/g, "").toLowerCase();
  function createRow(beforeBackground) {
    const row = document.createElement("div");
    row.classList.add("RomanizedRow");
    if (beforeBackground) row.classList.add("BeforeBackground");
    return row;
  }
  function AppendSyllableRomanization(lineElem, syllables, beforeBackground = false) {
    if (!syllables.some(hasRomanization)) return;
    const original = syllables.map((s) => typeof s.Text === "string" ? s.Text : "").join("");
    if (!HasLyricsText(original)) return;
    const row = createRow(beforeBackground);
    row.classList.add("Timed");
    const pieces = [];
    let shown = "";
    let gluedToPrevious = false;
    for (const syllable of syllables) {
      const raw = StripZeroWidth(
        typeof syllable.TransliteratedText === "string" ? syllable.TransliteratedText : syllable.Text ?? ""
      );
      const text = raw.trim();
      const startsWord = !gluedToPrevious || /^\s/.test(raw);
      const partOfWord = syllable.TransliteratedIsPartOfWord ?? syllable.IsPartOfWord;
      gluedToPrevious = !!partOfWord && !/\s$/.test(raw);
      if (text === "") continue;
      if (shown !== "" && startsWord) {
        row.appendChild(document.createTextNode(" "));
        shown += " ";
      }
      const piece = document.createElement("span");
      piece.classList.add("RomanizedPiece");
      piece.textContent = text;
      row.appendChild(piece);
      shown += text;
      pieces.push({
        HTMLElement: piece,
        StartTime: ConvertTime(syllable.StartTime),
        EndTime: ConvertTime(syllable.EndTime),
        Position: NaN
      });
    }
    if (pieces.length === 0 || bare(shown) === bare(original)) return;
    lineElem.appendChild(row);
    timedRows.set(lineElem, pieces);
  }
  function AppendLineRomanization(lineElem, entry) {
    if (!hasRomanization(entry) || !HasLyricsText(entry?.Text)) return;
    const text = StripZeroWidth(entry.TransliteratedText).replace(/\s+/g, " ").trim();
    if (bare(text) === bare(entry.Text)) return;
    const row = createRow(false);
    row.textContent = text;
    lineElem.appendChild(row);
  }
  function UpdateRomanizedRow(lineElem, position) {
    const pieces = timedRows.get(lineElem);
    if (!pieces) return;
    for (const piece of pieces) {
      const duration = piece.EndTime - piece.StartTime;
      const progress2 = position <= piece.StartTime ? 0 : position >= piece.EndTime || duration <= 0 ? 1 : (position - piece.StartTime) / duration;
      const value = Math.round((-20 + 120 * progress2) * 10) / 10;
      if (value === piece.Position) continue;
      piece.Position = value;
      piece.HTMLElement.style.setProperty("--RomanizedPosition", `${value}%`);
    }
  }

  // upstream/spicy-lyrics/src/utils/Lyrics/Animator/Lyrics/LyricsAnimator.ts
  var GetSpline = (range) => {
    const times = range.map((value) => value.Time);
    const values = range.map((value) => value.Value);
    return new import_cubic_spline.default(times, values);
  };
  var Clamp = (value, min, max) => {
    return Math.max(min, Math.min(value, max));
  };
  var LetterGlowMultiplier_Opacity = 185;
  var ScaleRange = [
    { Time: 0, Value: 0.95 },
    {
      Time: 0.7,
      Value: 1.0505
      /* 1.025 */
    },
    { Time: 1, Value: 1 }
  ];
  var LetterScaleRange = [
    { Time: 0, Value: 0.95 },
    {
      Time: 0.7,
      Value: 1.175
      /* 1.025 */
    },
    { Time: 1, Value: 1 }
  ];
  var SimpleLetterScaleRange = [
    { Time: 0, Value: 0.95 },
    { Time: 0.7, Value: 1.07 },
    { Time: 1, Value: 1 }
  ];
  var YOffsetRange = [
    { Time: 0, Value: 1 / 100 },
    { Time: 0.9, Value: -(1 / 60) },
    { Time: 1, Value: 0 }
  ];
  var GlowRange = [
    { Time: 0, Value: 0 },
    { Time: 0.15, Value: 1 },
    { Time: 0.6, Value: 1 },
    { Time: 1, Value: 0 }
  ];
  var SimpleYOffsetRange = [
    { Time: 0, Value: 1 / 100 },
    { Time: 1, Value: -0.033 }
  ];
  var ScaleSpline = GetSpline(ScaleRange);
  var LetterScaleSpline = GetSpline(
    isBloomRenderer() ? SimpleLetterScaleRange : LetterScaleRange
  );
  var YOffsetSpline = GetSpline(
    isBloomRenderer() ? SimpleYOffsetRange : YOffsetRange
  );
  var LetterYOffsetRange = [
    { Time: 0, Value: 1 / 100 },
    { Time: 0.9, Value: -(1 / 56) },
    { Time: 1, Value: 0 }
  ];
  var SimpleLetterYOffsetRange = [
    { Time: 0, Value: 1 / 100 },
    { Time: 0.9, Value: -(1 / 62) },
    { Time: 1, Value: 0 }
  ];
  var LetterYOffsetSpline = GetSpline(
    isBloomRenderer() ? SimpleLetterYOffsetRange : LetterYOffsetRange
  );
  var GlowSpline = GetSpline(GlowRange);
  var YOffsetDamping = 0.4;
  var YOffsetFrequency = 1.45;
  var ScaleDamping = 0.64;
  var ScaleFrequency = 0.88;
  var GlowDamping = 0.56;
  var GlowFrequency = 1.18;
  var getDotOpacityRange = (simpleLyricsMode) => [
    // Controls element opacity
    { Time: 0, Value: simpleLyricsMode ? 0.27 : 0.35 },
    // Resting (NotSung)
    { Time: 0.6, Value: 1 },
    // Peak animation
    { Time: 1, Value: 1 }
    // End (Sung)
  ];
  var DotAnimations = {
    YOffsetDamping: 0.4,
    YOffsetFrequency: 1.25,
    ScaleDamping: 0.6,
    ScaleFrequency: 0.7,
    GlowDamping: 0.5,
    GlowFrequency: 1,
    OpacityDamping: 0.5,
    OpacityFrequency: 1,
    ScaleRange: [
      { Time: 0, Value: 0.75 },
      // Resting (NotSung)
      { Time: 0.7, Value: 1.05 },
      // Peak animation
      { Time: 1, Value: 1 }
      // End (Sung)
    ],
    YOffsetRange: [
      // Relative to font-size
      { Time: 0, Value: 0 },
      // Resting (NotSung)
      { Time: 0.9, Value: -0.12 },
      // Peak animation
      { Time: 1, Value: 0 }
      // End (Sung)
    ],
    GlowRange: [
      // Controls --text-shadow-opacity and --text-shadow-blur-radius indirectly
      { Time: 0, Value: 0 },
      // Resting (NotSung)
      { Time: 0.6, Value: 1 },
      // Peak animation
      { Time: 1, Value: 1 }
      // End (Sung) - Note: Inspiration code ends at 1, might need adjustment based on visual needs
    ]
  };
  var DotGroupAnimations = {
    YOffsetDamping: 0.4,
    YOffsetFrequency: 1.25,
    ScaleDamping: 0.7,
    // 0.6
    ScaleFrequency: 5,
    // 4
    ScaleRange: [
      // Time is actually real-time (so in seconds)
      {
        Time: 0,
        Value: 0
      },
      {
        Time: 0.2,
        Value: 1.05
      },
      {
        Time: -0.075,
        Value: 1.15
      },
      {
        Time: -0,
        Value: 0
      }
      // Rest
    ],
    OpacityRange: [
      {
        Time: 0,
        Value: 0
      },
      {
        Time: 0.5,
        Value: 1
      },
      {
        Time: -0.075,
        Value: 1
      },
      {
        Time: -0,
        Value: 0
      }
      // Rest
    ],
    YOffsetRange: [
      // This is relative to the font-size
      {
        Time: 0,
        Value: 1 / 100
      },
      // Lowest
      {
        Time: 0.9,
        Value: -(1 / 60)
      },
      // Highest
      {
        Time: 1,
        Value: 0
      }
      // Rest
    ]
  };
  var DotScaleSpline = GetSpline(DotAnimations.ScaleRange);
  var DotYOffsetSpline = GetSpline(DotAnimations.YOffsetRange);
  var DotGlowSpline = GetSpline(DotAnimations.GlowRange);
  var DotOpacitySpline = GetSpline(getDotOpacityRange(isBloomRenderer()));
  var createLetterSprings = () => {
    return {
      Scale: new Spring(LetterScaleSpline.at(0), ScaleFrequency, ScaleDamping),
      YOffset: new Spring(LetterYOffsetSpline.at(0), YOffsetFrequency, YOffsetDamping),
      Glow: new Spring(GlowSpline.at(0), GlowFrequency, GlowDamping)
    };
  };
  $rendererVisualStyle.subscribe((style) => {
    const simpleLyricsMode = style === "bloom";
    YOffsetSpline = GetSpline(simpleLyricsMode ? SimpleYOffsetRange : YOffsetRange);
    DotOpacitySpline = GetSpline(getDotOpacityRange(simpleLyricsMode));
    LetterYOffsetSpline = GetSpline(simpleLyricsMode ? SimpleLetterYOffsetRange : LetterYOffsetRange);
    LetterScaleSpline = GetSpline(simpleLyricsMode ? SimpleLetterScaleRange : LetterScaleRange);
  });
  var SungLetterGlow = 0.2;
  var RefreshedEmphasis = {
    // How much bigger a letter gets, at full strength.
    Scale: 0.14,
    // Strength grows from nothing at FromMs to full at ToMs.
    FromMs: 1e3,
    ToMs: 2e3,
    // Letters set off across this share of the word, at most MaxStaggerMs apart.
    Stagger: 0.4,
    MaxStaggerMs: 400,
    // Neither the swell nor the ease back takes longer than this.
    MaxPhaseMs: 3e3,
    // The glow: white, at most this alpha, blurred by BlurEm + BlurPx.
    GlowAlpha: 0.5,
    BlurEm: 0.17,
    BlurPx: 1
  };
  var RefreshedLift = {
    Em: 0.0588,
    // Angular frequency (rad/s) and damping ratio.
    Omega: 5,
    Damping: 0.93
  };
  function getRefreshedWaveStrength(duration) {
    return { Duration: Math.max(1, duration) };
  }
  var emphasisEase = cubicBezier(0.25, 0.1, 0.25, 1);
  function getRefreshedLift(elapsed) {
    if (elapsed <= 0) return 0;
    const { Omega: w, Damping: z } = RefreshedLift;
    const t = elapsed / 1e3;
    const decay = Math.exp(-z * w * t);
    if (decay < 1e-4) return 1;
    const wd = w * Math.sqrt(1 - z * z);
    return 1 - decay * (Math.cos(wd * t) + z * w / wd * Math.sin(wd * t));
  }
  var _letterWidthsEm = /* @__PURE__ */ new WeakMap();
  function getLetterWidthsEm(letters) {
    const first = letters[0]?.HTMLElement;
    if (first && !_letterWidthsEm.has(first)) {
      const fontPx = parseFloat(getComputedStyle(first).fontSize) || 0;
      if (fontPx > 0 && first.offsetWidth > 0) {
        for (const letter of letters) {
          _letterWidthsEm.set(letter.HTMLElement, letter.HTMLElement.offsetWidth / fontPx);
        }
      }
    }
    return letters.map((letter) => _letterWidthsEm.get(letter.HTMLElement) ?? 0);
  }
  var restingFlame = (rest) => ({
    Rest: rest,
    Scale: [],
    X: [],
    Y: [],
    Glow: [],
    Moving: []
  });
  var FlameBefore = restingFlame(0);
  var FlameAfter = restingFlame(1);
  function getRefreshedFlame(letters, position, strength) {
    const E = RefreshedEmphasis;
    const n = Math.max(1, letters.length);
    const duration = strength.Duration;
    const phase = Math.min(duration, E.MaxPhaseMs);
    const stagger = Math.min(E.Stagger * duration / n, E.MaxStaggerMs);
    const holdMs = 2 * duration / n;
    const peak = E.Scale * (Clamp(duration / E.FromMs, 1, E.ToMs / E.FromMs) - 1);
    const held = emphasisEase(Math.min(1, holdMs / phase));
    const elapsed = position - (letters[0]?.StartTime ?? 0);
    if (elapsed <= 0) return FlameBefore;
    const lastAt = elapsed - (n - 1) * stagger;
    if (lastAt >= holdMs + phase && getRefreshedLift(lastAt) === 1) return FlameAfter;
    const scale = [];
    const glow = [];
    const y = [];
    const moving = [];
    for (let i = 0; i < n; i++) {
      const at = elapsed - i * stagger;
      let amount = 0;
      if (at > 0 && at < holdMs) amount = emphasisEase(Math.min(1, at / phase));
      else if (at >= holdMs) amount = held * (1 - emphasisEase(Math.min(1, (at - holdMs) / phase)));
      const lift = getRefreshedLift(at);
      scale.push(1 + peak * amount);
      glow.push(E.GlowAlpha * amount);
      y.push(-RefreshedLift.Em * lift);
      moving.push(at < holdMs + phase || lift < 1);
    }
    const widths = getLetterWidthsEm(letters);
    const half = scale.map((s, i) => (s - 1) * (widths[i] ?? 0) / 2);
    const x = Array.from({ length: n }, () => 0);
    const middle = n % 2 === 0 ? n / 2 - 0.5 : Math.floor(n / 2);
    const leftStart = Number.isInteger(middle) ? middle - 1 : Math.floor(middle);
    const rightStart = Number.isInteger(middle) ? middle + 1 : Math.ceil(middle);
    for (let i = leftStart; i >= 0; i--) {
      let push = half[i];
      if (i + 1 <= middle) push += half[i + 1];
      if (i + 1 < middle) push += Math.abs(x[i + 1]);
      x[i] = -push / 2;
    }
    for (let i = rightStart; i < n; i++) {
      let push = half[i];
      if (i - 1 >= middle) push += half[i - 1];
      if (i - 1 > middle) push += Math.abs(x[i - 1]);
      x[i] = push / 2;
    }
    return { Scale: scale, X: x, Y: y, Glow: glow, Moving: moving };
  }
  var _groupFlames = /* @__PURE__ */ new Map();
  var _groupFlamesAt = NaN;
  var sliceFlame = (flame, from, count) => flame.Rest !== void 0 ? flame : {
    Scale: flame.Scale.slice(from, from + count),
    X: flame.X.slice(from, from + count),
    Y: flame.Y.slice(from, from + count),
    Glow: flame.Glow.slice(from, from + count),
    Moving: flame.Moving.slice(from, from + count)
  };
  function getWordFlame(word, position) {
    const group = word.FlameGroup;
    if (!group) {
      return getRefreshedFlame(
        word.Letters,
        position,
        getRefreshedWaveStrength(word.EndTime - word.StartTime)
      );
    }
    if (position !== _groupFlamesAt) {
      _groupFlames = /* @__PURE__ */ new Map();
      _groupFlamesAt = position;
    }
    let flame = _groupFlames.get(group);
    if (!flame) {
      flame = getRefreshedFlame(
        group.Letters,
        position,
        getRefreshedWaveStrength(group.EndTime - group.StartTime)
      );
      _groupFlames.set(group, flame);
    }
    return sliceFlame(flame, word.FlameOffset ?? 0, word.Letters?.length ?? 0);
  }
  function getRefreshedFloat(startTime, position) {
    return getRefreshedLift(position - startTime);
  }
  var refreshedLiftOffset = (lift) => -RefreshedLift.Em * lift;
  var RefreshedSweep = {
    // Mixed.css --SLR_FadeWidth, in em.
    FadeEm: 0.882,
    Reach: {
      RowEnd: 1,
      // Words of two letters or fewer, then longer ones.
      Short: 0.5,
      Word: 0.25,
      // Split (emphasized) words, short and longer.
      ShortSplit: 0.25,
      Split: 0.12
    },
    RushMs: 500
  };
  function getSweepReach(word, rowEnd) {
    const R = RefreshedSweep.Reach;
    const letters = word.WordLetters ?? word.Letters?.length ?? (word.HTMLElement.textContent ?? "").trim().length;
    if (word.LetterGroup) return letters <= 2 ? R.ShortSplit : R.Split;
    if (rowEnd) return R.RowEnd;
    return letters <= 2 ? R.Short : R.Word;
  }
  var _lineSweeps = /* @__PURE__ */ new WeakMap();
  var _sweepLineSizes = /* @__PURE__ */ new WeakMap();
  var _sweepResize = null;
  var _sweptLines = null;
  function resetLineSweeps(lines) {
    if (lines === _sweptLines) return;
    _sweptLines = lines;
    _sweepResize?.disconnect();
  }
  function getLineSweep(lineEl, words) {
    const kept = _lineSweeps.get(lineEl);
    if (kept && kept.Spans.length === words.length) return kept;
    const spans = [];
    const tops = [];
    let x = 0;
    let fontPx = 0;
    for (const word of words) {
      if (word.Dot) {
        spans.push(null);
        tops.push(0);
        continue;
      }
      const width = word.HTMLElement.offsetWidth;
      tops.push(word.HTMLElement.offsetTop);
      let letterX = null;
      let letterW = null;
      if (word.LetterGroup && word.Letters) {
        letterX = [];
        letterW = [];
        let lx = 0;
        for (const letter of word.Letters) {
          const lw = letter.HTMLElement.offsetWidth;
          letterX.push(lx);
          letterW.push(lw);
          lx += lw;
        }
      }
      if (!fontPx) fontPx = parseFloat(getComputedStyle(word.HTMLElement).fontSize) || 0;
      spans.push({
        X: x,
        W: width,
        LetterX: letterX,
        LetterW: letterW,
        Reach: 0,
        RowStart: false,
        RowEnd: false
      });
      x += width;
    }
    if (x <= 0 || fontPx <= 0) return null;
    let prev = -1;
    for (let i = 0; i < spans.length; i++) {
      const span = spans[i];
      if (!span) continue;
      if (prev < 0 || tops[i] > tops[prev] + 1) {
        span.RowStart = true;
        if (prev >= 0) spans[prev].RowEnd = true;
      }
      prev = i;
    }
    if (prev >= 0) spans[prev].RowEnd = true;
    for (let i = 0; i < spans.length; i++) {
      const span = spans[i];
      if (span) span.Reach = getSweepReach(words[i], span.RowEnd);
    }
    const sweep = {
      Spans: spans,
      Fade: fontPx * RefreshedSweep.FadeEm,
      Edges: Array.from({ length: words.length }, () => -Infinity)
    };
    _lineSweeps.set(lineEl, sweep);
    _sweepResize ??= new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        const prev2 = _sweepLineSizes.get(entry.target);
        if (prev2 !== void 0 && (prev2.W !== width || prev2.H !== height)) {
          _lineSweeps.delete(entry.target);
        }
        _sweepLineSizes.set(entry.target, { W: width, H: height });
      }
    });
    _sweepResize.observe(lineEl);
    return sweep;
  }
  function dropLineSweep(lineEl) {
    if (!_lineSweeps.delete(lineEl)) return;
    _sweepLineSizes.delete(lineEl);
    _sweepResize?.unobserve(lineEl);
  }
  function getPacedShare(word, span, position) {
    const letters = word.Letters;
    const { LetterX: lx, LetterW: lw } = span;
    if (!letters?.length || !lx || !lw || letters.length !== lx.length) return null;
    const width = lx[lx.length - 1] + lw[lw.length - 1];
    if (width <= 0) return null;
    let x = 0;
    for (let j = 0; j < letters.length; j++) {
      const letter = letters[j];
      if (position < letter.StartTime) break;
      const length = letter.EndTime - letter.StartTime;
      const filled = length > 0 ? Math.min(1, (position - letter.StartTime) / length) : 1;
      x = lx[j] + lw[j] * filled;
      if (filled < 1) break;
    }
    return Math.min(1, x / width);
  }
  function updateLineSweep(sweep, words, position) {
    const { Spans: spans, Edges: edges } = sweep;
    const half = sweep.Fade / 2;
    let reached = -Infinity;
    let carried = -Infinity;
    for (let i = 0; i < spans.length; i++) {
      const span = spans[i];
      if (!span) continue;
      const word = words[i];
      const start2 = span.X - half;
      const from = span.RowStart ? start2 : Math.max(start2, carried);
      const to = Math.max(from, span.X + span.W + sweep.Fade * span.Reach - half);
      carried = to;
      let at = -Infinity;
      if (position >= word.EndTime) {
        at = to;
        const lit = span.X + span.W + half;
        if (span.RowEnd && to < lit) {
          at = to + (lit - to) * Math.min(1, (position - word.EndTime) / RefreshedSweep.RushMs);
        }
      } else if (position > word.StartTime) {
        const paced = word.Paced ? getPacedShare(word, span, position) : null;
        const share = paced ?? (position - word.StartTime) / (word.EndTime - word.StartTime);
        at = from + (to - from) * share;
      }
      edges[i] = at;
      if (at > reached) reached = at;
    }
    let before = -Infinity;
    for (let i = 0; i < spans.length; i++) {
      const span = spans[i];
      if (!span) continue;
      if (span.RowStart) before = -Infinity;
      const word = words[i];
      const at = edges[i];
      if (position >= word.EndTime) edges[i] = reached;
      else if (position <= word.StartTime) edges[i] = before;
      if (at > before) before = at;
    }
  }
  function getSweepGradientPosition(edge2, x, width, fade) {
    if (edge2 === -Infinity) return -50;
    const rest = (width + fade / 2 - (edge2 - x)) / (width + fade);
    return Clamp(100 - 150 * rest, -50, 100);
  }
  function getSweepLetterPosition(sweep, wordIndex, letterIndex) {
    const span = sweep.Spans[wordIndex];
    if (!span?.LetterX || !span.LetterW || letterIndex >= span.LetterX.length) return null;
    return getSweepGradientPosition(
      sweep.Edges[wordIndex],
      span.X + span.LetterX[letterIndex],
      span.LetterW[letterIndex],
      sweep.Fade
    );
  }
  var LetterTone = { Unlit: 0.18, Lit: 0.94 };
  function setLetterLit(letter, gradient) {
    const lit = Clamp((gradient + 50) / 150, 0, 1);
    const tone = LetterTone.Unlit + (LetterTone.Lit - LetterTone.Unlit) * lit;
    setStyleIfChanged(letter.HTMLElement, "--SLR_LetterLit", tone.toFixed(3), 5e-3);
  }
  function stepRefreshedLetter(letter, index, flame, liftScale = 1) {
    const E = RefreshedEmphasis;
    const scale = flame.Scale[index] ?? 1;
    const x = flame.X[index] ?? 0;
    const y = (flame.Y[index] ?? -RefreshedLift.Em * (flame.Rest ?? 0)) * liftScale;
    const glow = flame.Glow[index] ?? 0;
    const moving = flame.Moving[index] ?? false;
    const tx = x.toFixed(4);
    const ty = y.toFixed(4);
    const still = x === 0 && y === 0 || !moving && Number(tx) === 0 && Number(ty) === 0;
    setStyleIfChanged(letter.HTMLElement, "transform", still ? "none" : `translate3d(${tx}em, ${ty}em, 0)`);
    setStyleIfChanged(letter.HTMLElement, "scale", `${scale}`, moving ? 5e-4 : 0);
    setStyleIfChanged(
      letter.HTMLElement,
      "--text-shadow-blur-radius",
      `calc(${E.BlurEm}em + ${E.BlurPx}px)`
    );
    setStyleIfChanged(letter.HTMLElement, "--text-shadow-opacity", `${glow * 100}%`, moving ? 0.5 : 0);
    return moving;
  }
  function promoteToGPU(el2) {
    el2.style.willChange = "transform, opacity, text-shadow, scale";
    el2.style.backfaceVisibility = "hidden";
  }
  var _gpuPromotedLines = /* @__PURE__ */ new WeakSet();
  var PARK_OFFSET = 5e-4;
  function parkSettledLine(lineEl) {
    for (const el2 of lineEl.querySelectorAll(".word, .letterGroup")) {
      const offset2 = _styleCache.get(el2)?.get("transform");
      if (typeof offset2 !== "number" || Math.abs(offset2) > PARK_OFFSET || !el2.style.transform) continue;
      queueStyle(el2, "transform", "");
    }
  }
  function promoteLineToGPU(el2) {
    if (_gpuPromotedLines.has(el2)) return;
    promoteToGPU(el2);
    _gpuPromotedLines.add(el2);
  }
  var _styleCache = /* @__PURE__ */ new WeakMap();
  var _styleQueue = /* @__PURE__ */ new Map();
  function queueStyle(el2, prop, value) {
    let props = _styleQueue.get(el2);
    if (!props) {
      props = /* @__PURE__ */ new Map();
      _styleQueue.set(el2, props);
    }
    props.set(prop, value);
  }
  function setStyleIfChanged(el2, prop, value, epsilon = 0, compareValue) {
    let map = _styleCache.get(el2);
    if (!map) {
      map = /* @__PURE__ */ new Map();
      _styleCache.set(el2, map);
    }
    let next = compareValue ?? parseFloat(value);
    if (Number.isNaN(next)) next = value;
    const prev = map.get(prop);
    if (prev !== void 0) {
      if (typeof prev === "number" && typeof next === "number") {
        if (Math.abs(prev - next) <= epsilon) return;
      } else if (prev === next) {
        return;
      }
    }
    queueStyle(el2, prop, value);
    map.set(prop, next);
  }
  function setClass(el2, cls, on2) {
    if (el2.classList.contains(cls) === on2) return false;
    el2.classList.toggle(cls, on2);
    return true;
  }
  var TRANSLATION_ROW_CLASSES = ["slt-interleaved-translation", "slt-replace-line", "slt-romanization-line"];
  var hasTranslationRow = (line) => {
    const next = line.nextElementSibling;
    return !!next && TRANSLATION_ROW_CLASSES.some((cls) => next.classList.contains(cls));
  };
  var sungAfterMarked = [];
  var sungAfterSpare = [];
  function markSungAfterActive(lines, position, first) {
    if (first === -1 && sungAfterMarked.length === 0) return;
    const marked = sungAfterSpare;
    marked.length = 0;
    if (first !== -1) {
      for (let i = first + 1; i < lines.length; i++) {
        const line = lines[i];
        if (!line.HTMLElement.isConnected) continue;
        if (getElementState(position, line.StartTime, line.EndTime) !== "Sung") continue;
        if (hasTranslationRow(line.HTMLElement)) continue;
        setClass(line.HTMLElement, "SungAfterActive", true);
        marked.push(line.HTMLElement);
      }
    }
    for (const el2 of sungAfterMarked) {
      if (!marked.includes(el2)) setClass(el2, "SungAfterActive", false);
    }
    sungAfterSpare = sungAfterMarked;
    sungAfterMarked = marked;
  }
  var bgGroupsMarked = false;
  var bgDetachedFlips = [];
  function markBackgroundGroups(lines, position, enabled) {
    if (!enabled && !bgGroupsMarked) return;
    bgGroupsMarked = enabled;
    let leadState = "NotSung";
    let moving = null;
    for (const line of lines) {
      const state3 = getElementState(position, line.StartTime, line.EndTime);
      if (!line.BGLine) {
        leadState = state3;
        continue;
      }
      let open2 = enabled && (leadState === "Active" || state3 === "Active");
      if (enabled && !open2 && leadState === "Sung" && state3 === "Sung" && line.HTMLElement.classList.contains("GroupActive")) {
        moving ??= isLyricsListMoving();
        open2 = !moving;
      }
      if (setClass(line.HTMLElement, "GroupActive", open2) && !line.HTMLElement.isConnected) {
        bgDetachedFlips.push(line.HTMLElement);
      }
    }
    if (bgDetachedFlips.length > 0) {
      syncDetachedBackgroundLines(bgDetachedFlips);
      bgDetachedFlips.length = 0;
    }
  }
  var RefreshedDots = {
    Dim: 0.18,
    Lit: 0.94,
    EnterMs: 750,
    // one dot's fade-in, accelerating
    EnterStaggerMs: 50,
    BreathMs: 4e3,
    // the shortest breath
    BreathScale: 0.2,
    // Leaving: the swell, then the shrink and fade.
    ExitGrowMs: 750,
    ExitShrinkMs: 250,
    ExitScale: 0.5
  };
  var dotFillEase = cubicBezier(0, 0.25, 1, 0.58);
  var dotExitEase = cubicBezier(0.25, 0, 1, 0.2);
  var dotBreathEase = cubicBezier(0.5, 0.02, 0.42, 0.98);
  function dotBreath(x) {
    const extra = RefreshedDots.BreathScale;
    return x < 0.5 ? 1 + extra * dotBreathEase(x * 2) : 1 + extra - extra * dotBreathEase((x - 0.5) * 2);
  }
  function animateRefreshedDot(line, dot, index, position) {
    const D = RefreshedDots;
    const el2 = dot.HTMLElement;
    const group = el2.parentElement;
    const count = Math.max(1, group?.children.length ?? 3);
    const elapsed = position - line.StartTime;
    const exitAt = Math.max(0, line.EndTime - line.StartTime - preHiddenDotLineMs - D.ExitGrowMs);
    const share = (exitAt + D.ExitGrowMs) / count;
    let fill;
    if (index < count - 1) {
      fill = dotFillEase(Clamp((elapsed - index * share) / share, 0, 1));
    } else {
      const from = index * share;
      const room = Math.max(1, exitAt - from);
      const reached = Math.min(1, room / share);
      fill = elapsed < exitAt ? reached * dotFillEase(Clamp((elapsed - from) / room, 0, 1)) : reached + (1 - reached) * Clamp((elapsed - exitAt) / D.ExitGrowMs, 0, 1);
    }
    const enter = Clamp((elapsed - index * D.EnterStaggerMs) / D.EnterMs, 0, 1) ** 2;
    const opacity = (D.Dim + (D.Lit - D.Dim) * fill) * enter;
    setStyleIfChanged(el2, "opacity", `${opacity}`, 1e-3);
    setStyleIfChanged(el2, "scale", "1", 1e-3);
    setStyleIfChanged(el2, "transform", "translate3d(0, calc(var(--DefaultLyricsSize) * 0), 0)", 1e-4, 0);
    setStyleIfChanged(el2, "--text-shadow-opacity", "0%", 1);
    if (index !== 0 || !group) return;
    const breathScale = (at) => {
      const cycles = Math.floor(exitAt / D.BreathMs);
      if (cycles < 1) return 1;
      const length = exitAt / cycles;
      return dotBreath(Clamp(at, 0, exitAt) % length / length);
    };
    let scale;
    let groupOpacity = 1;
    if (elapsed < exitAt) {
      scale = breathScale(elapsed);
    } else if (elapsed < exitAt + D.ExitGrowMs) {
      const from = breathScale(exitAt);
      const top = 1 + D.BreathScale;
      scale = from + (top - from) * emphasisEase((elapsed - exitAt) / D.ExitGrowMs);
    } else {
      const x = dotExitEase(Clamp((elapsed - exitAt - D.ExitGrowMs) / D.ExitShrinkMs, 0, 1));
      scale = 1 + D.BreathScale + (D.ExitScale - 1 - D.BreathScale) * x;
      groupOpacity = 1 - x;
    }
    setStyleIfChanged(group, "transform", `scale(${scale})`, 5e-4, scale);
    setStyleIfChanged(group, "opacity", `${groupOpacity}`, 1e-3);
  }
  function resetDotGroupBreath(dot) {
    const group = dot.HTMLElement.parentElement;
    if (!group) return;
    const cache = _styleCache.get(group);
    const prev = cache?.get("transform");
    if (prev !== void 0 && prev !== 1) setStyleIfChanged(group, "transform", "scale(1)", 0, 1);
    const prevOpacity = cache?.get("opacity");
    if (prevOpacity !== void 0 && prevOpacity !== 1) setStyleIfChanged(group, "opacity", "1", 0);
  }
  function flushStyleBatch() {
    if (_styleQueue.size === 0) return;
    for (const [el2, props] of _styleQueue) {
      for (const [prop, value] of props) {
        el2.style.setProperty(prop, value);
      }
    }
    _styleQueue.clear();
  }
  var createWordSprings = () => {
    if (isBloomRenderer()) {
      return {
        Scale: {
          Step: () => {
          },
          SetGoal: () => {
          }
        },
        /* YOffset: {
          Step: () => {},
          SetGoal: () => {},
        }, */
        // Refreshed: critically damped, so the word comes up and stops with no overshoot.
        YOffset: new Spring(
          YOffsetSpline.at(0),
          YOffsetFrequency,
          1
        ),
        Glow: {
          Step: () => {
          },
          SetGoal: () => {
          }
        }
      };
    }
    return {
      Scale: new Spring(ScaleSpline.at(0), ScaleFrequency, ScaleDamping),
      YOffset: new Spring(YOffsetSpline.at(0), YOffsetFrequency, YOffsetDamping),
      Glow: new Spring(GlowSpline.at(0), GlowFrequency, GlowDamping)
    };
  };
  var createDotSprings = () => {
    if (isBloomRenderer()) {
      return {
        Scale: {
          Step: () => {
          },
          SetGoal: () => {
          }
        },
        YOffset: {
          Step: () => {
          },
          SetGoal: () => {
          }
        },
        Glow: {
          Step: () => {
          },
          SetGoal: () => {
          }
        },
        Opacity: new Spring(
          DotOpacitySpline.at(0),
          DotAnimations.OpacityFrequency,
          DotAnimations.OpacityDamping
        )
      };
    }
    return {
      Scale: new Spring(
        DotScaleSpline.at(0),
        DotAnimations.ScaleFrequency,
        DotAnimations.ScaleDamping
      ),
      YOffset: new Spring(
        DotYOffsetSpline.at(0),
        DotAnimations.YOffsetFrequency,
        DotAnimations.YOffsetDamping
      ),
      Glow: new Spring(DotGlowSpline.at(0), DotAnimations.GlowFrequency, DotAnimations.GlowDamping),
      Opacity: new Spring(
        DotOpacitySpline.at(0),
        DotAnimations.OpacityFrequency,
        DotAnimations.OpacityDamping
      )
    };
  };
  var LineGlowRange = [
    {
      Time: 0,
      Value: 0
    },
    {
      Time: 0.5,
      Value: 1
    },
    {
      Time: 1,
      Value: 0
    }
  ];
  var LineGlowSpline = GetSpline(LineGlowRange);
  var LineGlowDamping = 0.5;
  var LineGlowFrequency = 1;
  var createLineSprings = () => {
    if (isBloomRenderer()) {
      return {
        Glow: {
          Step: () => {
          },
          SetGoal: () => {
          }
        }
      };
    }
    return {
      Glow: new Spring(LineGlowSpline.at(0), LineGlowFrequency, LineGlowDamping)
    };
  };
  var Blurring_LastLine = null;
  var lastFrameTime = performance.now();
  setOnNewElementMounted(() => {
    Blurring_LastLine = null;
  });
  function getBloomLineState(state3, line, index, position) {
    if (state3 !== "Active" || index >= EarlySungBefore) return state3;
    return position >= (line.LeadEndTime ?? line.EndTime) ? "Sung" : state3;
  }
  function getElementState(currentTime, startTime, endTime) {
    if (currentTime < startTime) return "NotSung";
    if (currentTime >= endTime) return "Sung";
    return "Active";
  }
  function getProgressPercentage(currentTime, startTime, endTime) {
    if (currentTime <= startTime) return 0;
    if (currentTime >= endTime) return 1;
    return (currentTime - startTime) / (endTime - startTime);
  }
  var lastAnimateFrameTime = 0;
  function Animate(position) {
    const ProcessedPosition = position + timeOffset - (isBloomRenderer() ? 33.5 : 0);
    const refreshedSimple = isBloomRenderer();
    const letterRest = refreshedSimple ? 1 : 0;
    const now2 = performance.now();
    const deltaTime = (now2 - lastFrameTime) / 1e3;
    lastFrameTime = now2;
    lastAnimateFrameTime = now2;
    const CurrentLyricsType = $currentLyricsType.get();
    resetLineSweeps(LyricsObject.Types.Syllable.Lines);
    if (!CurrentLyricsType || CurrentLyricsType === "None") return;
    const applyBlur = (arr, activeIndex, blurMultiplierValue) => {
      if (!arr[activeIndex]) return;
      promoteLineToGPU(arr[activeIndex].HTMLElement);
      const max = BlurMultiplier * 5 + BlurMultiplier * 0.465;
      for (let i = 0; i < arr.length; i++) {
        const el2 = arr[i].HTMLElement;
        if (!el2.isConnected) continue;
        const state3 = getElementState(ProcessedPosition, arr[i].StartTime, arr[i].EndTime);
        const distance = Math.abs(i - activeIndex);
        const blurAmount = distance === 0 ? 0 : Math.min(blurMultiplierValue * distance, max);
        const value = state3 === "Active" || distance === 0 ? "0px" : `${blurAmount}px`;
        setStyleIfChanged(el2, "--BlurAmount", value, 0.25);
        promoteLineToGPU(el2);
      }
    };
    let mountedLine = null;
    let anyLineUnsung = false;
    let firstActive = -1;
    const noteActiveLine = (index) => {
      if (firstActive === -1) firstActive = index;
    };
    if (CurrentLyricsType === "Syllable") {
      const arr = LyricsObject.Types.Syllable.Lines;
      markBackgroundGroups(arr, ProcessedPosition, isBgPopActive());
      if (refreshedSimple) {
        for (const line of arr) {
          if (!line.HTMLElement.isConnected || !line.Syllables?.Lead) continue;
          if (getElementState(ProcessedPosition, line.StartTime, line.EndTime) === "Active") {
            getLineSweep(line.HTMLElement, line.Syllables.Lead);
          }
        }
      }
      for (let index = 0; index < arr.length; index++) {
        const line = arr[index];
        if (!line.HTMLElement.isConnected) continue;
        const lineState = getBloomLineState(
          getElementState(ProcessedPosition, line.StartTime, line.EndTime),
          line,
          index,
          ProcessedPosition
        );
        mountedLine ??= line.HTMLElement;
        if (lineState !== "Sung") anyLineUnsung = true;
        if (lineState === "Active") noteActiveLine(index);
        if (line.AnimatedState !== lineState) {
          if (line.AnimatedState === "Active" && lineState !== "Sung") dropLineSweep(line.HTMLElement);
          if (line.Settling && lineState !== "Sung") dropLineSweep(line.HTMLElement);
          line.Settling = lineState === "Sung";
          setClass(line.HTMLElement, "Settling", line.Settling);
          line.SungAt = lineState === "Sung" && line.AnimatedState === "Active" ? ProcessedPosition : void 0;
          line.AnimatedState = lineState;
        }
        if (lineState === "Active") {
          if (Blurring_LastLine !== index) {
            applyBlur(arr, index, BlurMultiplier);
            Blurring_LastLine = index;
          }
          if (!line.HTMLElement.classList.contains("Active")) {
            line.HTMLElement.classList.add("Active");
          }
          if (line.HTMLElement.classList.contains("NotSung")) {
            line.HTMLElement.classList.remove("NotSung");
          }
          if (line.HTMLElement.classList.contains("Sung")) {
            line.HTMLElement.classList.remove("Sung");
          }
          if (line.DotLine) {
            if (ProcessedPosition > line.EndTime - preHiddenDotLineMs) {
              if (!line.HTMLElement.classList.contains("pre-hidden")) {
                line.HTMLElement.classList.add("pre-hidden");
              }
            } else {
              if (line.HTMLElement.classList.contains("pre-hidden")) {
                line.HTMLElement.classList.remove("pre-hidden");
              }
            }
          }
          if (!line.Syllables?.Lead) {
            console.warn("Line has no Syllables.Lead array");
            continue;
          }
          UpdateRomanizedRow(line.HTMLElement, ProcessedPosition);
          const words = line.Syllables.Lead;
          const sweep = refreshedSimple ? getLineSweep(line.HTMLElement, words) : null;
          if (sweep) updateLineSweep(sweep, words, ProcessedPosition);
          let floatCap = 1;
          for (let wordIndex = 0; wordIndex < words.length; wordIndex++) {
            const word = words[wordIndex];
            const wordState = getElementState(ProcessedPosition, word.StartTime, word.EndTime);
            const percentage = getProgressPercentage(ProcessedPosition, word.StartTime, word.EndTime);
            const sweepSpan = sweep?.Spans[wordIndex];
            const isLetterGroup = word?.LetterGroup;
            const isDot = word?.Dot;
            if (!isDot) {
              if (!word.AnimatorStore) {
                word.AnimatorStore = createWordSprings();
                word.AnimatorStore.Scale.SetGoal(ScaleSpline.at(0), true);
                word.AnimatorStore.YOffset.SetGoal(YOffsetSpline.at(0), true);
                word.AnimatorStore.Glow.SetGoal(GlowSpline.at(0), true);
              }
              let targetScale;
              let targetYOffset;
              let targetGlow;
              let targetGradientPos;
              if (wordState === "Active") {
                targetScale = ScaleSpline.at(percentage);
                targetYOffset = YOffsetSpline.at(percentage);
                targetGlow = GlowSpline.at(percentage);
                if (isBloomRenderer()) {
                  targetGradientPos = -50 + (refreshedSimple ? 150 : 120) * percentage;
                } else {
                  targetGradientPos = -20 + 120 * percentage;
                }
              } else if (wordState === "NotSung") {
                targetScale = ScaleSpline.at(0);
                targetYOffset = YOffsetSpline.at(0);
                targetGlow = GlowSpline.at(0);
                if (isBloomRenderer()) {
                  targetGradientPos = -50;
                } else {
                  targetGradientPos = -20;
                }
              } else {
                targetScale = ScaleSpline.at(1);
                targetYOffset = YOffsetSpline.at(1);
                targetGlow = GlowSpline.at(1);
                targetGradientPos = 100;
              }
              if (refreshedSimple) {
                if (isLetterGroup) {
                  targetYOffset = 0;
                } else {
                  floatCap = Math.min(floatCap, getRefreshedFloat(word.StartTime, ProcessedPosition));
                  targetYOffset = refreshedLiftOffset(floatCap);
                }
                if (sweepSpan) {
                  targetGradientPos = getSweepGradientPosition(
                    sweep.Edges[wordIndex],
                    sweepSpan.X,
                    sweepSpan.W,
                    sweep.Fade
                  );
                }
              }
              word.AnimatorStore.Scale.SetGoal(targetScale);
              word.AnimatorStore.YOffset.SetGoal(targetYOffset, refreshedSimple);
              word.AnimatorStore.Glow.SetGoal(targetGlow);
              const currentScale = word.AnimatorStore.Scale.Step(deltaTime);
              const currentYOffset = word.AnimatorStore.YOffset.Step(deltaTime);
              const currentGlow = word.AnimatorStore.Glow.Step(deltaTime);
              setStyleIfChanged(word.HTMLElement, "scale", `${currentScale}`, 1e-3);
              setStyleIfChanged(
                word.HTMLElement,
                "transform",
                `translate3d(0, calc(var(--DefaultLyricsSize) * ${currentYOffset}), 0)`,
                1e-4,
                currentYOffset
              );
              if (!isLetterGroup) {
                if (isBloomRenderer()) {
                  setStyleIfChanged(word.HTMLElement, "--SLM_GradientPosition", `${targetGradientPos}%`);
                } else {
                  setStyleIfChanged(word.HTMLElement, "--gradient-position", `${targetGradientPos}%`);
                }
                setStyleIfChanged(
                  word.HTMLElement,
                  "--text-shadow-blur-radius",
                  `${4 + 2 * currentGlow * 1}px`,
                  0.5
                );
                setStyleIfChanged(
                  word.HTMLElement,
                  "--text-shadow-opacity",
                  `${Math.min(currentGlow * 35, 100)}%`,
                  1
                );
              }
            } else if (isDot && !isLetterGroup && refreshedSimple) {
              animateRefreshedDot(line, word, wordIndex, ProcessedPosition);
            } else if (isDot && !isLetterGroup) {
              if (wordIndex === 0) resetDotGroupBreath(word);
              if (!word.AnimatorStore) {
                word.AnimatorStore = createDotSprings();
                word.AnimatorStore.Scale.SetGoal(DotScaleSpline.at(0), true);
                word.AnimatorStore.YOffset.SetGoal(DotYOffsetSpline.at(0), true);
                word.AnimatorStore.Glow.SetGoal(DotGlowSpline.at(0), true);
                word.AnimatorStore.Opacity.SetGoal(DotOpacitySpline.at(0), true);
              }
              let targetScale;
              let targetYOffset;
              let targetGlow;
              let targetOpacity;
              if (wordState === "Active") {
                targetScale = DotScaleSpline.at(percentage);
                targetYOffset = DotYOffsetSpline.at(percentage);
                targetGlow = DotGlowSpline.at(percentage);
                targetOpacity = DotOpacitySpline.at(percentage);
              } else if (wordState === "NotSung") {
                targetScale = DotScaleSpline.at(0);
                targetYOffset = DotYOffsetSpline.at(0);
                targetGlow = DotGlowSpline.at(0);
                targetOpacity = DotOpacitySpline.at(0);
              } else {
                targetScale = DotScaleSpline.at(1);
                targetYOffset = DotYOffsetSpline.at(1);
                targetGlow = DotGlowSpline.at(1);
                targetOpacity = DotOpacitySpline.at(1);
              }
              word.AnimatorStore.Scale.SetGoal(targetScale);
              word.AnimatorStore.YOffset.SetGoal(targetYOffset);
              word.AnimatorStore.Glow.SetGoal(targetGlow);
              word.AnimatorStore.Opacity.SetGoal(targetOpacity);
              const currentScale = word.AnimatorStore.Scale.Step(deltaTime);
              const currentYOffset = word.AnimatorStore.YOffset.Step(deltaTime);
              const currentGlow = word.AnimatorStore.Glow.Step(deltaTime);
              const currentOpacity = word.AnimatorStore.Opacity.Step(deltaTime);
              setStyleIfChanged(
                word.HTMLElement,
                "transform",
                `translate3d(0, calc(var(--DefaultLyricsSize) * ${currentYOffset ?? 0}), 0)`,
                1e-4,
                currentYOffset ?? 0
              );
              setStyleIfChanged(word.HTMLElement, "scale", `${currentScale}`, 1e-3);
              setStyleIfChanged(word.HTMLElement, "opacity", `${currentOpacity}`, 1e-3);
              setStyleIfChanged(
                word.HTMLElement,
                "--text-shadow-blur-radius",
                `${4 + 6 * currentGlow}px`,
                0.5
              );
              setStyleIfChanged(
                word.HTMLElement,
                "--text-shadow-opacity",
                `${currentGlow * 90}%`,
                1
              );
            }
            if (isLetterGroup && word.Letters) {
              if (wordState === "Active") {
                const waveStrength = refreshedSimple ? getRefreshedWaveStrength(word.EndTime - word.StartTime) : null;
                const waveFlame = waveStrength ? getWordFlame(word, ProcessedPosition) : null;
                for (let k = 0; k < word.Letters.length; k++) {
                  const letter = word.Letters[k];
                  if (!letter.AnimatorStore) {
                    letter.AnimatorStore = createLetterSprings();
                    letter.AnimatorStore.Scale.SetGoal(LetterScaleSpline.at(letterRest), true);
                    letter.AnimatorStore.YOffset.SetGoal(LetterYOffsetSpline.at(letterRest), true);
                    letter.AnimatorStore.Glow.SetGoal(GlowSpline.at(0), true);
                  }
                  let targetScale, targetYOffset, targetGlow, targetGradient;
                  let activeLetterIndex = -1;
                  let activeLetterPercentage = 0;
                  if (wordState === "Active" && word.Letters) {
                    for (let i = 0; i < word.Letters.length; i++) {
                      if (getElementState(
                        ProcessedPosition,
                        word.Letters[i].StartTime,
                        word.Letters[i].EndTime
                      ) === "Active") {
                        activeLetterIndex = i;
                        activeLetterPercentage = getProgressPercentage(
                          ProcessedPosition,
                          word.Letters[i].StartTime,
                          word.Letters[i].EndTime
                        );
                        break;
                      }
                    }
                  }
                  targetScale = LetterScaleSpline.at(0);
                  targetYOffset = LetterYOffsetSpline.at(0);
                  targetGlow = GlowSpline.at(0);
                  const letterState = getElementState(
                    ProcessedPosition,
                    letter.StartTime,
                    letter.EndTime
                  );
                  if (activeLetterIndex !== -1) {
                    const percentageCount = isBloomRenderer() ? getProgressPercentage(ProcessedPosition, word.StartTime, word.EndTime) : activeLetterPercentage;
                    const config = SimpleLyricsMode_LetterEffectsStrengthConfig;
                    const baseScale = LetterScaleSpline.at(percentageCount) * (isBloomRenderer() ? word.TotalTime > config.LongerThan ? config.Longer.Scale : config.Shorter.Scale : 1);
                    const baseYOffset = LetterYOffsetSpline.at(percentageCount) * (isBloomRenderer() ? word.TotalTime > config.LongerThan ? config.Longer.YOffset : config.Shorter.YOffset : 1);
                    const baseGlow = GlowSpline.at(percentageCount) * (isBloomRenderer() ? word.TotalTime > config.LongerThan ? config.Longer.Glow : config.Shorter.Glow : 1);
                    const restingScale = LetterScaleSpline.at(0);
                    const restingYOffset = LetterYOffsetSpline.at(0);
                    const restingGlow = GlowSpline.at(0);
                    const distance = Math.abs(k - activeLetterIndex);
                    const falloff = Math.max(0, 1 / (1 + Math.pow(distance, 2.8)));
                    const glowFalloff = Math.max(0, 1 / (1 + distance * 0.9));
                    targetScale = restingScale + (baseScale - restingScale) * falloff;
                    targetYOffset = restingYOffset + (baseYOffset - restingYOffset) * falloff;
                    targetGlow = restingGlow + (baseGlow - restingGlow) * glowFalloff;
                  }
                  if (letterState === "NotSung" && !isBloomRenderer()) {
                    targetScale = LetterScaleSpline.at(0);
                    targetYOffset = LetterYOffsetSpline.at(0);
                    targetGlow = GlowSpline.at(0);
                  } else if (letterState === "Sung" && activeLetterIndex === -1) {
                    targetGlow = GlowSpline.at(SungLetterGlow);
                  }
                  if (letterState === "NotSung") {
                    if (isBloomRenderer()) {
                      targetGradient = -50;
                    } else {
                      targetGradient = -20;
                    }
                  } else if (letterState === "Sung") {
                    targetGradient = 100;
                  } else {
                    targetGradient = k === activeLetterIndex ? -20 + 120 * sinOut(activeLetterPercentage) : -20;
                    if (isBloomRenderer()) {
                      targetGradient = k === activeLetterIndex ? -50 + 120 * sinOut(activeLetterPercentage) : -50;
                    } else {
                      targetGradient = k === activeLetterIndex ? -20 + 120 * sinOut(activeLetterPercentage) : -20;
                    }
                  }
                  if (waveFlame) {
                    targetGradient = (sweep && getSweepLetterPosition(sweep, wordIndex, k)) ?? (k === activeLetterIndex ? -50 + 150 * activeLetterPercentage : targetGradient);
                  }
                  if (isBloomRenderer()) {
                    setStyleIfChanged(letter.HTMLElement, "--SLM_GradientPosition", `${targetGradient}%`);
                  } else {
                    setStyleIfChanged(letter.HTMLElement, "--gradient-position", `${targetGradient}%`);
                  }
                  if (waveStrength) {
                    setLetterLit(letter, targetGradient);
                    stepRefreshedLetter(letter, k, waveFlame);
                    continue;
                  }
                  letter.AnimatorStore.Scale.SetGoal(targetScale);
                  letter.AnimatorStore.YOffset.SetGoal(targetYOffset);
                  letter.AnimatorStore.Glow.SetGoal(targetGlow);
                  const currentScale = letter.AnimatorStore.Scale.Step(deltaTime);
                  const currentYOffset = letter.AnimatorStore.YOffset.Step(deltaTime);
                  const currentGlow = letter.AnimatorStore.Glow.Step(deltaTime);
                  setStyleIfChanged(
                    letter.HTMLElement,
                    "transform",
                    `translate3d(0, calc(var(--DefaultLyricsSize) * ${currentYOffset * 2}), 0)`,
                    1e-4,
                    currentYOffset * 2
                  );
                  setStyleIfChanged(letter.HTMLElement, "scale", `${currentScale}`, 1e-3);
                  setStyleIfChanged(
                    letter.HTMLElement,
                    "--text-shadow-blur-radius",
                    `${4 + 12 * currentGlow}px`,
                    0.5
                  );
                  setStyleIfChanged(
                    letter.HTMLElement,
                    "--text-shadow-opacity",
                    `${currentGlow * LetterGlowMultiplier_Opacity}%`,
                    1
                  );
                }
              } else if (wordState === "NotSung" && word.Letters) {
                const restStrength = refreshedSimple ? getRefreshedWaveStrength(word.EndTime - word.StartTime) : null;
                const restFlame = restStrength ? getWordFlame(word, ProcessedPosition) : null;
                for (let k = 0; k < word.Letters.length; k++) {
                  const letter = word.Letters[k];
                  if (!letter.AnimatorStore) {
                    letter.AnimatorStore = createLetterSprings();
                    letter.AnimatorStore.Scale.SetGoal(LetterScaleSpline.at(letterRest), true);
                    letter.AnimatorStore.YOffset.SetGoal(LetterYOffsetSpline.at(letterRest), true);
                    letter.AnimatorStore.Glow.SetGoal(GlowSpline.at(0), true);
                  }
                  if (restStrength) {
                    const gradient = (sweep && getSweepLetterPosition(sweep, wordIndex, k)) ?? -50;
                    setStyleIfChanged(letter.HTMLElement, "--SLM_GradientPosition", `${gradient}%`);
                    setLetterLit(letter, gradient);
                    stepRefreshedLetter(letter, k, restFlame);
                    continue;
                  }
                  letter.AnimatorStore.Scale.SetGoal(LetterScaleSpline.at(letterRest));
                  letter.AnimatorStore.YOffset.SetGoal(LetterYOffsetSpline.at(letterRest));
                  letter.AnimatorStore.Glow.SetGoal(GlowSpline.at(0));
                  const currentScale = letter.AnimatorStore.Scale.Step(deltaTime);
                  const currentYOffset = letter.AnimatorStore.YOffset.Step(deltaTime);
                  const currentGlow = letter.AnimatorStore.Glow.Step(deltaTime);
                  if (isBloomRenderer()) {
                    setStyleIfChanged(letter.HTMLElement, "--SLM_GradientPosition", "-50%");
                  } else {
                    setStyleIfChanged(letter.HTMLElement, "--gradient-position", `-20%`);
                  }
                  setStyleIfChanged(
                    letter.HTMLElement,
                    "transform",
                    `translate3d(0, calc(var(--DefaultLyricsSize) * ${currentYOffset * 2}), 0)`,
                    1e-4,
                    currentYOffset * 2
                  );
                  setStyleIfChanged(letter.HTMLElement, "scale", `${currentScale}`, 1e-3);
                  setStyleIfChanged(
                    letter.HTMLElement,
                    "--text-shadow-blur-radius",
                    `${4 + 12 * currentGlow}px`,
                    0.5
                  );
                  setStyleIfChanged(
                    letter.HTMLElement,
                    "--text-shadow-opacity",
                    `${currentGlow * LetterGlowMultiplier_Opacity}%`,
                    1
                  );
                }
              } else if (wordState === "Sung" && word.Letters) {
                const sungStrength = refreshedSimple ? getRefreshedWaveStrength(word.EndTime - word.StartTime) : null;
                const sungFlame = sungStrength ? getWordFlame(word, ProcessedPosition) : null;
                for (let k = 0; k < word.Letters.length; k++) {
                  const letter = word.Letters[k];
                  if (!letter.AnimatorStore) {
                    letter.AnimatorStore = createLetterSprings();
                    letter.AnimatorStore.Scale.SetGoal(LetterScaleSpline.at(letterRest), true);
                    letter.AnimatorStore.YOffset.SetGoal(LetterYOffsetSpline.at(letterRest), true);
                    letter.AnimatorStore.Glow.SetGoal(GlowSpline.at(0), true);
                  }
                  if (sungStrength) {
                    const gradient = (sweep && getSweepLetterPosition(sweep, wordIndex, k)) ?? 100;
                    setStyleIfChanged(letter.HTMLElement, "--SLM_GradientPosition", `${gradient}%`);
                    setLetterLit(letter, gradient);
                    stepRefreshedLetter(letter, k, sungFlame);
                    continue;
                  }
                  letter.AnimatorStore.Scale.SetGoal(LetterScaleSpline.at(1));
                  letter.AnimatorStore.YOffset.SetGoal(LetterYOffsetSpline.at(1));
                  letter.AnimatorStore.Glow.SetGoal(GlowSpline.at(1));
                  const currentScale = letter.AnimatorStore.Scale.Step(deltaTime);
                  const currentYOffset = letter.AnimatorStore.YOffset.Step(deltaTime);
                  const currentGlow = letter.AnimatorStore.Glow.Step(deltaTime);
                  if (isBloomRenderer()) {
                    setStyleIfChanged(letter.HTMLElement, "--SLM_GradientPosition", "100%");
                  } else {
                    setStyleIfChanged(letter.HTMLElement, "--gradient-position", `100%`);
                  }
                  setStyleIfChanged(
                    letter.HTMLElement,
                    "transform",
                    `translate3d(0, calc(var(--DefaultLyricsSize) * ${currentYOffset * 2}), 0)`,
                    1e-4,
                    currentYOffset * 2
                  );
                  setStyleIfChanged(letter.HTMLElement, "scale", `${currentScale}`, 1e-3);
                  setStyleIfChanged(
                    letter.HTMLElement,
                    "--text-shadow-blur-radius",
                    `${4 + 12 * currentGlow}px`,
                    0.5
                  );
                  setStyleIfChanged(
                    letter.HTMLElement,
                    "--text-shadow-opacity",
                    `${currentGlow * LetterGlowMultiplier_Opacity}%`,
                    1
                  );
                }
              }
            }
          }
        } else if (lineState === "NotSung") {
          setClass(line.HTMLElement, "NotSung", true);
          setClass(line.HTMLElement, "Sung", false);
          if (line.HTMLElement.classList.contains("Active")) {
            line.HTMLElement.classList.remove("Active");
          }
          if (line.DotLine && !line.HTMLElement.classList.contains("pre-hidden")) {
            line.HTMLElement.classList.add("pre-hidden");
          }
        } else if (lineState === "Sung") {
          setClass(line.HTMLElement, "Sung", true);
          setClass(line.HTMLElement, "Active", false);
          setClass(line.HTMLElement, "NotSung", false);
          if (line.DotLine && line.HTMLElement.classList.contains("pre-hidden")) {
            line.HTMLElement.classList.remove("pre-hidden");
          }
          if (arr.length === index + 1) {
          }
          const checkNextLine = () => {
            const words = line.Syllables?.Lead;
            if (!words) return true;
            let settled = true;
            const track = (springs) => {
              if (!settled) return;
              for (const key in springs) {
                if (springs[key].CanSleep && !springs[key].CanSleep()) {
                  settled = false;
                  return;
                }
              }
            };
            let floatCap = 1;
            const sungAt = Math.min(line.SungAt ?? line.EndTime, line.EndTime);
            const liftLeft = refreshedSimple ? 1 - getRefreshedLift(ProcessedPosition - sungAt) : 1;
            if (liftLeft > 0 && refreshedSimple) settled = false;
            const sweep = refreshedSimple && line.Settling ? _lineSweeps.get(line.HTMLElement) ?? null : null;
            if (sweep) {
              updateLineSweep(sweep, words, ProcessedPosition);
              let lastEnd = -Infinity;
              for (const word of words) if (!word.Dot && word.EndTime > lastEnd) lastEnd = word.EndTime;
              if (ProcessedPosition < lastEnd + RefreshedSweep.RushMs) settled = false;
            }
            for (let i = 0; i < words.length; i++) {
              const word = words[i];
              if (word.AnimatorStore && !word.Dot) {
                word.AnimatorStore.Scale.SetGoal(ScaleSpline.at(1));
                if (refreshedSimple) {
                  if (word.LetterGroup) {
                    word.AnimatorStore.YOffset.SetGoal(0, true);
                  } else {
                    floatCap = Math.min(floatCap, getRefreshedFloat(word.StartTime, ProcessedPosition));
                    word.AnimatorStore.YOffset.SetGoal(refreshedLiftOffset(floatCap * liftLeft), true);
                  }
                } else {
                  word.AnimatorStore.YOffset.SetGoal(YOffsetSpline.at(1));
                }
                word.AnimatorStore.Glow.SetGoal(GlowSpline.at(1));
                const currentScale = word.AnimatorStore.Scale.Step(deltaTime);
                const currentYOffset = word.AnimatorStore.YOffset.Step(deltaTime);
                const currentGlow = word.AnimatorStore.Glow.Step(deltaTime);
                track(word.AnimatorStore);
                setStyleIfChanged(
                  word.HTMLElement,
                  "transform",
                  `translate3d(0, calc(var(--DefaultLyricsSize) * ${currentYOffset}), 0)`,
                  1e-4,
                  currentYOffset
                );
                setStyleIfChanged(word.HTMLElement, "scale", `${currentScale}`, 1e-3);
                if (!word.LetterGroup) {
                  if (isBloomRenderer()) {
                    setStyleIfChanged(word.HTMLElement, "--SLM_GradientPosition", "100%");
                  } else {
                    setStyleIfChanged(word.HTMLElement, "--gradient-position", "100%");
                  }
                  setStyleIfChanged(
                    word.HTMLElement,
                    "--text-shadow-blur-radius",
                    `${4 + 2 * currentGlow * 1}px`,
                    0.5
                  );
                  setStyleIfChanged(
                    word.HTMLElement,
                    "--text-shadow-opacity",
                    `${Math.min(currentGlow * 35, 100)}%`,
                    1
                  );
                }
              } else if (word.AnimatorStore && word.Dot && !word.LetterGroup) {
                word.AnimatorStore.Scale.SetGoal(DotScaleSpline.at(1));
                word.AnimatorStore.YOffset.SetGoal(DotYOffsetSpline.at(1));
                word.AnimatorStore.Glow.SetGoal(DotGlowSpline.at(1));
                word.AnimatorStore.Opacity.SetGoal(DotOpacitySpline.at(1));
                const currentScale = word.AnimatorStore.Scale.Step(deltaTime);
                const currentYOffset = word.AnimatorStore.YOffset.Step(deltaTime);
                const currentGlow = word.AnimatorStore.Glow.Step(deltaTime);
                const currentOpacity = word.AnimatorStore.Opacity.Step(deltaTime);
                track(word.AnimatorStore);
                setStyleIfChanged(
                  word.HTMLElement,
                  "transform",
                  `translate3d(0, calc(var(--DefaultLyricsSize) * ${currentYOffset ?? 0}), 0)`,
                  1e-4,
                  currentYOffset ?? 0
                );
                setStyleIfChanged(word.HTMLElement, "scale", `${currentScale}`, 1e-3);
                setStyleIfChanged(word.HTMLElement, "opacity", `${currentOpacity}`, 1e-3);
                setStyleIfChanged(
                  word.HTMLElement,
                  "--text-shadow-blur-radius",
                  `${4 + 6 * currentGlow}px`,
                  0.5
                );
                setStyleIfChanged(
                  word.HTMLElement,
                  "--text-shadow-opacity",
                  `${currentGlow * 90}%`,
                  1
                );
              }
              if (word.LetterGroup && word.Letters) {
                const sungStrength = refreshedSimple ? getRefreshedWaveStrength(word.EndTime - word.StartTime) : null;
                const sungFlame = sungStrength ? getWordFlame(word, ProcessedPosition) : null;
                for (let k = 0; k < word.Letters.length; k++) {
                  const letter = word.Letters[k];
                  if (!letter.AnimatorStore) {
                    letter.AnimatorStore = createLetterSprings();
                    letter.AnimatorStore.Scale.SetGoal(LetterScaleSpline.at(letterRest), true);
                    letter.AnimatorStore.YOffset.SetGoal(LetterYOffsetSpline.at(letterRest), true);
                    letter.AnimatorStore.Glow.SetGoal(GlowSpline.at(0), true);
                  }
                  if (sungStrength) {
                    const gradient = (sweep && getSweepLetterPosition(sweep, i, k)) ?? 100;
                    setStyleIfChanged(letter.HTMLElement, "--SLM_GradientPosition", `${gradient}%`);
                    setLetterLit(letter, gradient);
                    if (stepRefreshedLetter(letter, k, sungFlame, liftLeft)) {
                      settled = false;
                    }
                    continue;
                  }
                  letter.AnimatorStore.Scale.SetGoal(LetterScaleSpline.at(1));
                  letter.AnimatorStore.YOffset.SetGoal(LetterYOffsetSpline.at(1));
                  letter.AnimatorStore.Glow.SetGoal(GlowSpline.at(1));
                  const currentScale = letter.AnimatorStore.Scale.Step(deltaTime);
                  const currentYOffset = letter.AnimatorStore.YOffset.Step(deltaTime);
                  const currentGlow = letter.AnimatorStore.Glow.Step(deltaTime);
                  track(letter.AnimatorStore);
                  if (isBloomRenderer()) {
                    setStyleIfChanged(letter.HTMLElement, "--SLM_GradientPosition", "100%");
                  } else {
                    setStyleIfChanged(letter.HTMLElement, "--gradient-position", `100%`);
                  }
                  setStyleIfChanged(
                    letter.HTMLElement,
                    "transform",
                    `translate3d(0, calc(var(--DefaultLyricsSize) * ${currentYOffset * 2}), 0)`,
                    1e-4,
                    currentYOffset * 2
                  );
                  setStyleIfChanged(letter.HTMLElement, "scale", `${currentScale}`, 1e-3);
                  setStyleIfChanged(
                    letter.HTMLElement,
                    "--text-shadow-blur-radius",
                    `${4 + 12 * currentGlow}px`,
                    0.5
                  );
                  setStyleIfChanged(
                    letter.HTMLElement,
                    "--text-shadow-opacity",
                    `${currentGlow * LetterGlowMultiplier_Opacity}%`,
                    1
                  );
                }
              }
            }
            return settled;
          };
          {
            const NextLine = arr[index + 1];
            const nextLineStatus = NextLine ? getElementState(ProcessedPosition, NextLine.StartTime, NextLine.EndTime) : null;
            if (line.Settling || !NextLine || nextLineStatus === "NotSung" || nextLineStatus === "Active") {
              if (checkNextLine()) {
                if (line.Settling) parkSettledLine(line.HTMLElement);
                line.Settling = false;
                dropLineSweep(line.HTMLElement);
              }
            }
            setClass(line.HTMLElement, "Settling", line.Settling === true);
          }
        }
      }
    } else if (CurrentLyricsType === "Line") {
      const arr = LyricsObject.Types.Line.Lines;
      for (let index = 0; index < arr.length; index++) {
        const line = arr[index];
        if (!line.HTMLElement.isConnected) continue;
        const lineState = getBloomLineState(
          getElementState(ProcessedPosition, line.StartTime, line.EndTime),
          line,
          index,
          ProcessedPosition
        );
        mountedLine ??= line.HTMLElement;
        if (lineState !== "Sung") anyLineUnsung = true;
        if (lineState === "Active") noteActiveLine(index);
        if (lineState === "Active") {
          if (Blurring_LastLine !== index) {
            applyBlur(arr, index, BlurMultiplier);
            Blurring_LastLine = index;
          }
          if (!line.HTMLElement.classList.contains("Active")) {
            line.HTMLElement.classList.add("Active");
          }
          if (line.HTMLElement.classList.contains("NotSung")) {
            line.HTMLElement.classList.remove("NotSung");
          }
          if (line.HTMLElement.classList.contains("Sung")) {
            line.HTMLElement.classList.remove("Sung");
          }
          if (line.DotLine) {
            if (ProcessedPosition > line.EndTime - preHiddenDotLineMs) {
              if (!line.HTMLElement.classList.contains("pre-hidden")) {
                line.HTMLElement.classList.add("pre-hidden");
              }
            } else {
              if (line.HTMLElement.classList.contains("pre-hidden")) {
                line.HTMLElement.classList.remove("pre-hidden");
              }
            }
          }
          const percentage = getProgressPercentage(ProcessedPosition, line.StartTime, line.EndTime);
          if (line.DotLine && line.Syllables?.Lead) {
            const dotArray = line.Syllables.Lead;
            for (let i = 0; i < dotArray.length; i++) {
              const dot = dotArray[i];
              const dotState = getElementState(ProcessedPosition, dot.StartTime, dot.EndTime);
              const dotPercentage = getProgressPercentage(
                ProcessedPosition,
                dot.StartTime,
                dot.EndTime
              );
              if (refreshedSimple) {
                animateRefreshedDot(line, dot, i, ProcessedPosition);
                continue;
              }
              if (i === 0) resetDotGroupBreath(dot);
              if (!dot.AnimatorStore) {
                dot.AnimatorStore = createDotSprings();
                dot.AnimatorStore.Scale.SetGoal(DotScaleSpline.at(0), true);
                dot.AnimatorStore.YOffset.SetGoal(DotYOffsetSpline.at(0), true);
                dot.AnimatorStore.Glow.SetGoal(DotGlowSpline.at(0), true);
                dot.AnimatorStore.Opacity.SetGoal(DotOpacitySpline.at(0), true);
              }
              let targetScale;
              let targetYOffset;
              let targetGlow;
              let targetOpacity;
              if (dotState === "Active") {
                targetScale = DotScaleSpline.at(dotPercentage);
                targetYOffset = DotYOffsetSpline.at(dotPercentage);
                targetGlow = DotGlowSpline.at(dotPercentage);
                targetOpacity = DotOpacitySpline.at(dotPercentage);
              } else if (dotState === "NotSung") {
                targetScale = DotScaleSpline.at(0);
                targetYOffset = DotYOffsetSpline.at(0);
                targetGlow = DotGlowSpline.at(0);
                targetOpacity = DotOpacitySpline.at(0);
              } else {
                targetScale = DotScaleSpline.at(1);
                targetYOffset = DotYOffsetSpline.at(1);
                targetGlow = DotGlowSpline.at(1);
                targetOpacity = DotOpacitySpline.at(1);
              }
              dot.AnimatorStore.Scale.SetGoal(targetScale);
              dot.AnimatorStore.YOffset.SetGoal(targetYOffset);
              dot.AnimatorStore.Glow.SetGoal(targetGlow);
              dot.AnimatorStore.Opacity.SetGoal(targetOpacity);
              const currentScale = dot.AnimatorStore.Scale.Step(deltaTime);
              const currentYOffset = dot.AnimatorStore.YOffset.Step(deltaTime);
              const currentGlow = dot.AnimatorStore.Glow.Step(deltaTime);
              const currentOpacity = dot.AnimatorStore.Opacity.Step(deltaTime);
              setStyleIfChanged(
                dot.HTMLElement,
                "transform",
                `translate3d(0, calc(var(--DefaultLyricsSize) * ${currentYOffset ?? 0}), 0)`,
                1e-4,
                currentYOffset ?? 0
              );
              setStyleIfChanged(dot.HTMLElement, "scale", `${currentScale}`, 1e-3);
              setStyleIfChanged(dot.HTMLElement, "opacity", `${currentOpacity}`, 1e-3);
              setStyleIfChanged(
                dot.HTMLElement,
                "--text-shadow-blur-radius",
                `${4 + 6 * currentGlow}px`,
                0.5
              );
              setStyleIfChanged(
                dot.HTMLElement,
                "--text-shadow-opacity",
                `${currentGlow * 90}%`,
                1
              );
            }
          } else {
            if (!line.AnimatorStore) {
              line.AnimatorStore = createLineSprings();
              line.AnimatorStore.Glow.SetGoal(LineGlowSpline.at(0), true);
            }
            let targetGlow;
            let targetGradientPos;
            if (lineState === "Active") {
              targetGlow = LineGlowSpline.at(percentage);
              targetGradientPos = percentage * 100;
            } else if (lineState === "NotSung") {
              targetGlow = LineGlowSpline.at(0);
              targetGradientPos = -20;
            } else {
              targetGlow = LineGlowSpline.at(1);
              targetGradientPos = 100;
            }
            line.AnimatorStore.Glow.SetGoal(targetGlow);
            const currentGlow = line.AnimatorStore.Glow.Step(deltaTime);
            if (!isBloomRenderer()) {
              setStyleIfChanged(line.HTMLElement, "--gradient-position", `${targetGradientPos}%`);
              setStyleIfChanged(
                line.HTMLElement,
                "--text-shadow-blur-radius",
                `${4 + 8 * currentGlow}px`,
                0.5
              );
              setStyleIfChanged(
                line.HTMLElement,
                "--text-shadow-opacity",
                `${currentGlow * 50}%`,
                1
              );
            }
          }
        } else if (lineState === "NotSung") {
          if (!line.HTMLElement.classList.contains("NotSung")) {
            line.HTMLElement.classList.add("NotSung");
          }
          setClass(line.HTMLElement, "Sung", false);
          if (line.HTMLElement.classList.contains("Active")) {
            line.HTMLElement.classList.remove("Active");
          }
          if (line.DotLine && !line.HTMLElement.classList.contains("pre-hidden")) {
            line.HTMLElement.classList.add("pre-hidden");
          }
        } else if (lineState === "Sung") {
          if (!line.HTMLElement.classList.contains("Sung")) {
            line.HTMLElement.classList.add("Sung");
          }
          setClass(line.HTMLElement, "Active", false);
          setClass(line.HTMLElement, "NotSung", false);
          if (line.DotLine && line.HTMLElement.classList.contains("pre-hidden")) {
            line.HTMLElement.classList.remove("pre-hidden");
          }
          if (arr.length === index + 1) {
          }
        }
      }
    }
    if (CurrentLyricsType === "Syllable" || CurrentLyricsType === "Line") {
      markSungAfterActive(
        LyricsObject.Types[CurrentLyricsType].Lines,
        ProcessedPosition,
        isExperimentEnabled("keepOverlappingLines") ? firstActive : -1
      );
    }
    const lyricsContent = mountedLine?.closest(".LyricsContent");
    if (lyricsContent) setClass(lyricsContent, "LinesAllSung", !anyLineUnsung);
    flushStyleBatch();
  }

  // upstream/spicy-lyrics/src/utils/Lyrics/Animator/Lyrics/LyricsSetter.ts
  function TimeSetter(PreCurrentPosition) {
    const CurrentPosition = PreCurrentPosition + timeOffset;
    const CurrentLyricsType = $currentLyricsType.get();
    if (CurrentLyricsType !== "Syllable" && CurrentLyricsType !== "Line") return;
    const lines = LyricsObject.Types[CurrentLyricsType].Lines;
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (CurrentPosition < line.StartTime) line.Status = "NotSung";
      else if (CurrentPosition >= line.EndTime) line.Status = "Sung";
      else line.Status = "Active";
    }
  }

  // upstream/spicy-lyrics/src/utils/Lyrics/Animator/Main.ts
  var Lyrics = {
    Animate,
    TimeSetter
  };

  // upstream/spicy-lyrics/src/utils/Lyrics/lyrics.ts
  var getLyricsBetweenShow = () => $minimalLyricsMode.get() ? 5 : 3;
  var SimpleLyricsMode_LetterEffectsStrengthConfig = {
    LongerThan: 1500,
    Longer: {
      Glow: 0.4,
      YOffset: 0.45,
      Scale: 1.103
    },
    Shorter: {
      Glow: 0.285,
      YOffset: 0.1,
      Scale: 1.09
    }
  };
  var LyricsObject = {
    Types: {
      Syllable: {
        Lines: []
      },
      Line: {
        Lines: []
      },
      Static: {
        Lines: []
      }
    }
  };
  var CurrentLineLyricsObject = LyricsObject.Types.Syllable.Lines.length - 1;
  var LINE_SYNCED_CurrentLineLyricsObject = LyricsObject.Types.Line.Lines.length - 1;
  function SetWordArrayInCurentLine() {
    CurrentLineLyricsObject = LyricsObject.Types.Syllable.Lines.length - 1;
    if (CurrentLineLyricsObject >= 0) {
      LyricsObject.Types.Syllable.Lines[CurrentLineLyricsObject].Syllables = {
        Lead: []
      };
    }
  }
  function SetWordArrayInCurentLine_LINE_SYNCED() {
    LINE_SYNCED_CurrentLineLyricsObject = LyricsObject.Types.Line.Lines.length - 1;
    if (LINE_SYNCED_CurrentLineLyricsObject >= 0) {
      LyricsObject.Types.Line.Lines[LINE_SYNCED_CurrentLineLyricsObject].Syllables = {
        Lead: []
      };
    }
  }
  function ClearLyricsContentArrays() {
    LyricsObject.Types.Syllable.Lines = [];
    LyricsObject.Types.Line.Lines = [];
    LyricsObject.Types.Static.Lines = [];
  }
  var LyricsInterval = () => {
    if ($lyricsContainerExists.get()) {
      const progress2 = SpotifyPlayer.GetPosition();
      Lyrics.TimeSetter(progress2);
      Lyrics.Animate(progress2);
    }
  };
  onAnimationFrame(LyricsInterval);
  var isRomanized = $romanization.get();
  var setRomanizedStatus = (val) => {
    isRomanized = val;
    $romanization.set(val);
  };
  var preHiddenDotLineMs = 500;
  var getInterludeTimePadding = () => (preHiddenDotLineMs + 50) * -1;
  var EarlySungBefore = -1;
  var setEarlySungBefore = (index) => {
    EarlySungBefore = index;
  };

  // upstream/spicy-lyrics/src/components/Global/Platform.ts
  var Spotify = globalThis.Spicetify;
  var SpotifyPlatform;
  var SpotifyInternalFetch;
  var OnSpotifyReady = new Promise((resolve2) => {
    const CheckForServices = () => {
      SpotifyPlatform = Spotify.Platform;
      SpotifyInternalFetch = Spotify.CosmosAsync;
      if (!SpotifyPlatform || !SpotifyInternalFetch) {
        requestAnimationFrame(() => setTimeout(CheckForServices, 0));
        return;
      }
      resolve2();
    };
    CheckForServices();
  });
  var tokenProviderResponse;
  var accessTokenPromise;
  var rejectedAccessToken;
  var tokenExpiryMarginMs = () => getRemoteConfig().token.expiryMarginMs;
  function isUsable(response) {
    if (!response?.accessToken) return false;
    if (response.accessToken === rejectedAccessToken) return false;
    if (typeof response.expiresAtTime !== "number" || !Number.isFinite(response.expiresAtTime)) {
      return true;
    }
    return response.expiresAtTime - Date.now() > tokenExpiryMarginMs();
  }
  function adopt(response) {
    tokenProviderResponse = response;
    if (rejectedAccessToken && rejectedAccessToken !== response.accessToken) {
      rejectedAccessToken = void 0;
    }
    return response.accessToken;
  }
  function tokenFromAuthorizationAPI() {
    try {
      const api = SpotifyPlatform?.AuthorizationAPI;
      if (typeof api?.getState !== "function") return void 0;
      const state3 = api.getState();
      const token = state3?.token;
      if (!token?.accessToken) return void 0;
      if (state3.isAuthorized === false) return void 0;
      return {
        accessToken: token.accessToken,
        expiresAtTime: token.accessTokenExpirationTimestampMs,
        tokenType: "Bearer"
      };
    } catch (error) {
      console.warn("AuthorizationAPI.getState() failed, falling back", error);
      return void 0;
    }
  }
  function getTokenProvider() {
    let provider;
    try {
      provider = SpotifyPlatform?.Registry?.resolve(/* @__PURE__ */ Symbol.for("TokenProvider"));
    } catch {
    }
    provider ??= SpotifyPlatform?.AuthorizationAPI?._tokenProvider;
    return typeof provider?.getToken === "function" ? provider : void 0;
  }
  function toResponse(token) {
    if (!token?.accessToken) return void 0;
    return {
      accessToken: token.accessToken,
      expiresAtTime: token.accessTokenExpirationTimestampMs,
      tokenType: "Bearer"
    };
  }
  var TIMED_OUT = /* @__PURE__ */ Symbol("timed out");
  function withTimeout(promise, ms) {
    let timer;
    const timeout = new Promise((resolve2) => {
      timer = setTimeout(() => resolve2(TIMED_OUT), ms);
    });
    return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
  }
  async function tokenFromProvider(provider) {
    try {
      const token = await withTimeout(provider.getToken(), getRemoteConfig().token.sourceTimeoutMs);
      if (token === TIMED_OUT) {
        console.warn("TokenProvider.getToken() timed out");
        return TIMED_OUT;
      }
      return toResponse(token);
    } catch (error) {
      console.warn("TokenProvider.getToken() failed", error);
      return void 0;
    }
  }
  var renewPromise;
  var lastRenewAt = 0;
  function renewToken(provider) {
    if (renewPromise) return renewPromise;
    if (typeof provider._client?.getToken !== "function") return Promise.resolve(void 0);
    if (Date.now() - lastRenewAt < getRemoteConfig().token.renewCooldownMs) return Promise.resolve(void 0);
    lastRenewAt = Date.now();
    const renew = (async () => {
      try {
        await provider._client.getToken({ renew: true });
        return toResponse(await provider.getToken({ forceRefresh: true }));
      } catch (error) {
        console.warn("Token renew failed", error);
        return void 0;
      }
    })();
    const pending3 = withTimeout(renew, getRemoteConfig().token.renewTimeoutMs).then((result) => {
      if (result !== TIMED_OUT) return result;
      console.warn("Token renew timed out");
      return void 0;
    }).finally(() => {
      if (renewPromise === pending3) renewPromise = void 0;
    });
    renewPromise = pending3;
    return pending3;
  }
  async function tokenFromLegacySources() {
    try {
      const result = await withTimeout(
        SpotifyInternalFetch.get("sp://oauth/v2/token"),
        getRemoteConfig().token.sourceTimeoutMs
      );
      if (result === TIMED_OUT) {
        console.warn("sp://oauth/v2/token timed out, falling back to Platform.Session");
      } else if (result?.accessToken) {
        return {
          accessToken: result.accessToken,
          expiresAtTime: result.expiresAtTime,
          tokenType: "Bearer"
        };
      }
    } catch (error) {
      console.warn("sp://oauth/v2/token failed, falling back to Platform.Session", error);
    }
    const session = SpotifyPlatform?.Session;
    if (!session?.accessToken) {
      console.warn("Failed to find SpotifyPlatform.Session for fetching token");
      return void 0;
    }
    return {
      accessToken: session.accessToken,
      expiresAtTime: session.accessTokenExpirationTimestampMs,
      tokenType: "Bearer"
    };
  }
  async function resolveAccessToken() {
    await OnSpotifyReady;
    const fromAuthorizationAPI = tokenFromAuthorizationAPI();
    if (fromAuthorizationAPI && isUsable(fromAuthorizationAPI)) {
      return adopt(fromAuthorizationAPI);
    }
    const provider = getTokenProvider();
    let fromProvider;
    if (provider) {
      const loaded = await tokenFromProvider(provider);
      if (loaded !== TIMED_OUT) {
        fromProvider = loaded;
        if (fromProvider && isUsable(fromProvider)) return adopt(fromProvider);
        const renewed = await renewToken(provider);
        if (renewed && isUsable(renewed)) return adopt(renewed);
        fromProvider = renewed ?? fromProvider;
      }
    }
    const fromLegacy = await tokenFromLegacySources();
    if (fromLegacy && isUsable(fromLegacy)) return adopt(fromLegacy);
    const lastResort = fromProvider ?? fromLegacy ?? fromAuthorizationAPI;
    if (lastResort?.accessToken) {
      rejectedAccessToken = void 0;
      return adopt(lastResort);
    }
    throw new Error("Unable to obtain a Spotify access token");
  }
  var GetSpotifyAccessToken = () => {
    const fresh = tokenFromAuthorizationAPI();
    if (fresh && isUsable(fresh)) return Promise.resolve(adopt(fresh));
    if (tokenProviderResponse && isUsable(tokenProviderResponse)) {
      return Promise.resolve(tokenProviderResponse.accessToken);
    }
    tokenProviderResponse = void 0;
    if (accessTokenPromise) return accessTokenPromise;
    let timer;
    const timeout = new Promise((_, reject) => {
      timer = setTimeout(
        () => reject(new Error("Timed out obtaining a Spotify access token")),
        getRemoteConfig().token.resolveTimeoutMs
      );
    });
    const pending3 = Promise.race([resolveAccessToken(), timeout]).finally(() => {
      clearTimeout(timer);
      if (accessTokenPromise === pending3) accessTokenPromise = void 0;
    });
    accessTokenPromise = pending3;
    return pending3;
  };
  function InvalidateSpotifyAccessToken(token) {
    const rejected = token ?? tokenProviderResponse?.accessToken;
    if (!rejected) return;
    rejectedAccessToken = rejected;
    if (tokenProviderResponse?.accessToken === rejected) {
      tokenProviderResponse = void 0;
    }
  }
  var Platform = {
    OnSpotifyReady,
    GetSpotifyAccessToken,
    InvalidateSpotifyAccessToken,
    get SpotifyVersion() {
      return Spicetify.Platform.version.split(".").map((i) => Number.parseInt(i, 10));
    }
  };
  var Platform_default = Platform;

  // upstream/spicy-lyrics/src/components/Global/SpotifyFetch.ts
  var SpotifyFetch = async (url, init = {}) => {
    const signal = init.signal ?? void 0;
    const getToken = () => {
      const pending3 = Platform_default.GetSpotifyAccessToken();
      if (!signal) return pending3;
      if (signal.aborted) return Promise.reject(signal.reason);
      return new Promise((resolve2, reject) => {
        const onAbort = () => reject(signal.reason);
        signal.addEventListener("abort", onAbort, { once: true });
        pending3.then(resolve2, reject).finally(() => signal.removeEventListener("abort", onAbort));
      });
    };
    const send2 = (accessToken2) => {
      const headers = new Headers(init.headers);
      const defaults = {
        "Accept": "application/json",
        "Authorization": `Bearer ${accessToken2}`,
        "Spotify-App-Version": Spicetify.Platform.version,
        "App-Platform": Spicetify.Platform.PlatformData.app_platform
      };
      for (const [name, value] of Object.entries(defaults)) {
        if (!headers.has(name)) headers.set(name, value);
      }
      return fetch(url, { ...init, headers });
    };
    const accessToken = await getToken();
    const res = await send2(accessToken);
    if (res.status !== 401) return res;
    Platform_default.InvalidateSpotifyAccessToken(accessToken);
    const retryToken = await getToken();
    if (retryToken === accessToken) return res;
    return send2(retryToken);
  };

  // upstream/spicy-lyrics/src/utils/audioAnalysis.ts
  function getHttpErrorStatus(error) {
    if (!error || typeof error !== "object") {
      return void 0;
    }
    const e = error;
    if (typeof e.status === "number") {
      return e.status;
    }
    if (typeof e.code === "number") {
      return e.code;
    }
    return void 0;
  }
  var AudioAnalysisStore = GetExpireStore("SpicyLyrics_AudioAnalysis", 1, {
    get Duration() {
      return getRemoteConfig().cache.audioAnalysisTtlMonths;
    },
    Unit: "Months"
  });
  var AudioAnalysisNotFoundStore = GetExpireStore("SpicyLyrics_AudioAnalysisNotFound", 1, {
    get Duration() {
      return getRemoteConfig().cache.audioAnalysisNotFoundTtlHours;
    },
    Unit: "Hours"
  });
  function isAudioAnalysisData(data) {
    if (!data || typeof data !== "object") {
      return false;
    }
    const parsed = data;
    return !!parsed.track && Array.isArray(parsed.sections) && Array.isArray(parsed.beats);
  }
  async function getDynamicAudioAnalysis(uri) {
    if (!uri) {
      return null;
    }
    if (uri.startsWith("spotify:local:")) {
      return null;
    }
    const trackId = uri.split(":")[2];
    if (!trackId) {
      return null;
    }
    if (await AudioAnalysisNotFoundStore.GetItem(trackId)) {
      return null;
    }
    const cached = await AudioAnalysisStore.GetItem(trackId);
    if (cached?.analysis && isAudioAnalysisData(cached.analysis)) {
      return cached.analysis;
    }
    const url = `https://spclient.wg.spotify.com/audio-attributes/v1/audio-analysis/${trackId}?format=json`;
    try {
      const res = await SpotifyFetch(url, { signal: AbortSignal.timeout(getRemoteConfig().audioAnalysis.timeoutMs) });
      if (!res.ok) throw Object.assign(new Error(`HTTP ${res.status}`), { status: res.status });
      const data = await res.json();
      if (!isAudioAnalysisData(data)) {
        throw new Error("Payload is missing required audio analysis arrays (sections/beats).");
      }
      await AudioAnalysisStore.SetItem(trackId, {
        analysis: data
      });
      return data;
    } catch (error) {
      const httpStatus = getHttpErrorStatus(error);
      const message = error && typeof error === "object" && "message" in error ? String(error.message) : void 0;
      if (httpStatus === 404) {
        console.error("Analysis not found (404)");
        await AudioAnalysisNotFoundStore.SetItem(trackId, true);
      } else if (httpStatus === 429) {
        console.error("Rate limited (429)");
      } else {
        console.error("Network or Validation Error:", message || error);
      }
      return null;
    }
  }

  // upstream/spicy-lyrics/src/utils/API/SpotifyMetadata.ts
  var logger2 = new Logger_default("Spotify Metadata");
  var METADATA_SERVICE_ID = "spotify.mdata_esperanto.proto.MetadataService";
  var service = null;
  var serviceClass = null;
  var lookupFailed = false;
  function getService() {
    if (service || lookupFailed) return service;
    try {
      const chunks = window.rspackChunk ?? window.rspackChunkclient_web ?? window.webpackChunkclient_web ?? window.webpackChunkopen;
      const require2 = chunks.push([[/* @__PURE__ */ Symbol()], {}, (r) => r]);
      let createTransport = null;
      for (const id of Object.keys(require2.m)) {
        let exports;
        try {
          exports = require2(id);
        } catch {
          continue;
        }
        if (!exports || typeof exports !== "object") continue;
        for (const value of Object.values(exports)) {
          if (typeof value !== "function") continue;
          if (!serviceClass && value.SERVICE_ID === METADATA_SERVICE_ID) {
            serviceClass = value;
          } else if (!createTransport) {
            const source = Function.prototype.toString.call(value);
            if (source.includes("executeEsperantoCall") && source.includes("cancelEsperantoCall")) {
              createTransport = value;
            }
          }
        }
        if (serviceClass && createTransport) break;
      }
      if (!serviceClass || !createTransport) throw new Error("Metadata service not found");
      service = new serviceClass(createTransport());
    } catch (err) {
      lookupFailed = true;
      logger2.warn("Unavailable", err);
    }
    return service;
  }
  function FetchMetadataExtension(entityUri, kind, timeoutMs = 5e3) {
    const svc = getService();
    if (!svc || !serviceClass) return Promise.resolve(null);
    const request = serviceClass.METHODS.observe.requestType.fromPartial({
      extensionQuery: [{ entityUri, extensionKind: kind }]
    });
    return new Promise((resolve2) => {
      let subscription = null;
      const timer = setTimeout(() => {
        subscription?.cancel();
        resolve2(null);
      }, timeoutMs);
      subscription = svc.observe(request, (response) => {
        if (response?.pendingResponse) return;
        clearTimeout(timer);
        subscription?.cancel();
        const result = response?.extensionResult?.[0];
        const value = result?.status === 1 ? result.extensionData?.value : null;
        resolve2(value instanceof Uint8Array && value.length ? value : null);
      });
    });
  }
  function DecodeVocalActivity(bytes) {
    let i = 0;
    const varint = () => {
      let value = 0;
      let shift = 0;
      let byte;
      do {
        byte = bytes[i++];
        value += (byte & 127) * 2 ** shift;
        shift += 7;
      } while (byte & 128 && i < bytes.length);
      return value;
    };
    let sampleRate = 0;
    let firstWindow = 0;
    let hop = 0;
    const probabilities = [];
    while (i < bytes.length) {
      const key = varint();
      const field = key >> 3;
      const wire = key & 7;
      if (wire === 5) {
        if (i + 4 > bytes.length) return null;
        if (field === 1)
          sampleRate = new DataView(bytes.buffer, bytes.byteOffset + i, 4).getFloat32(0, true);
        i += 4;
      } else if (wire === 0) {
        const value = varint();
        if (field === 3) firstWindow = value;
        else if (field === 4) hop = value;
      } else if (wire === 2) {
        const length = varint();
        const end = i + length;
        if (end > bytes.length) return null;
        if (field === 5) while (i < end) probabilities.push(varint());
        i = end;
      } else {
        return null;
      }
    }
    if (!sampleRate || !hop || !probabilities.length) return null;
    return { rate: sampleRate / hop, offset: firstWindow / sampleRate, probabilities };
  }

  // upstream/spicy-lyrics/src/utils/Scrolling/StaticPace.ts
  var logger3 = new Logger_default("Static Pace");
  var VOCAL_FLOOR = 30;
  var VOCAL_FULL = 70;
  var MIN_SUNG_SECONDS = 10;
  var SILENCE_DB = -35;
  var MIN_BREAK_SECONDS = 3;
  function paceFromWeights(start2, rate, weights) {
    const sums = new Float64Array(weights.length + 1);
    for (let k = 0; k < weights.length; k++) sums[k + 1] = sums[k] + weights[k];
    const total = sums[weights.length];
    if (total <= 0) return null;
    return (positionMs) => {
      const x = (positionMs / 1e3 - start2) * rate;
      if (x <= 0) return 0;
      if (x >= weights.length) return 1;
      const k = Math.floor(x);
      return (sums[k] + weights[k] * (x - k)) / total;
    };
  }
  async function vocalPace(uri) {
    if (!uri.startsWith("spotify:track:")) return null;
    const bytes = await FetchMetadataExtension(uri, 218 /* VocalActivity */);
    const vocals = bytes && DecodeVocalActivity(bytes);
    if (!vocals) return null;
    const weights = vocals.probabilities.map(
      (p) => Math.min(Math.max((p - VOCAL_FLOOR) / (VOCAL_FULL - VOCAL_FLOOR), 0), 1)
    );
    const sung = weights.reduce((a, b) => a + b, 0) / vocals.rate;
    if (sung < MIN_SUNG_SECONDS) return null;
    return paceFromWeights(vocals.offset, vocals.rate, weights);
  }
  async function loudnessPace(uri) {
    const analysis = await getDynamicAudioAnalysis(uri);
    const segments = analysis?.segments;
    if (!segments?.length) return null;
    const rate = 10;
    const end = segments[segments.length - 1].start + segments[segments.length - 1].duration;
    const loud = new Uint8Array(Math.ceil(end * rate));
    for (const s of segments) {
      if (s.loudness_max <= SILENCE_DB) continue;
      loud.fill(1, Math.floor(s.start * rate), Math.ceil((s.start + s.duration) * rate));
    }
    const first = loud.indexOf(1);
    const last = loud.lastIndexOf(1);
    if (first < 0) return null;
    let gapStart = -1;
    for (let k = first; k <= last; k++) {
      if (!loud[k] && gapStart < 0) gapStart = k;
      if (loud[k] && gapStart >= 0) {
        if (k - gapStart < MIN_BREAK_SECONDS * rate) loud.fill(1, gapStart, k);
        gapStart = -1;
      }
    }
    return paceFromWeights(0, rate, loud);
  }
  function linearPace(durationMs) {
    return (positionMs) => durationMs > 0 ? Math.min(Math.max(positionMs / durationMs, 0), 1) : 0;
  }
  var paces = /* @__PURE__ */ new Map();
  function GetStaticPace(uri, durationMs, mode) {
    const key = `${mode}:${uri}`;
    const cached = paces.get(key);
    if (cached) return cached;
    const pace = (async () => {
      await new Promise((resolve2) => setTimeout(resolve2, 0));
      const vocal = mode === "advanced" ? await vocalPace(uri).catch(() => null) : null;
      const loudness = vocal ? null : await loudnessPace(uri).catch(() => null);
      logger3.debug(`${mode}: pacing by ${vocal ? "vocals" : loudness ? "loudness" : "even pace"}`, uri);
      return vocal ?? loudness ?? linearPace(durationMs);
    })();
    paces.set(key, pace);
    while (paces.size > 20) paces.delete(paces.keys().next().value);
    return pace;
  }

  // upstream/spicy-lyrics/src/utils/tooltip.ts
  function createTooltip(target, props) {
    const tooltip = Spicetify.Tippy?.(target, props);
    tooltip?.popper?.classList.add("SpicyLyrics_Tooltip");
    return tooltip;
  }

  // upstream/spicy-lyrics/src/utils/ScrollIntoView/Center.ts
  function ScrollIntoCenterViewCSS(container, element, offset2 = 0, instantScroll = false) {
    const elementOffsetTop = element.offsetTop;
    const targetScrollTop = elementOffsetTop - (container.clientHeight / 2 - element.clientHeight / 2) - offset2;
    if (instantScroll) {
      container.classList.add("InstantScroll");
    }
    container.scrollTop = targetScrollTop;
    if (instantScroll) {
      setTimeout(() => {
        container.classList.remove("InstantScroll");
      }, 50);
    }
  }

  // upstream/spicy-lyrics/src/utils/ScrollIntoView/Top.ts
  function ScrollIntoTopViewCSS(container, element, offset2 = 0, instantScroll = false) {
    const elementOffsetTop = element.offsetTop;
    const targetScrollTop = elementOffsetTop - offset2;
    if (instantScroll) {
      container.classList.add("InstantScroll");
    }
    container.scrollTop = targetScrollTop;
    if (instantScroll) {
      setTimeout(() => {
        container.classList.remove("InstantScroll");
      }, 50);
    }
  }

  // upstream/spicy-lyrics/src/utils/Scrolling/ScrollTarget.ts
  var PIN_LOOKAHEAD = 2;
  var IsBGLine = (line) => line.BGLine === true;
  var ResolveToLeadIndex = (Lines, index) => {
    let i = index;
    while (i > 0 && IsBGLine(Lines[i])) i--;
    return i;
  };
  var GetGroupEndTime = (Lines, leadIdx) => {
    let end = Lines[leadIdx].EndTime;
    for (let i = leadIdx + 1; i < Lines.length && IsBGLine(Lines[i]); i++) {
      if (Lines[i].EndTime > end) end = Lines[i].EndTime;
    }
    return end;
  };
  var GetLookaheadLine = (Lines, leadIdx) => {
    let remaining = PIN_LOOKAHEAD;
    for (let i = leadIdx + 1; i < Lines.length; i++) {
      if (IsBGLine(Lines[i])) continue;
      if (--remaining === 0) return Lines[i];
    }
    return null;
  };
  var PickScrollLineIndex = (Lines, position) => {
    const activeIndices = [];
    for (let i = 0; i < Lines.length; i++) {
      const line = Lines[i];
      if (typeof line.StartTime === "number" && typeof line.EndTime === "number" && line.StartTime <= position && line.EndTime >= position) {
        activeIndices.push(i);
      }
    }
    if (activeIndices.length === 0) return null;
    let frontLead = -1;
    for (const index of activeIndices) {
      const lead = ResolveToLeadIndex(Lines, index);
      if (lead > frontLead) frontLead = lead;
    }
    const activeLeads = [];
    for (const index of activeIndices) {
      const lead = ResolveToLeadIndex(Lines, index);
      if (IsBGLine(Lines[index]) && lead < frontLead) continue;
      if (activeLeads[activeLeads.length - 1] !== lead) activeLeads.push(lead);
    }
    const anchorIdx = activeLeads[0];
    const lookahead = GetLookaheadLine(Lines, anchorIdx);
    if (lookahead === null || GetGroupEndTime(Lines, anchorIdx) <= GetWordsStartTime(lookahead)) {
      return anchorIdx;
    }
    const firstIdx = activeLeads[0];
    const lastIdx = activeLeads[activeLeads.length - 1];
    return HasLeadBetween(Lines, firstIdx, lastIdx) ? lastIdx : firstIdx;
  };
  var GetWordsStartTime = (line) => Math.max(line.Syllables?.Lead?.[0]?.StartTime ?? line.StartTime, line.StartTime);
  var HasLeadBetween = (Lines, from, to) => {
    for (let i = from + 1; i < to; i++) if (!IsBGLine(Lines[i])) return true;
    return false;
  };

  // upstream/spicy-lyrics/src/utils/Scrolling/ScrollToActiveLine.ts
  var lastLine = null;
  var isUserScrolling = false;
  var lastUserScrollTime = 0;
  var lastPosition = 0;
  var USER_SCROLL_COOLDOWN = 750;
  var forceScrollQueued = false;
  var smoothForceScrollQueued = false;
  var currentSimpleBarInstance = null;
  var wheelHandler = null;
  var touchMoveHandler = null;
  var scrollHandler = null;
  var wasDrasticPositionChange = (lastPosition2, newPosition) => {
    const positionChange = Math.abs(newPosition - lastPosition2);
    return positionChange > 1e3;
  };
  window.addEventListener("focus", () => {
    if (!isUserScrolling) ResetLastLine();
  });
  window.addEventListener("resize", ResetLastLine);
  var lyricsContentObserver = new ResizeObserver(() => {
    ResetLastLine();
  });
  function setupLyricsContentObserver() {
    const lyricsContent = PageContainer?.querySelector(".LyricsContainer .LyricsContent");
    if (lyricsContent) {
      lyricsContentObserver.disconnect();
      lyricsContentObserver.observe(lyricsContent);
    }
  }
  var scrollToActiveButton = null;
  var shownDirection = null;
  var staticReturning = false;
  var ScrollToActiveIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`;
  function ScrollToActiveHome() {
    const seat = PageContainer?.querySelector(".ContentBox > .ViewSwitch .ViewSwitchSeat_Scroll");
    if (seat) return { container: seat, seat: true };
    const container = PageContainer?.querySelector(".LyricsContainer");
    return container ? { container, seat: false } : null;
  }
  var scrollToActiveTooltip = null;
  function DropScrollToActiveButton() {
    scrollToActiveTooltip?.destroy?.();
    scrollToActiveTooltip = null;
    scrollToActiveButton?.remove();
    scrollToActiveButton = null;
  }
  Global_default.Event.listen("view-switch:changed", () => {
    const direction = shownDirection;
    if (scrollToActiveButton && scrollToActiveButton.parentElement !== ScrollToActiveHome()?.container)
      DropScrollToActiveButton();
    shownDirection = null;
    SetScrollToActiveDirection(direction);
  });
  function GetScrollToActiveButton() {
    const home2 = ScrollToActiveHome();
    if (!home2) return null;
    const container = home2.container;
    if (scrollToActiveButton?.parentElement === container) return scrollToActiveButton;
    DropScrollToActiveButton();
    const button = document.createElement("button");
    button.type = "button";
    button.className = home2.seat ? "ViewSwitchScroll" : "ScrollToActive";
    button.innerHTML = ScrollToActiveIcon;
    button.inert = true;
    if (home2.seat)
      scrollToActiveTooltip = createTooltip(button, {
        ...Spicetify.TippyProps,
        placement: "top",
        content: "Scroll to the current line"
      });
    button.addEventListener("click", () => {
      lastUserScrollTime = 0;
      if ($currentLyricsType.get() === "Static") staticReturning = true;
      else ScrollBackToLine();
      if (document.activeElement === button)
        currentSimpleBarInstance?.getScrollElement()?.focus({
          preventScroll: true
        });
      SetScrollToActiveDirection(null);
    });
    button.addEventListener(
      "wheel",
      (event) => {
        const scrollElement = currentSimpleBarInstance?.getScrollElement();
        if (!scrollElement) return;
        event.preventDefault();
        scrollElement.dispatchEvent(new WheelEvent("wheel", event));
        const lines = event.deltaMode === WheelEvent.DOM_DELTA_LINE;
        const pages = event.deltaMode === WheelEvent.DOM_DELTA_PAGE;
        scrollElement.scrollBy(0, event.deltaY * (lines ? 40 : pages ? scrollElement.clientHeight : 1));
      },
      { passive: false }
    );
    container.appendChild(button);
    scrollToActiveButton = button;
    return button;
  }
  function SetScrollToActiveDirection(direction) {
    if (direction && !$showScrollToActive.get()) direction = null;
    if (direction === shownDirection) return;
    shownDirection = direction;
    const button = direction ? GetScrollToActiveButton() : scrollToActiveButton;
    if (!button) return;
    if (direction) {
      const appearing = !button.classList.contains("Visible");
      button.classList.toggle("Above", direction === "Above");
      button.ariaLabel = direction === "Above" ? "Scroll up to the current line" : "Scroll down to the current line";
      scrollToActiveTooltip?.setContent?.(button.ariaLabel);
      if (appearing) void getComputedStyle(button.firstElementChild ?? button).rotate;
    }
    button.classList.toggle("Visible", direction !== null);
    button.inert = direction === null;
    button.closest(".ViewSwitch")?.classList.toggle("HasScroll", direction !== null);
  }
  var sideObserver = null;
  var sideRoot = null;
  var sideLine = null;
  var side = null;
  var sideRefreshFrame = null;
  var sideItem = null;
  function ShowActiveLineSide() {
    SetScrollToActiveDirection(isUserScrolling && allowForceScrolling ? side : null);
  }
  function StopObservingActiveLine() {
    if (sideRefreshFrame !== null) cancelAnimationFrame(sideRefreshFrame);
    sideRefreshFrame = null;
    sideObserver?.disconnect();
    sideObserver = null;
    sideRoot = null;
    sideLine = null;
    side = null;
    sideItem = null;
  }
  function ObserveActiveLine(container, LineElem) {
    if (!sideObserver || sideRoot !== container) {
      StopObservingActiveLine();
      sideRoot = container;
      sideObserver = new IntersectionObserver(
        (entries) => {
          const entry = entries[entries.length - 1];
          if (!entry?.rootBounds || entry.target !== sideLine) return;
          const { boundingClientRect: line, rootBounds: view } = entry;
          side = line.bottom <= view.top ? "Above" : line.top >= view.bottom ? "Below" : null;
          ShowActiveLineSide();
        },
        { root: container, threshold: 0 }
      );
    }
    if (sideLine === LineElem) return;
    if (sideLine) sideObserver.unobserve(sideLine);
    sideLine = LineElem;
    sideObserver.observe(LineElem);
  }
  function RefreshActiveLineSide() {
    if (!sideObserver || sideRefreshFrame !== null) return;
    sideRefreshFrame = requestAnimationFrame(() => {
      sideRefreshFrame = null;
      if (!sideObserver || !sideLine?.isConnected) return;
      sideObserver.unobserve(sideLine);
      sideObserver.observe(sideLine);
    });
  }
  function TrackActiveLineSide(container, line) {
    sideItem = line;
    const LineElem = line.HTMLElement;
    if (LineElem?.isConnected) {
      ObserveActiveLine(container, LineElem);
    } else {
      if (sideLine) sideObserver?.unobserve(sideLine);
      sideLine = null;
      const items = getLyricsVirtualizer()?.getVirtualItems() ?? [];
      const first = items[0]?.index;
      const last = items[items.length - 1]?.index;
      side = first === void 0 || last === void 0 ? null : line._LineIndex < first ? "Above" : line._LineIndex > last ? "Below" : null;
    }
    ShowActiveLineSide();
  }
  function ScrollBackToLine() {
    const container = currentSimpleBarInstance?.getScrollElement();
    const LineElem = sideItem?.HTMLElement;
    if (!container || !sideItem || !LineElem || !allowForceScrolling) return;
    isUserScrolling = false;
    lastLine = LineElem;
    PageContainer?.querySelector(".LyricsContainer .LyricsContent")?.classList.remove("HideLineBlur");
    ScrollTo(container, LineElem, false, GetScrollType(), sideItem._LineIndex, true);
  }
  function LineAfter(Lines, position) {
    const next = Lines.findIndex((line) => line.StartTime > position && !IsBGLine(line));
    const index = next !== -1 ? next : Lines.length - 1;
    return index >= 0 ? { ...Lines[index], _LineIndex: index } : null;
  }
  function handleUserScroll(ScrollSimplebar2) {
    if (!ScrollSimplebar2) return;
    staticReturning = false;
    if (!isUserScrolling) {
      isUserScrolling = true;
      const lyricsContent = PageContainer?.querySelector(
        ".LyricsContainer .LyricsContent"
      );
      if (lyricsContent) {
        lyricsContent.classList.add("HideLineBlur");
      } else {
        console.warn(
          "SpicyLyrics: Could not find .LyricsContent in handleUserScroll to add HideLineBlur."
        );
      }
    }
    lastUserScrollTime = performance.now();
  }
  function InitializeScrollEvents(ScrollSimplebar2) {
    if (!$lyricsContainerExists.get()) return;
    currentSimpleBarInstance = ScrollSimplebar2;
    wheelHandler = () => handleUserScroll(currentSimpleBarInstance);
    touchMoveHandler = () => handleUserScroll(currentSimpleBarInstance);
    scrollHandler = RefreshActiveLineSide;
    setupLyricsContentObserver();
    const scrollElement = ScrollSimplebar2?.getScrollElement();
    if (scrollElement && wheelHandler && touchMoveHandler && scrollHandler) {
      scrollElement.removeEventListener("wheel", wheelHandler);
      scrollElement.removeEventListener("touchmove", touchMoveHandler);
      scrollElement.removeEventListener("scroll", scrollHandler);
      scrollElement.addEventListener("wheel", wheelHandler);
      scrollElement.addEventListener("touchmove", touchMoveHandler);
      scrollElement.addEventListener("scroll", scrollHandler, { passive: true });
    }
  }
  var BloomScroll = { MinMs: 480, MaxMs: 750, GapFromMs: 200, GapToMs: 750 };
  var GetLeadEndTime = (line) => line.LeadEndTime ?? line.EndTime;
  var GetBloomScroll = (Lines, position) => {
    let next = -1;
    for (let i = 0; i < Lines.length; i++) {
      if (!IsBGLine(Lines[i]) && Lines[i].StartTime > position) {
        next = i;
        break;
      }
    }
    if (next < 0) return { Ms: BloomScroll.MaxMs, LeadMs: 0 };
    let prevEnd = -Infinity;
    for (let i = next - 1; i >= 0; i--) {
      const end = GetLeadEndTime(Lines[i]);
      if (end > prevEnd) prevEnd = end;
      if (!IsBGLine(Lines[i])) break;
    }
    const room = Lines[next].StartTime - prevEnd;
    const gap = Math.min(BloomScroll.GapToMs, Math.max(BloomScroll.GapFromMs, room));
    const share = (gap - BloomScroll.GapFromMs) / (BloomScroll.GapToMs - BloomScroll.GapFromMs);
    const ms = Math.round(BloomScroll.MinMs + (BloomScroll.MaxMs - BloomScroll.MinMs) * share);
    return { Ms: ms, LeadMs: Math.min(ms, Math.max(0, room)) };
  };
  var bloomFocus = null;
  var SetBloomFocus = (el2) => {
    if (el2 === bloomFocus) return;
    bloomFocus?.classList.remove("BloomFocus");
    bloomFocus = el2;
    el2?.classList.add("BloomFocus");
  };
  var GetScrollLine = (Lines, ProcessedPosition) => {
    if ($currentLyricsType.get() === "Static" || $currentLyricsType.get() === "None" || !Lines)
      return;
    const index = PickScrollLineIndex(Lines, ProcessedPosition);
    if (index === null) return null;
    return { ...Lines[index], _LineIndex: index };
  };
  var GetTopScrollOffset = (container) => IsPIP ? Math.min(50, Math.round(container.clientHeight * 0.2)) : 85;
  var GetCenterScrollOffset = (container) => {
    const page2 = container.closest("#SpicyLyricsPage")?.classList;
    if (!page2?.contains("Fullscreen") || page2.contains("CanvasImmersive")) return 50;
    return lyricsUseRefreshedLayout() || page2.contains("Exp_PlayerBelowCover") ? 85 : 50;
  };
  var ScrollTo = (container, element, instantScroll = false, type = "Center", lineIndex, glide = false) => {
    if (lineIndex !== void 0 && getLyricsVirtualizer()) {
      scrollLyricsToIndex(
        lineIndex,
        type === "Top" ? "start" : "center",
        instantScroll,
        type === "Top" ? -GetTopScrollOffset(container) : GetCenterScrollOffset(container),
        glide
      );
      return;
    }
    if (type === "Center") {
      ScrollIntoCenterViewCSS(container, element, -GetCenterScrollOffset(container), instantScroll);
    } else if (type === "Top") {
      ScrollIntoTopViewCSS(container, element, GetTopScrollOffset(container), instantScroll);
    }
  };
  var scrolledToLastLine = false;
  var scrolledToFirstLine = false;
  var VIEWPORT_CHECK_INTERVAL = 350;
  var lastViewportCheckTime = 0;
  var lastViewportLine = null;
  var lastViewportContainer = null;
  var lastIsLineInViewport = false;
  var GetScrollType = () => {
    return IsCompactMode() ? "Top" : "Center";
  };
  var allowForceScrolling = true;
  var staticPace = { key: "", pace: null };
  var lastStaticFrame = 0;
  var lastStaticPosition = 0;
  var staticScrollY = null;
  function ScrollStaticLyrics(ScrollSimplebar2) {
    const mode = $staticAutoScroll.get();
    const uri = SpotifyPlayer.GetUri();
    const lineCount = LyricsObject.Types.Static.Lines.length;
    if (mode === "off" || !uri || !lineCount) {
      SetScrollToActiveDirection(null);
      ReleaseStaticScroll();
      return;
    }
    const key = `${mode}:${uri}`;
    if (staticPace.key !== key) {
      staticPace = { key, pace: null };
      staticReturning = false;
      GetStaticPace(uri, SpotifyPlayer.GetDuration(), mode).then((pace2) => {
        if (staticPace.key === key) staticPace.pace = pace2;
      });
    }
    const pace = staticPace.pace;
    const container = ScrollSimplebar2?.getScrollElement();
    if (!pace || !container) {
      SetScrollToActiveDirection(null);
      return;
    }
    const now2 = performance.now();
    const frameMs = lastStaticFrame ? Math.min(now2 - lastStaticFrame, 100) : 16;
    lastStaticFrame = now2;
    const position = SpotifyPlayer.GetPosition();
    if (wasDrasticPositionChange(lastStaticPosition, position)) lastUserScrollTime = 0;
    lastStaticPosition = position;
    if (IsScrollbarDragging()) handleUserScroll(ScrollSimplebar2);
    const target = lyricsCenterScrollTopAt(pace(position) * (lineCount - 1));
    if (target === null) return;
    if (staticScrollY === null || Math.abs(staticScrollY - container.scrollTop) > 2) {
      staticScrollY = container.scrollTop;
    }
    const distance = target - staticScrollY;
    const scrolledAway = lastUserScrollTime !== 0 && Math.abs(distance) > container.clientHeight / 2;
    SetScrollToActiveDirection(scrolledAway ? distance < 0 ? "Above" : "Below" : null);
    if (lastUserScrollTime) {
      ReleaseStaticScroll();
      if (now2 - lastUserScrollTime <= USER_SCROLL_COOLDOWN) return;
      if (scrolledAway) return;
      lastUserScrollTime = 0;
    }
    if (Math.abs(distance) < 0.05) {
      staticReturning = false;
      return;
    }
    const next = Math.abs(distance) > container.clientHeight && !staticReturning ? target : staticScrollY + distance * (1 - Math.exp(-frameMs / 200));
    staticScrollY = setLyricsScrollPosition(next);
    if (staticScrollY === null) container.scrollTo({ top: next, behavior: "instant" });
  }
  function ReleaseStaticScroll() {
    if (staticScrollY === null) return;
    staticScrollY = null;
    clearLyricsScrollFraction();
  }
  var autoScrollHeld = false;
  function HoldAutoScroll(held) {
    if (autoScrollHeld === held) return;
    autoScrollHeld = held;
    if (!held) QueueSmoothForceScroll();
  }
  function ScrollToActiveLine(ScrollSimplebar2) {
    if (autoScrollHeld) return;
    if ($currentLyricsType.get() === "Static") {
      StopObservingActiveLine();
      if ($lyricsContainerExists.get()) ScrollStaticLyrics(ScrollSimplebar2);
      return;
    }
    if ($currentLyricsType.get() === "None") {
      StopObservingActiveLine();
      SetScrollToActiveDirection(null);
      return;
    }
    if (!$lyricsContainerExists.get()) return;
    const currentType = $currentLyricsType.get();
    const Lines = LyricsObject.Types[currentType]?.Lines;
    if (!Lines) return;
    const isForceScrollQueued = forceScrollQueued;
    const isSmoothForceScrollQueued = smoothForceScrollQueued;
    const Position = SpotifyPlayer.GetPosition();
    const page2 = ScrollSimplebar2?.getScrollElement()?.closest("#SpicyLyricsPage");
    const bloomTimed = lyricsUseRefreshedLayout() && !fadesAwayPreviousLines(page2);
    let PositionOffset = $scrollLeadEnabled.get() ? Math.max(0, $scrollLeadMs.get()) : 0;
    const bloomEarly = bloomTimed && (IsPIP || !!page2?.classList.contains("CardMode"));
    if (bloomTimed) {
      const scroll = GetBloomScroll(Lines, Position);
      setBloomScrollDuration(scroll.Ms);
      if (bloomEarly) PositionOffset = scroll.LeadMs;
    }
    const ProcessedPosition = Position + PositionOffset;
    const currentLine = GetScrollLine(Lines, ProcessedPosition);
    SetBloomFocus(bloomTimed ? currentLine?.HTMLElement ?? null : null);
    setEarlySungBefore(bloomEarly && currentLine ? currentLine._LineIndex : -1);
    const sideTarget = currentLine ?? LineAfter(Lines, ProcessedPosition);
    const sideContainer = ScrollSimplebar2?.getScrollElement();
    if (sideTarget && sideContainer) TrackActiveLineSide(sideContainer, sideTarget);
    let notSungCount = 0;
    let activeCount = 0;
    let sungCount = 0;
    for (let i = 0; i < Lines.length; i++) {
      const status2 = Lines[i].Status;
      if (status2 === "NotSung") notSungCount++;
      else if (status2 === "Active") activeCount++;
      else if (status2 === "Sung") sungCount++;
    }
    const allLinesNotSung = notSungCount === Lines.length;
    const oneActiveNoSung = activeCount === 1 && sungCount === 0;
    const allLinesSung = sungCount === Lines.length;
    const shouldForceScroll = isForceScrollQueued || lastLine == null;
    if (shouldForceScroll || !SpotifyPlayer.IsPlaying && lastPosition !== Position || lastPosition !== 0 && wasDrasticPositionChange(lastPosition ?? 0, Position)) {
      if (!allowForceScrolling) return;
      const container = ScrollSimplebar2?.getScrollElement();
      if (!container) return;
      isUserScrolling = false;
      const scrollToLine = allLinesSung ? Lines[Lines.length - 1]?.HTMLElement : currentLine?.HTMLElement;
      if (!scrollToLine) return;
      lastLine = scrollToLine;
      const forceScrollLineIndex = allLinesSung ? Lines.length - 1 : currentLine?._LineIndex;
      ScrollTo(
        container,
        scrollToLine,
        shouldForceScroll || lastPosition !== 0 && wasDrasticPositionChange(lastPosition ?? 0, Position),
        GetScrollType(),
        forceScrollLineIndex
      );
      if (forceScrollQueued) {
        forceScrollQueued = false;
      }
      lastPosition = Position;
      return;
    }
    lastPosition = Position;
    if (IsScrollbarDragging()) handleUserScroll(ScrollSimplebar2);
    if (isSmoothForceScrollQueued) {
      if (!allowForceScrolling) return;
      const container = ScrollSimplebar2?.getScrollElement();
      if (!container) return;
      isUserScrolling = false;
      const scrollToLine = allLinesSung ? Lines[Lines.length - 1]?.HTMLElement : currentLine?.HTMLElement;
      if (!scrollToLine) return;
      lastLine = scrollToLine;
      const smoothScrollLineIndex = allLinesSung ? Lines.length - 1 : currentLine?._LineIndex;
      ScrollTo(container, scrollToLine, false, GetScrollType(), smoothScrollLineIndex);
      if (smoothForceScrollQueued) {
        smoothForceScrollQueued = false;
      }
      return;
    }
    if (!Lines) return;
    if (allLinesNotSung || oneActiveNoSung) {
      if (scrolledToFirstLine) return;
      QueueSmoothForceScroll();
      scrolledToFirstLine = true;
    }
    if (allLinesSung) {
      if (scrolledToLastLine) return;
      QueueSmoothForceScroll();
      scrolledToLastLine = true;
    }
    Continue(currentLine);
    function Continue(currentLine2) {
      if (currentLine2) {
        const LineElem = currentLine2?.HTMLElement;
        if (!LineElem) return;
        const container = ScrollSimplebar2?.getScrollElement();
        if (!container) return;
        const now2 = performance.now();
        const timeSinceLastScroll = now2 - lastUserScrollTime;
        const hasVirtualizer = getLyricsVirtualizer() !== null;
        const shouldRecalculateViewport = !hasVirtualizer && (now2 - lastViewportCheckTime > VIEWPORT_CHECK_INTERVAL || lastViewportLine !== LineElem || lastViewportContainer !== container);
        if (shouldRecalculateViewport) {
          const elementOffsetTop = LineElem.offsetTop;
          const elementBottom = elementOffsetTop + LineElem.clientHeight;
          const viewportTop = container.scrollTop;
          const viewportBottom = viewportTop + container.clientHeight;
          const visibleTop = Math.max(elementOffsetTop, viewportTop);
          const visibleBottom = Math.min(elementBottom, viewportBottom);
          const visibleHeight = Math.max(0, visibleBottom - visibleTop);
          lastIsLineInViewport = visibleHeight >= 5;
          lastViewportCheckTime = now2;
          lastViewportLine = LineElem;
          lastViewportContainer = container;
        }
        const isLineInViewport = hasVirtualizer ? LineElem.isConnected : lastIsLineInViewport;
        const isSameLine = lastLine === LineElem;
        if (timeSinceLastScroll > USER_SCROLL_COOLDOWN && isLineInViewport) {
          isUserScrolling = false;
          const lyricsContent = PageContainer?.querySelector(
            ".LyricsContainer .LyricsContent"
          );
          if (lyricsContent) {
            if (lyricsContent.classList.contains("HideLineBlur")) {
              lyricsContent.classList.remove("HideLineBlur");
            }
          } else {
            console.warn(
              "SpicyLyrics: Could not find .LyricsContent in ScrollToActiveLine to remove HideLineBlur."
            );
          }
          if (!isSameLine) {
            lastLine = LineElem;
            const Scroll = () => {
              ScrollTo(container, LineElem, false, GetScrollType(), currentLine2._LineIndex);
              scrolledToLastLine = false;
              scrolledToFirstLine = false;
            };
            if (!$smoothScrolling.get() && !lyricsUseRefreshedLayout() && Lines[currentLine2._LineIndex - 1] && Lines[currentLine2._LineIndex - 1].DotLine === true) {
              setTimeout(() => {
                if (lastLine === LineElem) Scroll();
              }, 240);
            } else {
              Scroll();
            }
          }
        }
      }
    }
  }
  function QueueForceScroll() {
    forceScrollQueued = true;
  }
  function QueueSmoothForceScroll() {
    smoothForceScrollQueued = true;
  }
  function ResetLastLine() {
    lastLine = null;
    lastViewportLine = null;
    lastViewportContainer = null;
    lastIsLineInViewport = false;
    lastViewportCheckTime = 0;
    RefreshActiveLineSide();
    SetScrollToActiveDirection(null);
    isUserScrolling = false;
    lastUserScrollTime = 0;
    lastPosition = 0;
    forceScrollQueued = false;
    smoothForceScrollQueued = false;
    scrolledToLastLine = false;
    scrolledToFirstLine = false;
  }
  function CleanupScrollEvents() {
    const scrollElement = currentSimpleBarInstance?.getScrollElement();
    if (scrollElement) {
      if (wheelHandler) {
        scrollElement.removeEventListener("wheel", wheelHandler);
      }
      if (touchMoveHandler) {
        scrollElement.removeEventListener("touchmove", touchMoveHandler);
      }
      if (scrollHandler) {
        scrollElement.removeEventListener("scroll", scrollHandler);
      }
    }
    lyricsContentObserver?.disconnect();
    currentSimpleBarInstance = null;
    wheelHandler = null;
    touchMoveHandler = null;
    scrollHandler = null;
    StopObservingActiveLine();
    forceScrollQueued = false;
    smoothForceScrollQueued = false;
    scrolledToLastLine = false;
    scrolledToFirstLine = false;
    staticReturning = false;
    SetScrollToActiveDirection(null);
  }

  // upstream/spicy-lyrics/src/utils/Lyrics/Applyer/CreateLyricsContainer.ts
  var LyricsContainerInstances = /* @__PURE__ */ new Map();
  var lastMapIndex = -1;
  var CreateLyricsContainer = () => {
    const Container = document.createElement("div");
    Container.classList.add("SpicyLyricsScrollContainer");
    lastMapIndex += 1;
    const currentIndex = lastMapIndex;
    let resizeRAF = null;
    const Resize = () => {
      if (resizeRAF !== null) return;
      resizeRAF = requestAnimationFrame(() => {
        resizeRAF = null;
        QueueForceScroll();
        ScrollSimplebar?.recalculate();
      });
    };
    const ResizeListener = new ResizeObserver(() => {
      Resize();
    });
    const Remove = () => {
      if (resizeRAF !== null) {
        cancelAnimationFrame(resizeRAF);
        resizeRAF = null;
      }
      ResizeListener.unobserve(Container.parentElement);
      ResizeListener.disconnect();
      Container.remove();
      LyricsContainerInstances.delete(currentIndex);
    };
    const ReturnObject = {
      Container,
      ResizeListener,
      Append: (AppendTo) => {
        AppendTo.appendChild(Container);
        ResizeListener.observe(Container.parentElement);
      },
      Remove,
      Resize
    };
    LyricsContainerInstances.set(currentIndex, ReturnObject);
    return ReturnObject;
  };
  var GetCurrentLyricsContainerInstance = () => {
    if (lastMapIndex === -1) {
      return void 0;
    }
    return LyricsContainerInstances.get(lastMapIndex);
  };
  var DestroyAllLyricsContainers = () => {
    destroyLyricsVirtualizer();
    LyricsContainerInstances.forEach((Instance) => {
      Instance.Remove();
    });
    LyricsContainerInstances.clear();
    lastMapIndex = -1;
  };

  // upstream/spicy-lyrics/src/utils/Lyrics/Applyer/Utils/PickDisplayText.ts
  function PickDisplayText(entry, useRomanized) {
    const original = entry?.Text;
    const romanized = entry?.TransliteratedText;
    if (useRomanized && romanized !== void 0) return romanized;
    if (HasLyricsText(original)) return original;
    return HasLyricsText(romanized) ? romanized : original ?? "";
  }
  function PickPartOfWord(entry, useRomanized) {
    if (useRomanized && entry?.TransliteratedText !== void 0) {
      return !!(entry.TransliteratedIsPartOfWord ?? entry.IsPartOfWord);
    }
    return !!entry?.IsPartOfWord;
  }

  // upstream/spicy-lyrics/src/utils/Lyrics/Applyer/Credits/ApplyIsByCommunity.tsx
  var isByCommunityAbortController = null;
  var madeTippys = /* @__PURE__ */ new Set();
  function CleanUpIsByCommunity() {
    if (isByCommunityAbortController) {
      isByCommunityAbortController.abort();
      isByCommunityAbortController = null;
    }
    madeTippys.forEach((tippy) => {
      if (tippy && typeof tippy.destroy === "function") {
        tippy.destroy();
      }
    });
    madeTippys.clear();
  }
  function openProfile(userId) {
    if (!userId) return;
    const url = `https://spicylyrics.org/uid/${encodeURIComponent(userId)}`;
    globalThis.open?.(url, "_blank", "noopener,noreferrer");
  }
  function ApplyIsByCommunity(data, LyricsContainer) {
    if (!data.source || !LyricsContainer) return;
    if (data.source !== "spl") return;
    if (isByCommunityAbortController) {
      isByCommunityAbortController.abort();
    }
    if (madeTippys.size > 0) {
      madeTippys.forEach((tippy) => {
        if (tippy && typeof tippy.destroy === "function") {
          tippy.destroy();
        }
      });
      madeTippys.clear();
    }
    isByCommunityAbortController = new AbortController();
    const { signal } = isByCommunityAbortController;
    const songInfoElement = document.createElement("div");
    songInfoElement.classList.add("SongInfo");
    const providedByCommunitySpan = document.createElement("span");
    providedByCommunitySpan.classList.add("SongInfoNote");
    providedByCommunitySpan.textContent = "These lyrics have been provided by our community";
    songInfoElement.appendChild(providedByCommunitySpan);
    const communityLeadSpan = document.createElement("span");
    communityLeadSpan.classList.add("SongInfoLead");
    communityLeadSpan.textContent = "Community lyrics";
    songInfoElement.appendChild(communityLeadSpan);
    const makerUsername = data.TTMLUploadMetadata?.Maker?.username;
    const uploaderUsername = data.TTMLUploadMetadata?.Uploader?.username;
    const createProfileSection = (type, labelText) => {
      const person = data.TTMLUploadMetadata[type];
      const wrapperSpan = document.createElement("span");
      wrapperSpan.classList.add(type);
      const profileButton = document.createElement("button");
      profileButton.type = "button";
      profileButton.classList.add("song-info-profile-section");
      if (person.avatar) {
        const img = document.createElement("img");
        img.src = person.avatar;
        img.alt = "";
        img.onerror = () => {
          img.style.display = "none";
        };
        profileButton.appendChild(img);
      }
      const roleSpan = document.createElement("span");
      roleSpan.classList.add("SongInfoRole");
      roleSpan.textContent = labelText;
      const usernameSpan = document.createElement("span");
      usernameSpan.classList.add("SongInfoName");
      usernameSpan.textContent = `@${person.username}`;
      profileButton.append(roleSpan, " ", usernameSpan);
      wrapperSpan.appendChild(profileButton);
      songInfoElement.appendChild(wrapperSpan);
      if (!IsPIP) {
        madeTippys.add(
          createTooltip(profileButton, {
            ...Spicetify.TippyProps,
            content: `View TTML Profile`
          })
        );
      }
      profileButton.addEventListener(
        "keydown",
        (event) => {
          if (event.key === " " || event.key === "Enter") event.stopPropagation();
        },
        { signal }
      );
      profileButton.addEventListener(
        "click",
        () => {
          openProfile(person.id);
          if (IsPIP) {
            globalThis.focus();
          }
        },
        { signal }
      );
    };
    if (makerUsername) {
      createProfileSection("Maker", "Made by");
    }
    if (uploaderUsername) {
      createProfileSection("Uploader", makerUsername ? "Uploaded by" : "Made by");
    }
    LyricsContainer.appendChild(songInfoElement);
  }

  // upstream/spicy-lyrics/src/utils/Lyrics/Applyer/Credits/CreditsRow.ts
  function CreditsRow(row, label, value) {
    const labelElement = document.createElement("span");
    labelElement.classList.add("CreditsLabel");
    labelElement.textContent = label;
    const valueElement = document.createElement("span");
    valueElement.classList.add("CreditsValue");
    valueElement.textContent = value;
    row.append(labelElement, " ", valueElement);
    return valueElement;
  }

  // upstream/spicy-lyrics/src/utils/Lyrics/Applyer/Credits/ApplyProvider.ts
  var ProviderMap = {
    "spt": "Spotify",
    "aml": "Apple Music",
    "spl": "Spicy Lyrics",
    "ldb": "Local DB",
    "uns": "Unison"
  };
  var ViaMap = {
    "lrc-red": { label: "lrc.red", url: "https://lrc.red/?utm_source=spicylyrics" }
  };
  function ApplyLyricsProvider(data, LyricsContainer) {
    if (!data?.source || !LyricsContainer) return;
    const ProviderElement = document.createElement("div");
    ProviderElement.classList.add("LyricsProvider");
    let providerLabel = "Unknown";
    if (typeof data.source === "string") {
      const source = data.source.toLowerCase();
      const match = Object.entries(ProviderMap).find(([key]) => source.includes(key));
      if (match) providerLabel = match[1];
    }
    CreditsRow(ProviderElement, "Provided by", providerLabel);
    const via = typeof data.source_via === "string" && Object.hasOwn(ViaMap, data.source_via) ? ViaMap[data.source_via] : void 0;
    if (via) {
      const ViaElement = document.createElement("span");
      ViaElement.classList.add("LyricsProviderVia");
      const ViaLabelElement = document.createElement("span");
      ViaLabelElement.classList.add("LyricsProviderViaLabel");
      ViaLabelElement.textContent = "via ";
      ViaElement.append(ViaLabelElement);
      if (via.url) {
        const LinkElement = document.createElement("a");
        LinkElement.classList.add("LyricsProviderViaLink");
        LinkElement.href = via.url;
        LinkElement.target = "_blank";
        LinkElement.rel = "noopener";
        LinkElement.textContent = via.label;
        const url = via.url;
        LinkElement.addEventListener("click", (event) => {
          event.preventDefault();
          window.open(url, "_blank");
        });
        ViaElement.append(LinkElement);
      } else {
        ViaLabelElement.append(via.label);
      }
      ProviderElement.append(" ", ViaElement);
    }
    LyricsContainer.appendChild(ProviderElement);
  }

  // upstream/spicy-lyrics/src/components/Global/Session.ts
  var sessionHistory = [];
  var Session = {
    Navigate: (data) => {
      Spicetify.Platform.History.push(data);
    },
    GoBack: () => {
      if (sessionHistory.length > 1) {
        Spicetify.Platform.History.goBack();
      } else {
        Session.Navigate({ pathname: "/" });
      }
    },
    /**
     * GoBack, but only while still on `pathname`. For flows that await something
     * (an exit animation) before navigating: if the user already went elsewhere
     * in the meantime, going back would undo *their* navigation instead.
     */
    GoBackFrom: (pathname) => {
      if (Spicetify.Platform.History.location?.pathname !== pathname) return;
      Session.GoBack();
    },
    GetPreviousLocation: () => {
      if (sessionHistory.length > 1) {
        return sessionHistory[sessionHistory.length - 2];
      }
      return null;
    },
    RecordNavigation: (data) => {
      Session.PushToHistory(data);
      Global_default.Event.evoke("session:navigation", data);
    },
    FilterOutTheSameLocation: (data) => {
      const filtered = sessionHistory.filter(
        (location2) => location2.pathname !== data.pathname && location2.search !== data?.search && location2.hash !== data?.hash
      );
      sessionHistory = filtered;
    },
    PushToHistory: (data) => {
      sessionHistory.push(data);
    },
    SpicyLyrics: {
      ParseVersion: (version) => {
        const versionMatches = version.match(/(\d+)\.(\d+)\.(\d+)/);
        if (versionMatches === null) {
          return void 0;
        }
        return {
          Text: versionMatches[0],
          Major: parseInt(versionMatches[1]),
          Minor: parseInt(versionMatches[2]),
          Patch: parseInt(versionMatches[3])
        };
      },
      GetCurrentVersion: () => {
        return Session.SpicyLyrics.ParseVersion($spicyLyricsVersion.get());
      },
      GetLatestVersion: async (branch = "public") => {
        const res = await EdgeLookup("version", {
          timeoutMs: getRemoteConfig().updates.latestVersionTimeoutMs
        });
        if (!res.ok) return void 0;
        const body = await res.json().catch(() => void 0);
        const version = Array.isArray(body?.branches) ? body.branches.find((b) => b?.tag === branch)?.version : void 0;
        return typeof version === "string" ? Session.SpicyLyrics.ParseVersion(version) : void 0;
      },
      IsOutdated: async () => {
        const latestVersion = await Session.SpicyLyrics.GetLatestVersion();
        const currentVersion = Session.SpicyLyrics.GetCurrentVersion();
        return Session.SpicyLyrics.IsBehind(currentVersion, latestVersion);
      },
      /** Pure comparison, for callers that already hold both versions. */
      IsBehind: (currentVersion, latestVersion) => {
        if (latestVersion === void 0 || currentVersion === void 0) return false;
        if (latestVersion.Major !== currentVersion.Major) return latestVersion.Major > currentVersion.Major;
        if (latestVersion.Minor !== currentVersion.Minor) return latestVersion.Minor > currentVersion.Minor;
        return latestVersion.Patch > currentVersion.Patch;
      }
    }
  };
  var Session_default = Session;

  // upstream/spicy-lyrics/src/utils/BlobURLMaker.ts
  var blobLogger = new Logger_default("Blob URL");
  var BlobURLCache = /* @__PURE__ */ new Map();
  var MAX_ENTRIES = 32;
  async function BlobURLMaker(url) {
    if (!url) throw new Error("SpicyLyrics: BlobURLMaker: url Missing");
    const existingBlobURL = BlobURLCache.get(url);
    if (existingBlobURL) {
      BlobURLCache.delete(url);
      BlobURLCache.set(url, existingBlobURL);
      return existingBlobURL;
    }
    try {
      const response = await fetch(url);
      if (!response.ok) {
        return null;
      }
      const blob = await response.blob();
      const raced = BlobURLCache.get(url);
      if (raced) return raced;
      const blobUrl = URL.createObjectURL(blob);
      BlobURLCache.set(url, blobUrl);
      if (BlobURLCache.size > MAX_ENTRIES) {
        const [oldestUrl, oldestBlobUrl] = BlobURLCache.entries().next().value;
        BlobURLCache.delete(oldestUrl);
        URL.revokeObjectURL(oldestBlobUrl);
      }
      return blobUrl;
    } catch (error) {
      blobLogger.warn("Error fetching and converting to blob URL:", error);
      throw error;
    }
  }

  // upstream/spicy-lyrics/src/utils/Lyrics/SongProgressBar.ts
  var SongProgressBar = class {
    duration;
    // in milliseconds
    position;
    // in milliseconds
    destroyed = false;
    constructor() {
      this.duration = 0;
      this.position = 0;
    }
    Update(params) {
      if (this.destroyed) {
        console.warn("This progress bar has been destroyed and cannot be used");
        return;
      }
      this.duration = params.duration;
      this.position = Math.min(params.position, this.duration);
    }
    Destroy() {
      if (this.destroyed) return;
      this.destroyed = true;
    }
    GetFormattedDuration() {
      return this.formatTime(this.duration);
    }
    GetFormattedPosition() {
      return this.formatTime(this.position);
    }
    GetProgressPercentage() {
      if (this.duration <= 0) return 0;
      return this.position / this.duration;
    }
    // Calculate position in milliseconds directly
    CalculatePositionFromClick(params) {
      const { sliderBar, event } = params;
      if (this.duration <= 0) return 0;
      const rect = sliderBar.getBoundingClientRect();
      const clickX = event.clientX - rect.left;
      const percentage = Math.max(0, Math.min(1, clickX / rect.width));
      const positionMs = Math.floor(percentage * this.duration);
      return positionMs;
    }
    formatTime(timeInMs) {
      return FormatPlaybackTime(timeInMs);
    }
  };
  function FormatPlaybackTime(timeInMs) {
    if (Number.isNaN(timeInMs) || timeInMs < 0) {
      return "0:00";
    }
    const totalSeconds = Math.floor(timeInMs / 1e3);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  }

  // upstream/spicy-lyrics/src/utils/releaseYear.ts
  var logger4 = new Logger_default("Release Year");
  var yearCache = /* @__PURE__ */ new Map();
  var pending2 = /* @__PURE__ */ new Map();
  function PeekReleaseYear(uri) {
    return yearCache.get(uri);
  }
  function GetReleaseYear(query) {
    if (yearCache.has(query.uri)) return Promise.resolve(yearCache.get(query.uri) ?? null);
    const running = pending2.get(query.uri);
    if (running) return running;
    const request = (async () => {
      const year = await spotifyYear(query.uri) ?? await itunesYear(query);
      yearCache.set(query.uri, year);
      trimCache(yearCache, 200);
      return year;
    })().catch((err) => {
      logger4.warn("Lookup failed", query.uri, err);
      return null;
    }).finally(() => pending2.delete(query.uri));
    pending2.set(query.uri, request);
    return request;
  }
  async function spotifyYear(uri) {
    if (!uri.startsWith("spotify:track:")) return null;
    const definition = Spicetify?.GraphQL?.Definitions?.getTrack;
    if (!definition) return null;
    const res = await Spicetify.GraphQL.Request(definition, { uri });
    const year = res?.data?.trackUnion?.albumOfTrack?.date?.year;
    return typeof year === "number" && year > 0 ? String(year) : null;
  }
  async function itunesYear({ title, artist, album }) {
    if (!title.trim() || !artist.trim()) return null;
    const term = encodeURIComponent(`${artist} ${title}`);
    const res = await fetch(`https://itunes.apple.com/search?entity=song&limit=15&term=${term}`);
    if (!res.ok) return null;
    const body = await res.json();
    const songs = (body?.results ?? []).map((r) => ({
      title: String(r?.trackName ?? ""),
      artist: String(r?.artistName ?? ""),
      album: String(r?.collectionName ?? ""),
      year: String(r?.releaseDate ?? "").slice(0, 4)
    })).filter((s) => /^\d{4}$/.test(s.year));
    const same = songs.filter((s) => plain(s.title) === plain(title) && loosely(s.artist, artist));
    if (!same.length) return null;
    const onAlbum = album.trim() && same.find((s) => plain(s.album) === plain(album));
    if (onAlbum) return onAlbum.year;
    return same.map((s) => s.year).sort()[0];
  }
  function plain(s) {
    return s.toLowerCase().replace(/\s*[([].*?[)\]]/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  }
  function loosely(a, b) {
    const x = plain(a);
    const y = plain(b);
    return !!x && !!y && (x.includes(y) || y.includes(x));
  }
  function trimCache(cache, max) {
    while (cache.size > max) {
      cache.delete(cache.keys().next().value);
    }
  }

  // upstream/spicy-lyrics/src/components/Styling/Icons.ts
  var Line = (body) => `<svg class="NoFill" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  var Frame = `<rect x="3" y="4" width="18" height="16" rx="3"/>`;
  var TrackSkip = `
	<div class="PlaybackControl TrackSkip REPLACEME">
		<svg viewBox="0 0 35 20" xmlns="http://www.w3.org/2000/svg">
			<path d="M 19.467 19.905 C 20.008 19.905 20.463 19.746 21.005 19.426 L 33.61 12.023 C 34.533 11.482 35 10.817 35 9.993 C 35 9.158 34.545 8.53 33.61 7.977 L 21.005 0.574 C 20.463 0.254 19.998 0.094 19.456 0.094 C 18.374 0.094 17.475 0.917 17.475 2.418 L 17.475 9.49 C 17.315 8.898 16.873 8.408 16.135 7.977 L 3.529 0.574 C 3 0.254 2.533 0.094 1.993 0.094 C 0.911 0.094 0 0.917 0 2.418 L 0 17.582 C 0 19.083 0.91 19.906 1.993 19.906 C 2.533 19.906 3 19.746 3.529 19.426 L 16.135 12.023 C 16.861 11.593 17.315 11.088 17.475 10.485 L 17.475 17.582 C 17.475 19.083 18.386 19.906 19.467 19.906 L 19.467 19.905 Z" fill-rule="nonzero"/>
		</svg>
	</div>
`;
  var Icons = {
    LyricsPage: `
        <svg class="Svg-sc-ytk21e-0 Svg-img-16-icon" id="SpicyLyricsPageSvg" version="1.0" xmlns="http://www.w3.org/2000/svg" width="22px" height="22px" viewBox="0 0 24 24" preserveAspectRatio="xMidYMid meet">
            <path d="M18.9962 5.00357C18.5208 4.52802 17.9233 4.19298 17.2696 4.03541C16.6159 3.87784 15.9313 3.90387 15.2915 4.11061C14.6516 4.31735 14.0813 4.69678 13.6433 5.20705C13.2054 5.71733 12.9169 6.33862 12.8097 7.00242L16.9973 11.1897C17.6611 11.0825 18.2824 10.794 18.7927 10.3561C19.303 9.91824 19.6825 9.34793 19.8893 8.7081C20.096 8.06827 20.122 7.38377 19.9645 6.73009C19.8069 6.07641 19.4718 5.47894 18.9962 5.00357ZM15.2227 12.153L11.845 8.77431C10.4947 10.3119 9.14443 11.8495 7.79421 13.3871L4.34436 17.3139C4.06732 17.6308 3.92106 18.0412 3.93518 18.4618C3.94929 18.8825 4.12273 19.2821 4.42039 19.5798C4.71804 19.8774 5.11767 20.0508 5.53838 20.0649C5.9591 20.0791 6.36945 19.9328 6.68639 19.6558L10.6328 16.1894L15.224 12.1543L15.2227 12.153ZM10.8636 6.96374C10.9806 5.9186 11.3904 4.92775 12.0457 4.10518C12.701 3.28261 13.5752 2.66176 14.5678 2.31407C15.5604 1.96638 16.631 1.90598 17.6564 2.13981C18.6818 2.37365 19.6203 2.89222 20.364 3.63586C21.1077 4.3795 21.6263 5.31798 21.8602 6.34331C22.094 7.36865 22.0336 8.43917 21.6859 9.43169C21.3382 10.4242 20.7173 11.2984 19.8947 11.9537C19.0721 12.6089 18.0811 13.0187 17.0359 13.1357L11.9108 17.6402L7.96445 21.1079C7.27835 21.7096 6.38902 22.0279 5.47687 21.9981C4.56473 21.9683 3.69808 21.5926 3.05275 20.9473C2.40742 20.302 2.03174 19.4354 2.00192 18.5234C1.97211 17.6113 2.29039 16.722 2.8922 16.0359L6.34334 12.1092L10.8636 6.96374Z"/>
            <path d="M8.35932 0.380176C8.40765 0.249583 8.59235 0.249583 8.64068 0.380176L9.15129 1.76009C9.16648 1.80114 9.19886 1.83352 9.23991 1.84871L10.6198 2.35932C10.7504 2.40765 10.7504 2.59235 10.6198 2.64068L9.23991 3.15129C9.19886 3.16648 9.16648 3.19886 9.15129 3.23991L8.64068 4.61982C8.59235 4.75042 8.40765 4.75042 8.35932 4.61982L7.84871 3.23991C7.83352 3.19886 7.80114 3.16648 7.76009 3.15129L6.38018 2.64068C6.24958 2.59235 6.24958 2.40765 6.38018 2.35932L7.76009 1.84871C7.80114 1.83352 7.83352 1.80114 7.84871 1.76009L8.35932 0.380176Z"/>
            <path d="M19.8593 14.3802C19.9076 14.2496 20.0924 14.2496 20.1407 14.3802L21.0564 16.855C21.0716 16.896 21.104 16.9284 21.145 16.9436L23.6198 17.8593C23.7504 17.9076 23.7504 18.0924 23.6198 18.1407L21.145 19.0564C21.104 19.0716 21.0716 19.104 21.0564 19.145L20.1407 21.6198C20.0924 21.7504 19.9076 21.7504 19.8593 21.6198L18.9436 19.145C18.9284 19.104 18.896 19.0716 18.855 19.0564L16.3802 18.1407C16.2496 18.0924 16.2496 17.9076 16.3802 17.8593L18.855 16.9436C18.896 16.9284 18.9284 16.896 18.9436 16.855L19.8593 14.3802Z"/>
            <path d="M13.3593 18.3802C13.4076 18.2496 13.5924 18.2496 13.6407 18.3802L14.1513 19.7601C14.1665 19.8011 14.1989 19.8335 14.2399 19.8487L15.6198 20.3593C15.7504 20.4076 15.7504 20.5924 15.6198 20.6407L14.2399 21.1513C14.1989 21.1665 14.1665 21.1989 14.1513 21.2399L13.6407 22.6198C13.5924 22.7504 13.4076 22.7504 13.3593 22.6198L12.8487 21.2399C12.8335 21.1989 12.8011 21.1665 12.7601 21.1513L11.3802 20.6407C11.2496 20.5924 11.2496 20.4076 11.3802 20.3593L12.7601 19.8487C12.8011 19.8335 12.8335 19.8011 12.8487 19.7601L13.3593 18.3802Z"/>
            <path d="M3.85932 3.38018C3.90765 3.24958 4.09235 3.24958 4.14068 3.38018L5.05643 5.85495C5.07162 5.89601 5.10399 5.92838 5.14505 5.94357L7.61982 6.85932C7.75042 6.90765 7.75042 7.09235 7.61982 7.14068L5.14505 8.05643C5.10399 8.07162 5.07162 8.10399 5.05643 8.14505L4.14068 10.6198C4.09235 10.7504 3.90765 10.7504 3.85932 10.6198L2.94357 8.14505C2.92838 8.10399 2.89601 8.07162 2.85495 8.05643L0.380176 7.14068C0.249583 7.09235 0.249583 6.90765 0.380176 6.85932L2.85495 5.94357C2.89601 5.92838 2.92838 5.89601 2.94357 5.85495L3.85932 3.38018Z"/>
        </svg>
    `,
    Close: Line(`<path d="m5.5 5.5 13 13"/><path d="m18.5 5.5-13 13"/>`),
    // The page in miniature: cover on the NowBar's side, lyric lines on the other.
    NowBar: Line(
      `<rect class="SL_IconPart SL_IconCover" x="3" y="7.5" width="9" height="9" rx="2"/><g class="SL_IconPart SL_IconLyrics"><path d="M15.5 6.5H21"/><path d="M15.5 12H21"/><path d="M15.5 17.5H19"/></g>`
    ),
    // Screen edges, no window: the whole display.
    Fullscreen: Line(
      `<path class="SL_IconPart SL_NudgeTL" d="M3.5 8.5V6A2.5 2.5 0 0 1 6 3.5h2.5"/><path class="SL_IconPart SL_NudgeTR" d="M15.5 3.5H18A2.5 2.5 0 0 1 20.5 6v2.5"/><path class="SL_IconPart SL_NudgeBR" d="M20.5 15.5V18a2.5 2.5 0 0 1-2.5 2.5h-2.5"/><path class="SL_IconPart SL_NudgeBL" d="M8.5 20.5H6A2.5 2.5 0 0 1 3.5 18v-2.5"/>`
    ),
    // Fullscreen turned inside out: the way back to Cinema View from fullscreen. Each corner
    // leans toward the centre on hover, so it carries the opposite nudge to its position.
    CloseFullscreen: Line(
      `<path class="SL_IconPart SL_NudgeBR" d="M8.5 3.5V6A2.5 2.5 0 0 1 6 8.5H3.5"/><path class="SL_IconPart SL_NudgeBL" d="M20.5 8.5H18A2.5 2.5 0 0 1 15.5 6V3.5"/><path class="SL_IconPart SL_NudgeTL" d="M15.5 20.5V18a2.5 2.5 0 0 1 2.5-2.5h2.5"/><path class="SL_IconPart SL_NudgeTR" d="M3.5 15.5H6A2.5 2.5 0 0 1 8.5 18v2.5"/>`
    ),
    // The Spotify window, with the lyrics growing to its edges.
    CinemaView: Line(
      `${Frame}<path class="SL_IconPart SL_NudgeTL" d="M7.5 11.5v-3h3"/><path class="SL_IconPart SL_NudgeBR" d="M16.5 12.5v3h-3"/>`
    ),
    // Spotify's layout: lyrics leave the right sidebar for the main view.
    OpenPage: Line(
      `${Frame}<path d="M15.5 4v16"/><path class="SL_NudgeL" d="m10.5 8.5-3.5 3.5 3.5 3.5"/>`
    ),
    PrevTrack: TrackSkip.replace("REPLACEME", "PrevTrack"),
    Play: `
		<svg viewBox="0 0 18 20" xmlns="http://www.w3.org/2000/svg" class="Play">
			<path d="M 1.558 20 C 2.006 20 2.381 19.838 2.874 19.561 L 16.622 11.572 C 17.527 11.053 17.894 10.65 17.894 9.997 C 17.894 9.35 17.527 8.948 16.622 8.419 L 2.874 0.439 C 2.381 0.153 2.006 0 1.558 0 C 0.706 0 0.106 0.654 0.106 1.694 L 0.106 18.298 C 0.106 19.346 0.706 20 1.558 20 L 1.558 20 Z" fill-rule="nonzero" transform="matrix(1, 0, 0, 1, 0, 8.881784197001252e-16)"/>
		</svg>
	`,
    Pause: `
		<svg viewBox="0 0 15 20" xmlns="http://www.w3.org/2000/svg" class="Pause">
			<path d="M 4.427 19.963 C 5.513 19.963 6.06 19.416 6.06 18.33 L 6.06 1.66 C 6.06 0.545 5.513 0.037 4.427 0.037 L 1.633 0.037 C 0.548 0.037 0 0.575 0 1.66 L 0 18.331 C -0.009 19.416 0.538 19.963 1.633 19.963 L 4.427 19.963 Z M 13.377 19.963 C 14.462 19.963 15 19.416 15 18.33 L 15 1.66 C 15 0.545 14.462 0.037 13.376 0.037 L 10.573 0.037 C 9.487 0.037 8.949 0.575 8.949 1.66 L 8.949 18.331 C 8.949 19.416 9.487 19.963 10.573 19.963 L 13.376 19.963 L 13.377 19.963 Z" fill-rule="nonzero"/>
		</svg>
	`,
    NextTrack: TrackSkip.replace("REPLACEME", "NextTrack"),
    Shuffle: `
        <svg viewBox="0 0 25 20" xmlns="http://www.w3.org/2000/svg">
            <path d="M 19.857 19.948 C 20.135 19.94 20.403 19.841 20.62 19.663 L 24.632 16.281 C 25.123 15.868 25.123 15.223 24.632 14.797 L 20.62 11.402 C 20.403 11.224 20.135 11.125 19.857 11.117 C 19.212 11.117 18.81 11.518 18.81 12.164 L 18.81 14.1 L 17.003 14.1 C 15.853 14.1 15.144 13.738 14.33 12.782 L 11.956 9.981 L 14.33 7.167 C 15.17 6.186 15.802 5.849 16.939 5.849 L 18.81 5.849 L 18.81 7.838 C 18.81 8.471 19.212 8.871 19.857 8.871 C 20.133 8.868 20.403 8.773 20.62 8.6 L 24.632 5.216 C 25.123 4.803 25.123 4.145 24.632 3.732 L 20.62 0.337 C 20.406 0.154 20.136 0.053 19.857 0.052 C 19.212 0.052 18.81 0.453 18.81 1.087 L 18.81 3.241 L 16.925 3.241 C 15.015 3.241 13.827 3.771 12.472 5.398 L 10.277 7.992 L 7.992 5.269 C 6.738 3.798 5.55 3.241 3.719 3.241 L 1.393 3.241 C 0.569 3.241 0 3.784 0 4.546 C 0 5.308 0.567 5.849 1.393 5.849 L 3.628 5.849 C 4.712 5.849 5.436 6.199 6.249 7.167 L 8.611 9.967 L 6.247 12.782 C 5.423 13.752 4.763 14.1 3.691 14.1 L 1.393 14.1 C 0.569 14.1 0 14.641 0 15.403 C 0 16.165 0.567 16.707 1.393 16.707 L 3.783 16.707 C 5.617 16.707 6.738 16.153 7.992 14.68 L 10.29 11.956 L 12.537 14.629 C 13.815 16.153 15.066 16.707 16.925 16.707 L 18.81 16.707 L 18.81 18.902 C 18.81 19.548 19.212 19.948 19.857 19.948 Z"/>
        </svg>
	`,
    Loop: `
		<svg viewBox="0 0 20 17" xmlns="http://www.w3.org/2000/svg" class="Loop">
			<path d="M 1.148 8.951 C 1.786 8.956 2.307 8.441 2.307 7.803 L 2.307 7.201 C 2.307 5.853 3.255 4.949 4.705 4.949 L 11.426 4.949 L 11.426 6.778 C 11.426 7.325 11.773 7.67 12.33 7.67 C 12.572 7.67 12.806 7.583 12.988 7.424 L 16.454 4.515 C 16.879 4.158 16.879 3.589 16.454 3.233 L 12.988 0.301 C 12.806 0.142 12.572 0.055 12.33 0.055 C 11.773 0.055 11.428 0.402 11.428 0.948 L 11.428 2.686 L 4.872 2.686 C 1.895 2.686 0 4.37 0 7.001 L 0 7.803 C 0 8.44 0.513 8.951 1.148 8.951 L 1.148 8.951 Z M 7.681 16.945 C 8.227 16.945 8.572 16.6 8.572 16.053 L 8.572 14.303 L 15.128 14.303 C 18.116 14.303 20 12.619 20 9.988 L 20 9.186 C 20 8.302 19.043 7.75 18.278 8.192 C 17.922 8.397 17.703 8.776 17.703 9.186 L 17.703 9.788 C 17.703 11.136 16.745 12.04 15.295 12.04 L 8.572 12.04 L 8.572 10.223 C 8.572 9.676 8.227 9.331 7.681 9.331 C 7.436 9.331 7.199 9.417 7.012 9.576 L 3.556 12.497 C 3.121 12.842 3.133 13.41 3.556 13.767 L 7.012 16.711 C 7.202 16.862 7.438 16.944 7.681 16.945 L 7.681 16.945 Z" fill-rule="nonzero"/>
		</svg>
	`,
    LoopTrack: `
		<svg viewBox="0 0 20 17" xmlns="http://www.w3.org/2000/svg" class="LoopTrack">
			<path d="M 18.885 6.353 C 19.52 6.353 19.888 6.008 19.888 5.318 L 19.888 1.236 C 19.888 0.511 19.409 0.022 18.696 0.022 C 18.105 0.022 17.758 0.21 17.302 0.556 L 16.176 1.437 C 15.907 1.639 15.819 1.839 15.819 2.073 C 15.819 2.418 16.074 2.697 16.488 2.697 C 16.666 2.697 16.81 2.641 16.956 2.529 L 17.781 1.839 L 17.859 1.839 L 17.859 5.318 C 17.859 6.008 18.227 6.353 18.885 6.353 L 18.885 6.353 Z M 1.147 8.986 C 1.791 9.003 2.319 8.48 2.306 7.836 L 2.306 7.234 C 2.306 5.886 3.254 4.982 4.703 4.982 L 9.274 4.982 L 9.274 6.811 C 9.274 7.358 9.62 7.703 10.178 7.703 C 10.42 7.703 10.653 7.616 10.836 7.457 L 14.302 4.548 C 14.727 4.191 14.727 3.621 14.302 3.265 L 10.837 0.333 C 10.655 0.175 10.421 0.087 10.179 0.088 C 9.622 0.088 9.275 0.434 9.275 0.981 L 9.275 2.719 L 4.873 2.719 C 1.895 2.719 0 4.403 0 7.034 L 0 7.836 C 0 8.494 0.502 8.984 1.148 8.984 L 1.147 8.986 Z M 7.68 16.978 C 8.226 16.978 8.572 16.633 8.572 16.086 L 8.572 14.336 L 15.127 14.336 C 18.115 14.336 20 12.652 20 10.021 L 20 9.219 C 20.013 8.58 19.491 8.058 18.851 8.071 C 18.21 8.054 17.686 8.578 17.703 9.219 L 17.703 9.821 C 17.703 11.169 16.744 12.073 15.295 12.073 L 8.572 12.073 L 8.572 10.256 C 8.572 9.709 8.226 9.364 7.68 9.364 C 7.435 9.364 7.198 9.45 7.011 9.609 L 3.555 12.53 C 3.12 12.875 3.132 13.443 3.555 13.8 L 7.011 16.744 C 7.201 16.895 7.437 16.977 7.68 16.978 L 7.68 16.978 Z" fill-rule="nonzero" transform="matrix(1, 0, 0, 1, 0, -8.881784197001252e-16)"/>
		</svg>
	`,
    // One SVG for every volume state — the waves and the mute cross are toggled via
    // opacity by the .Muted / .Low / .High classes on .VolumeControl, so the markup
    // never has to be swapped while the level changes.
    Volume: `
		<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="Volume">
			<path id="SpicyLyrics_VolumeSpeaker" d="M11 4.5 6.5 8.5H3.5c-.83 0-1.5.67-1.5 1.5v4c0 .83.67 1.5 1.5 1.5h3l4.5 4c.65.58 1.5.1 1.5-.68V5.18c0-.78-.85-1.26-1.5-.68z"/>
			<path id="SpicyLyrics_VolumeWaveLow" d="M15.2 9.6a1 1 0 0 1 1.4 0 3.4 3.4 0 0 1 0 4.8 1 1 0 1 1-1.4-1.4 1.4 1.4 0 0 0 0-2 1 1 0 0 1 0-1.4z"/>
			<path id="SpicyLyrics_VolumeWaveHigh" d="M17.9 6.9a1 1 0 0 1 1.4 0 7.2 7.2 0 0 1 0 10.2 1 1 0 1 1-1.4-1.4 5.2 5.2 0 0 0 0-7.4 1 1 0 0 1 0-1.4z"/>
			<path id="SpicyLyrics_VolumeMute" d="M15.3 8.8a1 1 0 0 1 1.4 0l1.8 1.8 1.8-1.8a1 1 0 1 1 1.4 1.4L19.9 12l1.8 1.8a1 1 0 0 1-1.4 1.4l-1.8-1.8-1.8 1.8a1 1 0 0 1-1.4-1.4l1.8-1.8-1.8-1.8a1 1 0 0 1 0-1.4z"/>
		</svg>
	`,
    // A fixed full-volume glyph marking the loud end of a horizontal volume bar. No ids, so the
    // .Low / .Muted rules that switch the parts of `Volume` never touch it.
    VolumeFull: `
		<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="VolumeFull">
			<path d="M11 4.5 6.5 8.5H3.5c-.83 0-1.5.67-1.5 1.5v4c0 .83.67 1.5 1.5 1.5h3l4.5 4c.65.58 1.5.1 1.5-.68V5.18c0-.78-.85-1.26-1.5-.68z"/>
			<path d="M15.2 9.6a1 1 0 0 1 1.4 0 3.4 3.4 0 0 1 0 4.8 1 1 0 1 1-1.4-1.4 1.4 1.4 0 0 0 0-2 1 1 0 0 1 0-1.4z"/>
			<path d="M17.9 6.9a1 1 0 0 1 1.4 0 7.2 7.2 0 0 1 0 10.2 1 1 0 1 1-1.4-1.4 5.2 5.2 0 0 0 0-7.4 1 1 0 0 1 0-1.4z"/>
		</svg>
	`,
    // One chevron for both card states; NPVLyrics.css turns the whole svg over when the card
    // collapses. The card's morph keeps the main thread busy, so only composited motion shows.
    CardToggle: Line(`<path d="m6 15 6-6 6 6"/>`),
    // The card pushing out to the sidebar's top and bottom, then the chevrons turned inward
    // once it has. Both are stacked so NPVLyrics.css can cross-fade them on the compositor.
    CardExpand: `<span class="SL_IconStack">${Line(
      `<path class="SL_NudgeU" d="m8 9.5 4-4 4 4"/><path class="SL_NudgeD" d="m8 14.5 4 4 4-4"/>`
    )}${Line(
      `<path d="m8 5.5 4 4 4-4"/><path d="m8 18.5 4-4 4 4"/>`
    )}</span>`,
    // Cover on the NowBar's current side, pointing at the side it will move to.
    NowBarSideSwap: Line(
      `<rect class="SL_IconPart SL_IconCover" x="3" y="8" width="8" height="8" rx="2"/><path class="SL_IconPart SL_IconSwapArrow" d="M14.5 12H21m-3-3 3 3-3 3"/>`
    ),
    Heart: `
        <svg viewBox="0 0 1000 1000" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g id="SpicyLyrics_HeartFrame">
                <g id="SpicyLyrics_Heart" clip-path="url(#clip0_1_2)">
                    <g id="SpicyLyrics_HeartOutline">
                        <path id="Vector" d="M982.995 324.097C982.995 180.45 866.598 64 723.02 64C628.493 64 545.998 114.641 500.496 190.119C454.992 114.641 372.499 64 277.973 64C134.394 64 18 180.45 18 324.097C18 356.935 24.3385 388.224 35.436 417.155C121.399 664.536 500.499 936 500.499 936C500.499 936 879.595 664.536 965.562 417.155C976.659 388.226 982.995 356.935 982.995 324.097Z" stroke="white" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>
                    </g>
                    <g id="SpicyLyrics_HeartFill">
                        <ellipse cx="276.5" cy="285.5" rx="244.5" ry="215.5" fill="white"/>
                        <ellipse cx="725" cy="285.5" rx="247" ry="217.5" fill="white"/>
                        <ellipse cx="189" cy="325.5" rx="165" ry="214.5" fill="white"/>
                        <ellipse cx="234.335" cy="472.198" rx="150" ry="272" transform="rotate(-34.3576 234.335 472.198)" fill="white"/>
                        <ellipse cx="298.508" cy="629.28" rx="97.5117" ry="183.378" transform="rotate(-42.2757 298.508 629.28)" fill="white"/>
                        <ellipse cx="390.743" cy="718.138" rx="102.44" ry="192.646" transform="rotate(-42.2757 390.743 718.138)" fill="white"/>
                        <ellipse cx="669.263" cy="652.69" rx="102.44" ry="328.343" transform="rotate(42.28 669.263 652.69)" fill="white"/>
                        <ellipse cx="788.346" cy="447.149" rx="150" ry="262.498" transform="rotate(-143.364 788.346 447.149)" fill="white"/>
                        <ellipse cx="500" cy="588" rx="150" ry="327" fill="white"/>
                        <ellipse cx="499.5" cy="914.5" rx="24.5" ry="13.5" fill="white"/>
                        <ellipse cx="822.516" cy="623.447" rx="55.9753" ry="13.5" transform="rotate(-52.0641 822.516 623.447)" fill="white"/>
                    </g>
                </g>
            </g>
            <defs>
                <clipPath id="clip0_1_2">
                    <rect width="994" height="994" fill="white" transform="translate(3 3)"/>
                </clipPath>
            </defs>
        </svg>
    `,
    // A speech bubble holding two lines of words: the lyrics.
    Lyrics: Line(
      `<path d="M6 4h12a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3h-7l-4.5 3.5V17H6a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3z"/><path d="M7.5 9h9"/><path d="M7.5 12.5h5.5"/>`
    ),
    // A list with a play mark at its head: what plays next.
    Queue: Line(
      `<path d="M3.5 6h8.5"/><path d="M3.5 12h8.5"/><path d="M3.5 18h17"/><path d="M16 4.5v7l5-3.5z"/>`
    ),
    // A stack of lyric sheets: the local TTML files this panel manages.
    LyricsManager: Line(
      `<path d="M8.5 3H17a2.5 2.5 0 0 1 2.5 2.5v11"/><rect x="4" y="7.5" width="11" height="13.5" rx="2.5"/><path d="M7.5 12.5h4"/><path d="M7.5 16.5h4"/>`
    ),
    // Each button is one glyph, the script it switches to: a kana takes the lyrics back to their
    // own script, and a Latin letter under a macron, the mark romanized text is full of, romanizes
    // them.
    DisableRomanization: Line(
      `<path d="M6.5 8h10"/><path d="M11.5 4.5c-.6 4.5-.3 10.5 1 15"/><path d="M16 11c-1.5 4.25-4.75 7.5-7.5 7.5-1.5 0-2.5-1-2.5-2.5 0-2.5 3-4.5 7-4.5 3.5 0 5.75 1.75 5.75 4.25 0 2-1.5 3.5-4.25 4"/>`
    ),
    EnableRomanization: Line(
      `<path d="M6 20.5 12 7.5l6 13"/><path d="M8.5 16h7"/><path d="M8 3.5h8"/>`
    ),
    // Compact layout: small cover and its title on one row, lyrics underneath.
    EnableCompactModeIcon: Line(
      `<rect x="3.5" y="4" width="6.5" height="6.5" rx="1.75"/><path d="M14 7.25h6.5"/><path d="M3.5 15.5h17"/><path d="M3.5 20h11"/>`
    ),
    // Regular layout: large cover, lyrics beside it.
    DisableCompactModeIcon: Line(
      `<rect x="3" y="7.5" width="9" height="9" rx="2"/><path d="M15.5 6.5H21"/><path d="M15.5 12H21"/><path d="M15.5 17.5H19"/>`
    ),
    PiPMode: `<svg data-encore-id="icon" role="img" aria-hidden="true" class="e-91000-icon e-91000-baseline" viewBox="0 0 16 16" style="--encore-icon-height: var(--encore-graphic-size-decorative-smaller); --encore-icon-width: var(--encore-graphic-size-decorative-smaller);"><path d="M16 2.45c0-.8-.65-1.45-1.45-1.45H1.45C.65 1 0 1.65 0 2.45v11.1C0 14.35.65 15 1.45 15h5.557v-1.5H1.5v-11h13V7H16z"></path><path d="M15.25 9.007a.75.75 0 0 1 .75.75v4.493a.75.75 0 0 1-.75.75H9.325a.75.75 0 0 1-.75-.75V9.757a.75.75 0 0 1 .75-.75z"></path></svg>`,
    // Eight teeth, so the 45° hover turn in default.css lands on an identical gear.
    Settings: Line(
      `<g class="SL_IconPart SL_IconGear"><path d="M10.07 5.69L10.48 3.38A8.75 8.75 0 0 1 13.52 3.38L13.93 5.69A6.6 6.6 0 0 1 15.1 6.17L17.02 4.83A8.75 8.75 0 0 1 19.17 6.98L17.83 8.9A6.6 6.6 0 0 1 18.31 10.07L20.62 10.48A8.75 8.75 0 0 1 20.62 13.52L18.31 13.93A6.6 6.6 0 0 1 17.83 15.1L19.17 17.02A8.75 8.75 0 0 1 17.02 19.17L15.1 17.83A6.6 6.6 0 0 1 13.93 18.31L13.52 20.62A8.75 8.75 0 0 1 10.48 20.62L10.07 18.31A6.6 6.6 0 0 1 8.9 17.83L6.98 19.17A8.75 8.75 0 0 1 4.83 17.02L6.17 15.1A6.6 6.6 0 0 1 5.69 13.93L3.38 13.52A8.75 8.75 0 0 1 3.38 10.48L5.69 10.07A6.6 6.6 0 0 1 6.17 8.9L4.83 6.98A8.75 8.75 0 0 1 6.98 4.83L8.9 6.17A6.6 6.6 0 0 1 10.07 5.69Z"/><circle cx="12" cy="12" r="2.75"/></g>`
    )
  };

  // upstream/spicy-lyrics/src/modules/Whentil.ts
  var whentilLogger = new Logger_default("Whentil");
  function Until(statement, callback, maxRepeats = Infinity) {
    let isCancelled = false;
    let hasReset = false;
    let executedCount = 0;
    const resolveStatement = () => typeof statement === "function" ? statement() : statement;
    const runner = () => {
      if (isCancelled || executedCount >= maxRepeats) return;
      const conditionMet = resolveStatement();
      if (!conditionMet) {
        callback();
        executedCount++;
        setTimeout(runner, 0);
      }
    };
    setTimeout(runner, 0);
    return {
      Cancel() {
        isCancelled = true;
      },
      Reset() {
        if (executedCount >= maxRepeats || isCancelled) {
          isCancelled = false;
          hasReset = true;
          executedCount = 0;
          runner();
        }
      }
    };
  }
  function When(statement, callback, repeater = 1, timeoutMs) {
    let isCancelled = false;
    let hasReset = false;
    let executionsRemaining = repeater;
    let deadline = timeoutMs === void 0 ? Infinity : performance.now() + timeoutMs;
    const resolveStatement = () => typeof statement === "function" ? statement() : statement;
    const runner = () => {
      if (isCancelled || executionsRemaining <= 0) return;
      if (performance.now() > deadline) return;
      let conditionMet;
      try {
        conditionMet = resolveStatement();
      } catch (error) {
        setTimeout(runner, 0);
        return;
      }
      if (!conditionMet) {
        setTimeout(runner, 0);
        return;
      }
      executionsRemaining--;
      try {
        callback(conditionMet);
      } catch (error) {
        whentilLogger.error("Callback threw", error);
      }
      if (executionsRemaining > 0) setTimeout(runner, 0);
    };
    setTimeout(runner, 0);
    return {
      Cancel() {
        isCancelled = true;
      },
      Reset() {
        if (executionsRemaining <= 0 || isCancelled) {
          isCancelled = false;
          hasReset = true;
          executionsRemaining = repeater;
          deadline = timeoutMs === void 0 ? Infinity : performance.now() + timeoutMs;
          runner();
        }
      }
    };
  }
  var Whentil = {
    When,
    Until
  };
  var Whentil_default = Whentil;

  // upstream/spicy-lyrics/src/components/Utils/NowBar.ts
  var nowBarLogger = new Logger_default("Now Bar");
  function setText(el2, text) {
    const node = el2.firstChild;
    if (node && node === el2.lastChild && node.nodeType === Node.TEXT_NODE) {
      if (node.nodeValue !== text) node.nodeValue = text;
    } else if (el2.textContent !== text) {
      el2.textContent = text;
    }
  }
  function CreateScrubPreview(host2, keepInsideHost) {
    const el2 = document.createElement("div");
    el2.className = "ScrubPreview";
    el2.setAttribute("aria-hidden", "true");
    host2.appendChild(el2);
    return {
      /** `point` is the screen coordinate on the track's long axis the preview points at. */
      Show: (text, point, vertical) => {
        setText(el2, text);
        el2.classList.toggle("Vertical", vertical);
        const rect = host2.getBoundingClientRect();
        const scale = vertical ? rect.height / (host2.offsetHeight || 1) : rect.width / (host2.offsetWidth || 1);
        const offset2 = (point - (vertical ? rect.top : rect.left)) / (scale || 1);
        if (vertical) {
          el2.style.translate = `0 ${offset2}px`;
        } else if (!keepInsideHost) {
          el2.style.translate = `${offset2}px 0`;
        } else {
          const half = el2.offsetWidth / 2;
          const max = host2.offsetWidth - half;
          el2.style.translate = `${Math.max(half, Math.min(max, offset2))}px 0`;
        }
        el2.classList.add("Visible");
      },
      Hide: () => el2.classList.remove("Visible")
    };
  }
  var ActivePlaybackControlsInstance = null;
  var ActiveVolumeControlInstance = null;
  var lastAudibleVolume = 0;
  var DEFAULT_UNMUTE_VOLUME = 0.5;
  var ActiveSongProgressBarInstance_Map = /* @__PURE__ */ new Map();
  var ActiveSetupSongProgressBarInstance = null;
  var ActiveHeartMaid = null;
  var NowBarObj = {
    Open: false
  };
  var NowBarFullscreenMaid = null;
  function PositionTimelineElement(TimelineElem) {
    const forceInsideMediaContent = IsCompactMode() || IsPIP || !$timelineOutsideMediaContent.get();
    if (forceInsideMediaContent) {
      const MediaContent = PageContainer?.querySelector(
        ".ContentBox .NowBar .Header .MediaBox .MediaContent"
      );
      if (MediaContent && TimelineElem.parentNode !== MediaContent) {
        MediaContent.appendChild(TimelineElem);
      }
    } else {
      const Header = PageContainer?.querySelector(".ContentBox .NowBar .Header");
      const Metadata = Header?.querySelector(".Metadata");
      if (Header && Metadata && TimelineElem.parentNode !== Header) {
        Header.insertBefore(TimelineElem, Metadata);
      }
    }
  }
  function RepositionTimeline() {
    if (!ActiveSetupSongProgressBarInstance) return;
    const TimelineElem = ActiveSetupSongProgressBarInstance.GetElement();
    if (!TimelineElem) return;
    PositionTimelineElement(TimelineElem);
  }
  function OpenNowBar(skipSaving = false) {
    const NowBar = PageContainer?.querySelector(".ContentBox .NowBar");
    if (!NowBar) return;
    const spicyLyricsPage = PageContainer;
    UpdateNowBar(true);
    NowBar.classList.add("Active");
    if (spicyLyricsPage) {
      const wasOpen = spicyLyricsPage.classList.contains("NowBarStatus__Open");
      spicyLyricsPage.classList.remove("NowBarStatus__Closed");
      spicyLyricsPage.classList.add("NowBarStatus__Open");
      if (!wasOpen) Global_default.Event.evoke("nowbar:open", null);
    }
    if (!skipSaving) $isNowBarOpen.set(true);
    setTimeout(() => {
      GetCurrentLyricsContainerInstance()?.Resize();
      QueueForceScroll();
    }, 10);
    if (Fullscreen_default.IsOpen) {
      const MediaBox = PageContainer?.querySelector(
        ".ContentBox .NowBar .Header .MediaBox .MediaContent"
      );
      if (!MediaBox) return;
      const existingPlaybackControls = MediaBox.querySelector(".PlaybackControls");
      if (existingPlaybackControls) {
        MediaBox.removeChild(existingPlaybackControls);
      }
      {
        const AppendQueue = [];
        if (NowBarFullscreenMaid && !NowBarFullscreenMaid?.IsDestroyed()) {
          NowBarFullscreenMaid.Destroy();
        }
        NowBarFullscreenMaid = new Maid();
        {
          const HeartElement = document.createElement("div");
          HeartElement.classList.add("Heart");
          HeartElement.innerHTML = Icons.Heart;
          ActiveHeartMaid = NowBarFullscreenMaid.Give(new Maid());
          const svgElement = HeartElement.querySelector("svg");
          if (svgElement) {
            svgElement.style.pointerEvents = "none";
            const paths = svgElement.querySelectorAll("path");
            paths.forEach((path) => {
              path.style.pointerEvents = "none";
            });
          }
          const onclick = () => {
            if (SpotifyPlayer.GetContentType() === "episode") return;
            const IsLiked = SpotifyPlayer.IsLiked();
            if (IsLiked) {
              HeartElement.classList.remove("Filled");
              HeartElement.classList.remove("press02");
              HeartElement.classList.add("reverse_press02");
              setTimeout(() => {
                HeartElement.classList.remove("reverse_press02");
              }, 160);
            } else {
              HeartElement.classList.add("Filled");
              HeartElement.classList.remove("reverse_press02");
              HeartElement.classList.add("press02");
              setTimeout(() => {
                HeartElement.classList.remove("press02");
              }, 100);
            }
            SpotifyPlayer.ToggleLike();
          };
          HeartElement.addEventListener("click", onclick);
          ActiveHeartMaid.Give(() => {
            HeartElement.removeEventListener("click", onclick);
          });
          let lastStatus = null;
          ActiveHeartMaid.Give(
            Scheduler_default.Interval(() => {
              const IsLiked = SpotifyPlayer.IsLiked();
              if (IsLiked === lastStatus) return;
              lastStatus = IsLiked;
              if (IsLiked) {
                HeartElement.classList.add("Filled");
              } else {
                HeartElement.classList.remove("Filled");
              }
            }, 50)
          );
          AppendQueue.push(HeartElement);
        }
        const SetupPlaybackControls = () => {
          const ControlsElement = document.createElement("div");
          ControlsElement.classList.add("PlaybackControls");
          ControlsElement.innerHTML = `
                    <div class="PlaybackControl ShuffleToggle">
                        ${Icons.Shuffle}
                    </div>
                    ${Icons.PrevTrack}
                    <div class="PlaybackControl PlayStateToggle ${SpotifyPlayer.IsPlaying ? "Playing" : "Paused"}">
                        ${SpotifyPlayer.IsPlaying ? Icons.Pause : Icons.Play}
                    </div>
                    ${Icons.NextTrack}
                    <div class="PlaybackControl LoopToggle">
                        ${SpotifyPlayer.LoopType === "track" ? Icons.LoopTrack : Icons.Loop}
                    </div>
                `;
          if (SpotifyPlayer.LoopType !== "none") {
            const loopToggle = ControlsElement.querySelector(".LoopToggle");
            if (loopToggle) {
              loopToggle.classList.add("Enabled");
            }
          }
          if (SpotifyPlayer.ShuffleType !== "none") {
            const shuffleToggle = ControlsElement.querySelector(".ShuffleToggle");
            if (shuffleToggle) {
              shuffleToggle.classList.add("Enabled");
            }
          }
          const controlsMaid = new Maid();
          const playbackControls = ControlsElement.querySelectorAll(".PlaybackControl");
          playbackControls.forEach((control) => {
            const pressHandler = () => {
              control.classList.add("Pressed");
            };
            const releaseHandler = () => {
              control.classList.remove("Pressed");
            };
            control.addEventListener("mousedown", pressHandler);
            control.addEventListener("touchstart", pressHandler);
            control.addEventListener("mouseup", releaseHandler);
            control.addEventListener("mouseleave", releaseHandler);
            control.addEventListener("touchend", releaseHandler);
            controlsMaid.Give(() => {
              control.removeEventListener("mousedown", pressHandler);
              control.removeEventListener("touchstart", pressHandler);
              control.removeEventListener("mouseup", releaseHandler);
              control.removeEventListener("mouseleave", releaseHandler);
              control.removeEventListener("touchend", releaseHandler);
            });
          });
          const PlayPauseControl = ControlsElement.querySelector(".PlayStateToggle");
          const PrevTrackControl = ControlsElement.querySelector(".PrevTrack");
          const NextTrackControl = ControlsElement.querySelector(".NextTrack");
          const ShuffleControl = ControlsElement.querySelector(".ShuffleToggle");
          const LoopControl = ControlsElement.querySelector(".LoopToggle");
          const playPauseHandler = () => {
            SpotifyPlayer.TogglePlayState();
          };
          const prevTrackHandler = () => {
            SpotifyPlayer.Skip.Prev();
          };
          const nextTrackHandler = () => {
            SpotifyPlayer.Skip.Next();
          };
          const shuffleHandler = () => {
            if (!ShuffleControl) return;
            if (SpotifyPlayer.ShuffleType === "none") {
              SpotifyPlayer.ShuffleType = "normal";
              ShuffleControl.classList.add("Enabled");
              Spicetify.Player.setShuffle(true);
            } else if (SpotifyPlayer.ShuffleType === "normal") {
              SpotifyPlayer.ShuffleType = "none";
              ShuffleControl.classList.remove("Enabled");
              Spicetify.Player.setShuffle(false);
            }
          };
          const loopHandler = () => {
            if (!LoopControl) return;
            if (SpotifyPlayer.LoopType === "none") {
              LoopControl.classList.add("Enabled");
            } else {
              LoopControl.classList.remove("Enabled");
            }
            if (SpotifyPlayer.LoopType === "none") {
              SpotifyPlayer.LoopType = "context";
              Spicetify.Player.setRepeat(1);
            } else if (SpotifyPlayer.LoopType === "context") {
              SpotifyPlayer.LoopType = "track";
              Spicetify.Player.setRepeat(2);
            } else if (SpotifyPlayer.LoopType === "track") {
              SpotifyPlayer.LoopType = "none";
              Spicetify.Player.setRepeat(0);
            }
          };
          if (PlayPauseControl) {
            PlayPauseControl.addEventListener("click", playPauseHandler);
            const el2 = PlayPauseControl;
            controlsMaid.Give(() => el2.removeEventListener("click", playPauseHandler));
          }
          if (PrevTrackControl) {
            PrevTrackControl.addEventListener("click", prevTrackHandler);
            const el2 = PrevTrackControl;
            controlsMaid.Give(() => el2.removeEventListener("click", prevTrackHandler));
          }
          if (NextTrackControl) {
            NextTrackControl.addEventListener("click", nextTrackHandler);
            const el2 = NextTrackControl;
            controlsMaid.Give(() => el2.removeEventListener("click", nextTrackHandler));
          }
          if (ShuffleControl) {
            ShuffleControl.addEventListener("click", shuffleHandler);
            const el2 = ShuffleControl;
            controlsMaid.Give(() => el2.removeEventListener("click", shuffleHandler));
          }
          if (LoopControl) {
            LoopControl.addEventListener("click", loopHandler);
            const el2 = LoopControl;
            controlsMaid.Give(() => el2.removeEventListener("click", loopHandler));
          }
          const cleanup = () => {
            controlsMaid.Destroy();
            if (ControlsElement.parentNode) {
              ControlsElement.parentNode.removeChild(ControlsElement);
            }
          };
          return {
            Apply: () => {
              AppendQueue.push(ControlsElement);
            },
            CleanUp: cleanup,
            GetElement: () => ControlsElement
          };
        };
        const SetupSongProgressBar = () => {
          const songProgressBar = new SongProgressBar();
          ActiveSongProgressBarInstance_Map.set("SongProgressBar_ClassInstance", songProgressBar);
          songProgressBar.Update({
            duration: SpotifyPlayer.GetPosition() ?? 0,
            position: SpotifyPlayer.GetDuration() ?? 0
          });
          const TimelineElem = document.createElement("div");
          ActiveSongProgressBarInstance_Map.set("TimeLineElement", TimelineElem);
          TimelineElem.classList.add("Timeline");
          TimelineElem.innerHTML = `
                    <span class="Time Position">${songProgressBar.GetFormattedPosition() ?? "0:00"}</span>
                    <div class="SliderBar" style="--SliderProgress: ${songProgressBar.GetProgressPercentage() ?? 0}">
                        <div class="Handle"></div>
                    </div>
                    <span class="Time Duration">${songProgressBar.GetFormattedDuration() ?? "0:00"}</span>
                `;
          const SliderBar = TimelineElem.querySelector(".SliderBar");
          if (!SliderBar) {
            nowBarLogger.error("Could not find SliderBar element");
            return null;
          }
          let isDragging = false;
          let dragPositionMs = null;
          const scrubPreview = CreateScrubPreview(TimelineElem, true);
          let isHovering = false;
          const previewAt = (clientX) => {
            const duration = SpotifyPlayer.GetDuration() ?? 0;
            const rect = SliderBar.getBoundingClientRect();
            if (duration <= 0 || rect.width === 0) {
              scrubPreview.Hide();
              return;
            }
            const x = Math.max(rect.left, Math.min(rect.right, clientX));
            const positionMs = Math.floor((x - rect.left) / rect.width * duration);
            scrubPreview.Show(FormatPlaybackTime(positionMs), x, false);
          };
          const handleHoverMove = (event) => {
            if (event.pointerType !== "mouse") return;
            isHovering = true;
            if (!isDragging) previewAt(event.clientX);
          };
          const handleHoverLeave = () => {
            isHovering = false;
            if (!isDragging) scrubPreview.Hide();
          };
          const updateTimelineState = (e = null) => {
            const PositionElem = TimelineElem.querySelector(".Time.Position");
            const DurationElem = TimelineElem.querySelector(".Time.Duration");
            if (!PositionElem || !DurationElem || !SliderBar) {
              nowBarLogger.error("Missing required elements for timeline update");
              return;
            }
            let positionToShow;
            if (isDragging && dragPositionMs !== null) {
              positionToShow = dragPositionMs;
            } else {
              positionToShow = e ?? SpotifyPlayer.GetPosition() ?? 0;
            }
            songProgressBar.Update({
              duration: SpotifyPlayer.GetDuration() ?? 0,
              position: positionToShow
            });
            const sliderPercentage = songProgressBar.GetProgressPercentage();
            const formattedPosition = songProgressBar.GetFormattedPosition();
            const formattedDuration = songProgressBar.GetFormattedDuration();
            if (!isDragging) {
              SliderBar.style.setProperty("--SliderProgress", sliderPercentage.toString());
            }
            setText(DurationElem, formattedDuration);
            setText(PositionElem, formattedPosition);
          };
          const sliderBarHandler = (event) => {
            const positionMs = songProgressBar.CalculatePositionFromClick({
              sliderBar: SliderBar,
              event
            });
            if (typeof SpotifyPlayer !== "undefined" && SpotifyPlayer.Seek) {
              SpotifyPlayer.Seek(positionMs);
            }
          };
          let dragDoc = document;
          const handleDragStart = (event) => {
            isDragging = true;
            dragDoc = SliderBar.ownerDocument ?? document;
            SliderBar.classList.add("Dragging");
            dragDoc.body.style.userSelect = "none";
            SetControlsDragLock(true);
            dragDoc.addEventListener("mousemove", handleDragMove);
            dragDoc.addEventListener("touchmove", handleDragMove);
            dragDoc.addEventListener("mouseup", handleDragEnd);
            dragDoc.addEventListener("touchend", handleDragEnd);
            Global_default.Event.evoke("nowbar:timeline:dragging", { isDragging: true });
            handleDragMove(event);
          };
          const handleDragMove = (event) => {
            if (!isDragging) return;
            let clientX;
            if ("touches" in event) {
              clientX = event.touches[0].clientX;
            } else {
              clientX = event.clientX;
            }
            const rect = SliderBar.getBoundingClientRect();
            const percentage = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
            SliderBar.style.setProperty("--SliderProgress", percentage.toString());
            previewAt(clientX);
            const positionMs = Math.floor(percentage * (SpotifyPlayer.GetDuration() ?? 0));
            dragPositionMs = positionMs;
            songProgressBar.Update({
              duration: SpotifyPlayer.GetDuration() ?? 0,
              position: positionMs
            });
            Global_default.Event.evoke("nowbar:timeline:dragging", {
              isDragging: true,
              percentage,
              positionMs
            });
            const PositionElem = TimelineElem.querySelector(".Time.Position");
            if (PositionElem) {
              setText(PositionElem, songProgressBar.GetFormattedPosition());
            }
          };
          const handleDragEnd = (event) => {
            if (!isDragging) return;
            isDragging = false;
            SliderBar.classList.remove("Dragging");
            dragDoc.body.style.userSelect = "";
            if (!isHovering) scrubPreview.Hide();
            dragDoc.removeEventListener("mousemove", handleDragMove);
            dragDoc.removeEventListener("touchmove", handleDragMove);
            dragDoc.removeEventListener("mouseup", handleDragEnd);
            dragDoc.removeEventListener("touchend", handleDragEnd);
            let clientX;
            if ("changedTouches" in event) {
              clientX = event.changedTouches[0].clientX;
            } else {
              clientX = event.clientX;
            }
            const rect = SliderBar.getBoundingClientRect();
            const percentage = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
            const positionMs = Math.floor(percentage * (SpotifyPlayer.GetDuration() ?? 0));
            dragPositionMs = null;
            Global_default.Event.evoke("nowbar:timeline:dragging", {
              isDragging: false,
              percentage,
              positionMs,
              finalPosition: true
            });
            if (typeof SpotifyPlayer !== "undefined" && SpotifyPlayer.Seek) {
              SpotifyPlayer.Seek(positionMs);
            }
            updateTimelineState();
            SetControlsDragLock(false);
          };
          const timelineMaid = new Maid();
          SliderBar.addEventListener("mousedown", handleDragStart);
          SliderBar.addEventListener("touchstart", handleDragStart);
          SliderBar.addEventListener("click", sliderBarHandler);
          SliderBar.addEventListener("pointerenter", handleHoverMove);
          SliderBar.addEventListener("pointermove", handleHoverMove);
          SliderBar.addEventListener("pointerleave", handleHoverLeave);
          timelineMaid.Give(() => {
            SliderBar.removeEventListener("click", sliderBarHandler);
            SliderBar.removeEventListener("pointerenter", handleHoverMove);
            SliderBar.removeEventListener("pointermove", handleHoverMove);
            SliderBar.removeEventListener("pointerleave", handleHoverLeave);
            SliderBar.removeEventListener("mousedown", handleDragStart);
            SliderBar.removeEventListener("touchstart", handleDragStart);
            dragDoc.removeEventListener("mousemove", handleDragMove);
            dragDoc.removeEventListener("touchmove", handleDragMove);
            dragDoc.removeEventListener("mouseup", handleDragEnd);
            dragDoc.removeEventListener("touchend", handleDragEnd);
            if (isDragging) {
              isDragging = false;
              SliderBar.classList.remove("Dragging");
              dragDoc.body.style.userSelect = "";
              SetControlsDragLock(false);
            }
          });
          updateTimelineState();
          ActiveSongProgressBarInstance_Map.set("updateTimelineState_Function", updateTimelineState);
          const cleanup = () => {
            timelineMaid.Destroy();
            const progressBar = ActiveSongProgressBarInstance_Map.get("SongProgressBar_ClassInstance");
            if (progressBar) progressBar.Destroy();
            if (TimelineElem.parentNode) TimelineElem.parentNode.removeChild(TimelineElem);
            ActiveSongProgressBarInstance_Map.clear();
          };
          return {
            Apply: () => {
              if (IsCompactMode() || IsPIP || !$timelineOutsideMediaContent.get()) {
                AppendQueue.push(TimelineElem);
              } else {
                PositionTimelineElement(TimelineElem);
              }
            },
            GetElement: () => TimelineElem,
            CleanUp: cleanup
          };
        };
        const SetupVolumeControl = () => {
          const VolumeElement = document.createElement("div");
          VolumeElement.classList.add("VolumeControl");
          VolumeElement.innerHTML = `
                    <div class="VolumeFill"></div>
                    <div class="Handle"></div>
                    <div class="VolumeIcon">${Icons.Volume}</div>
                    <div class="VolumeMaxIcon">${Icons.VolumeFull}</div>
                `;
          const svgElement = VolumeElement.querySelector("svg");
          if (svgElement) {
            svgElement.style.pointerEvents = "none";
            svgElement.querySelectorAll("path").forEach((path) => {
              path.style.pointerEvents = "none";
            });
          }
          const IconElement = VolumeElement.querySelector(".VolumeIcon");
          if (!IconElement) {
            nowBarLogger.error("Could not find VolumeControl elements");
            return null;
          }
          const volumeMaid = new Maid();
          let isDragging = false;
          let currentLevel = 0;
          const clamp2 = (value) => Math.max(0, Math.min(1, value));
          const scrubPreview = CreateScrubPreview(VolumeElement, false);
          let isHovering = false;
          const ICON_COVERED_LEVEL = 0.09;
          const render = (volume) => {
            const level = clamp2(volume);
            currentLevel = level;
            if (level > 0) lastAudibleVolume = level;
            VolumeElement.style.setProperty("--VolumeLevel", level.toString());
            VolumeElement.classList.toggle("IconOnFill", level >= ICON_COVERED_LEVEL);
            VolumeElement.classList.toggle("Muted", level <= 0);
            VolumeElement.classList.toggle("Low", level > 0 && level < 0.5);
            VolumeElement.classList.toggle("High", level >= 0.5);
          };
          const commit = (volume) => {
            const level = clamp2(volume);
            const wasMuted = currentLevel <= 0;
            render(level);
            try {
              if (wasMuted && level > 0) {
                Spicetify.Player.setMute?.(false);
              }
              Spicetify.Player.setVolume(level);
            } catch (err) {
              nowBarLogger.error("Couldn't set the volume", err);
            }
          };
          const pointFromEvent = (event) => {
            if ("touches" in event && event.touches.length > 0) return event.touches[0];
            if ("changedTouches" in event && event.changedTouches.length > 0) {
              return event.changedTouches[0];
            }
            return event;
          };
          const percentageFromEvent = (event) => {
            const point = pointFromEvent(event);
            const rect = VolumeElement.getBoundingClientRect();
            if (rect.width > rect.height) {
              return clamp2((point.clientX - rect.left) / rect.width);
            }
            if (rect.height === 0) return currentLevel;
            return clamp2(1 - (point.clientY - rect.top) / rect.height);
          };
          const previewLevel = (event, level) => {
            const point = pointFromEvent(event);
            const rect = VolumeElement.getBoundingClientRect();
            const vertical = rect.width <= rect.height;
            const along = vertical ? Math.max(rect.top, Math.min(rect.bottom, point.clientY)) : Math.max(rect.left, Math.min(rect.right, point.clientX));
            scrubPreview.Show(`${Math.round(level * 100)}%`, along, vertical);
          };
          const handleHoverMove = (event) => {
            if (event.pointerType !== "mouse") return;
            isHovering = true;
            if (isDragging) return;
            if (event.target?.closest?.(".VolumeIcon")) {
              scrubPreview.Hide();
            } else {
              previewLevel(event, percentageFromEvent(event));
            }
          };
          const handleHoverLeave = () => {
            isHovering = false;
            if (!isDragging) scrubPreview.Hide();
          };
          const toggleMute = () => {
            if (currentLevel > 0) {
              lastAudibleVolume = currentLevel;
              commit(0);
            } else {
              commit(lastAudibleVolume > 0 ? lastAudibleVolume : DEFAULT_UNMUTE_VOLUME);
            }
          };
          let dragDoc = document;
          let pendingIconTap = false;
          let pressX = 0;
          let pressY = 0;
          const ICON_DRAG_THRESHOLD_PX = 4;
          let lastTouchAt = -Infinity;
          const EMULATED_MOUSE_WINDOW_MS = 800;
          const handleDragStart = (event) => {
            if ("touches" in event) {
              lastTouchAt = performance.now();
            } else if (performance.now() - lastTouchAt < EMULATED_MOUSE_WINDOW_MS) {
              return;
            }
            pendingIconTap = !!event.target?.closest?.(".VolumeIcon");
            const press = pointFromEvent(event);
            pressX = press.clientX;
            pressY = press.clientY;
            dragDoc = VolumeElement.ownerDocument ?? document;
            isDragging = true;
            VolumeElement.classList.add("Dragging");
            dragDoc.body.style.userSelect = "none";
            SetControlsDragLock(true);
            dragDoc.addEventListener("mousemove", handleDragMove);
            dragDoc.addEventListener("touchmove", handleDragMove);
            dragDoc.addEventListener("mouseup", handleDragEnd);
            dragDoc.addEventListener("touchend", handleDragEnd);
            dragDoc.addEventListener("touchcancel", handleDragCancel);
            if (!pendingIconTap) handleDragMove(event);
          };
          const handleDragMove = (event) => {
            if (!isDragging) return;
            if (pendingIconTap) {
              const point = pointFromEvent(event);
              const travel = Math.hypot(point.clientX - pressX, point.clientY - pressY);
              if (travel < ICON_DRAG_THRESHOLD_PX) return;
              pendingIconTap = false;
            }
            const level = percentageFromEvent(event);
            commit(level);
            previewLevel(event, level);
          };
          const stopDrag = () => {
            isDragging = false;
            VolumeElement.classList.remove("Dragging");
            dragDoc.body.style.userSelect = "";
            dragDoc.removeEventListener("mousemove", handleDragMove);
            dragDoc.removeEventListener("touchmove", handleDragMove);
            dragDoc.removeEventListener("mouseup", handleDragEnd);
            dragDoc.removeEventListener("touchend", handleDragEnd);
            dragDoc.removeEventListener("touchcancel", handleDragCancel);
            if (!isHovering) scrubPreview.Hide();
          };
          const handleDragEnd = (event) => {
            if (!isDragging) return;
            if ("changedTouches" in event) lastTouchAt = performance.now();
            stopDrag();
            if (pendingIconTap) {
              pendingIconTap = false;
              toggleMute();
            } else {
              commit(percentageFromEvent(event));
            }
            SetControlsDragLock(false);
          };
          const handleDragCancel = () => {
            if (!isDragging) return;
            lastTouchAt = performance.now();
            pendingIconTap = false;
            stopDrag();
            SetControlsDragLock(false);
          };
          const wheelHandler2 = (event) => {
            event.preventDefault();
            event.stopPropagation();
            const step = 0.05;
            commit(event.deltaY < 0 ? currentLevel + step : currentLevel - step);
          };
          VolumeElement.addEventListener("mousedown", handleDragStart);
          VolumeElement.addEventListener("touchstart", handleDragStart);
          VolumeElement.addEventListener("wheel", wheelHandler2, { passive: false });
          VolumeElement.addEventListener("pointerenter", handleHoverMove);
          VolumeElement.addEventListener("pointermove", handleHoverMove);
          VolumeElement.addEventListener("pointerleave", handleHoverLeave);
          volumeMaid.Give(() => {
            VolumeElement.removeEventListener("pointerenter", handleHoverMove);
            VolumeElement.removeEventListener("pointermove", handleHoverMove);
            VolumeElement.removeEventListener("pointerleave", handleHoverLeave);
            VolumeElement.removeEventListener("mousedown", handleDragStart);
            VolumeElement.removeEventListener("touchstart", handleDragStart);
            VolumeElement.removeEventListener("wheel", wheelHandler2);
            handleDragCancel();
          });
          render(Spicetify.Player.getVolume() ?? 0);
          const cleanup = () => {
            volumeMaid.Destroy();
            if (VolumeElement.parentNode) {
              VolumeElement.parentNode.removeChild(VolumeElement);
            }
          };
          return {
            Apply: () => {
              AppendQueue.push(VolumeElement);
            },
            CleanUp: cleanup,
            GetElement: () => VolumeElement,
            SetVolume: (volume) => render(volume),
            IsDragging: () => isDragging
          };
        };
        ActivePlaybackControlsInstance = SetupPlaybackControls();
        if (ActivePlaybackControlsInstance) {
          ActivePlaybackControlsInstance.Apply();
        }
        if ($showVolumeSlider.get()) {
          ActiveVolumeControlInstance = SetupVolumeControl();
          if (ActiveVolumeControlInstance) {
            ActiveVolumeControlInstance.Apply();
          }
        }
        ActiveSetupSongProgressBarInstance = SetupSongProgressBar();
        if (ActiveSetupSongProgressBarInstance) {
          ActiveSetupSongProgressBarInstance.Apply();
        }
        const mediaContentTask = Whentil_default.When(
          () => PageContainer?.querySelector(
            ".ContentBox .NowBar .Header .MediaBox .MediaContent .ViewControls"
          ),
          () => {
            const MediaBox2 = PageContainer?.querySelector(
              ".ContentBox .NowBar .Header .MediaBox .MediaContent"
            );
            if (!MediaBox2) return;
            const viewControls = MediaBox2.querySelector(".ViewControls");
            const fragment = document.createDocumentFragment();
            AppendQueue.forEach((element) => {
              fragment.appendChild(element);
            });
            MediaBox2.innerHTML = "";
            if (viewControls) MediaBox2.appendChild(viewControls);
            MediaBox2.appendChild(fragment);
          }
        );
        NowBarFullscreenMaid.Give({ Destroy: mediaContentTask.Cancel });
      }
    }
    NowBarObj.Open = true;
    platform_default.AppendViewControls(true);
  }
  function CleanUpActiveComponents() {
    if (NowBarFullscreenMaid && !NowBarFullscreenMaid?.IsDestroyed()) {
      NowBarFullscreenMaid.Destroy();
    }
    if (ActivePlaybackControlsInstance) {
      ActivePlaybackControlsInstance?.CleanUp();
      ActivePlaybackControlsInstance = null;
    }
    if (ActiveSetupSongProgressBarInstance) {
      ActiveSetupSongProgressBarInstance?.CleanUp();
      ActiveSetupSongProgressBarInstance = null;
    }
    if (ActiveVolumeControlInstance) {
      ActiveVolumeControlInstance?.CleanUp();
      ActiveVolumeControlInstance = null;
    }
    if (ActiveSongProgressBarInstance_Map.size > 0) {
      ActiveSongProgressBarInstance_Map?.clear();
    }
    const MediaContent = PageContainer?.querySelector(
      ".ContentBox .NowBar .Header .MediaBox .MediaContent"
    );
    if (MediaContent) {
      const heart = MediaContent.querySelector(".Heart");
      if (heart) MediaContent.removeChild(heart);
      const playbackControls = MediaContent.querySelector(".PlaybackControls");
      if (playbackControls) MediaContent.removeChild(playbackControls);
      const timeline = MediaContent.querySelector(".Timeline");
      if (timeline) MediaContent.removeChild(timeline);
      const volumeControl = MediaContent.querySelector(".VolumeControl");
      if (volumeControl) MediaContent.removeChild(volumeControl);
    }
    const headerTimeline = PageContainer?.querySelector(
      ".ContentBox .NowBar .Header > .Timeline"
    );
    if (headerTimeline) headerTimeline.remove();
  }
  function CloseNowBar() {
    NowBarObj.Open = false;
    const NowBar = PageContainer?.querySelector(".ContentBox .NowBar");
    if (!NowBar) return;
    NowBar.classList.remove("Active");
    $isNowBarOpen.set(false);
    CleanUpActiveComponents();
    const spicyLyricsPage = PageContainer;
    if (spicyLyricsPage) {
      const wasOpen = spicyLyricsPage.classList.contains("NowBarStatus__Open");
      spicyLyricsPage.classList.remove("NowBarStatus__Open");
      spicyLyricsPage.classList.add("NowBarStatus__Closed");
      if (wasOpen) Global_default.Event.evoke("nowbar:close", null);
    }
    setTimeout(() => {
      GetCurrentLyricsContainerInstance()?.Resize();
      QueueForceScroll();
    }, 10);
    platform_default.AppendViewControls(true);
  }
  async function navigateFromFullscreen(pathname) {
    if (IsFullscreenClosing()) return;
    if (!IsPIP && Fullscreen_default.IsOpen && !await Fullscreen_default.Close()) return;
    Session_default.Navigate({ pathname });
    if (IsPIP) globalThis.focus();
  }
  var metadataUpdateToken = 0;
  function ReleaseYearQueryForPlaying() {
    if (SpotifyPlayer.GetContentType() === "episode") return null;
    const uri = SpotifyPlayer.GetUri();
    if (!uri) return null;
    return {
      uri,
      title: SpotifyPlayer.GetName() ?? "",
      artist: SpotifyPlayer.GetArtists()?.[0]?.name ?? "",
      album: SpotifyPlayer.GetAlbumName() ?? ""
    };
  }
  function SyncReleaseYear() {
    const marquee = PageContainer?.querySelector(
      ".ContentBox .NowBar .Header .Metadata .Artists > span"
    );
    if (!marquee) return;
    marquee.querySelector(".ReleaseYear")?.remove();
    const position = $releaseYearPosition.get();
    const query = ReleaseYearQueryForPlaying();
    if (position === "off" || !query) return;
    const known = PeekReleaseYear(query.uri);
    if (known === null) return;
    const label = document.createElement("span");
    label.className = `ReleaseYear ${position === "left" ? "Before" : "After"}`;
    label.textContent = known ?? "0000";
    if (known === void 0) label.classList.add("Pending");
    if (position === "left") marquee.prepend(label);
    else marquee.append(label);
    if (known !== void 0) return;
    GetReleaseYear(query).then((year) => {
      if (!label.isConnected || SpotifyPlayer.GetUri() !== query.uri) return;
      if (!year) {
        label.remove();
        return;
      }
      label.textContent = year;
      label.classList.remove("Pending");
    });
  }
  function UpdateNowBar(force = false) {
    const NowBar = PageContainer?.querySelector(".ContentBox .NowBar");
    if (!NowBar) return;
    const waitForTransitionEnd = (el2, propertyName, timeoutMs) => new Promise((resolve2) => {
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        el2.removeEventListener("transitionend", onEnd);
        clearTimeout(t);
        resolve2();
      };
      const onEnd = (e) => {
        if (e.target === el2 && e.propertyName === propertyName) finish();
      };
      const t = window.setTimeout(finish, timeoutMs);
      el2.addEventListener("transitionend", onEnd);
    });
    const MetadataContainer = NowBar.querySelector(".Header .Metadata");
    const ArtistsSpan = MetadataContainer.querySelector(".Artists span");
    const MediaImageContainer = NowBar.querySelector(".Header .MediaBox .MediaImageContainer");
    const SongNameSpan = MetadataContainer.querySelector(".SongName span");
    if (!$isNowBarOpen.get() && !force) return;
    const releaseYearQuery = $releaseYearPosition.get() !== "off" ? ReleaseYearQueryForPlaying() : null;
    if (releaseYearQuery) void GetReleaseYear(releaseYearQuery);
    const coverArt = SpotifyPlayer.GetCover("xlarge");
    if (!MediaImageContainer || !coverArt) {
      return;
    }
    const previousCoverArt = MediaImageContainer.getAttribute("last-image");
    const previousCoverArtUrl = MediaImageContainer.getAttribute("last-image-url");
    const isLocalCover = coverArt.startsWith("spotify:local");
    const finalUrl = coverArt.startsWith("spotify:image:") ? `https://i.scdn.co/image/${coverArt.slice("spotify:image:".length)}` : coverArt;
    if (previousCoverArt === coverArt) {
      const fromImage = MediaImageContainer.querySelector(".fi_FromImage");
      const toImage = MediaImageContainer.querySelector(".ti_ToImage");
      const restoredUrl = previousCoverArtUrl ?? finalUrl;
      if (fromImage) {
        const hasBg = !!fromImage.style.backgroundImage && fromImage.style.backgroundImage !== "none";
        if (!fromImage.classList.contains("containsImage") || !hasBg) {
          fromImage.style.backgroundImage = `url("${restoredUrl}")`;
          fromImage.classList.add("containsImage");
        }
        fromImage.classList.remove("MB_anim_fimg");
      }
      if (toImage) {
        toImage.classList.remove("MB_anim_enter");
        toImage.classList.add("MB_hidden");
      }
    } else {
      const updateToken = `${SpotifyPlayer.GetId() ?? ""}:${coverArt}`;
      MediaImageContainer.setAttribute("data-update-token", updateToken);
      const displayUrlPromise = isLocalCover ? Promise.resolve(finalUrl) : BlobURLMaker(finalUrl).then((blobUrl) => blobUrl ?? coverArt).catch(() => coverArt);
      displayUrlPromise.then((displayUrl) => {
        if (!MediaImageContainer.isConnected) return;
        const latestToken = MediaImageContainer.getAttribute("data-update-token");
        if (latestToken !== updateToken) return;
        MediaImageContainer.setAttribute("last-image", coverArt ?? "");
        MediaImageContainer.setAttribute("last-image-url", displayUrl);
        const fromImage = MediaImageContainer.querySelector(".fi_FromImage");
        const toImage = MediaImageContainer.querySelector(".ti_ToImage");
        if (!toImage) return;
        toImage.style.backgroundImage = `url("${displayUrl}")`;
        toImage.classList.remove("MB_hidden");
        toImage.classList.add("containsImage");
        const canAnimate = !!fromImage && fromImage.classList.contains("containsImage");
        if (canAnimate) {
          if (toImage.classList.contains("containsImage")) {
            toImage.classList.add("MB_anim_enter");
            fromImage?.classList.add("MB_anim_fimg");
          }
          setTimeout(async () => {
            const latestInnerToken = MediaImageContainer.getAttribute("data-update-token");
            if (latestInnerToken !== updateToken) return;
            fromImage.style.backgroundImage = `url("${displayUrl}")`;
            fromImage.classList.add("containsImage");
            fromImage.classList.remove("MB_anim_fimg");
            await waitForTransitionEnd(fromImage, "opacity", 950);
            const latestAfterFadeToken = MediaImageContainer.getAttribute("data-update-token");
            if (latestAfterFadeToken !== updateToken) return;
            toImage.classList.add("MB_hidden");
            toImage.classList.remove("MB_anim_enter");
          }, 1100);
        } else {
          toImage.classList.remove("MB_anim_enter");
          toImage.classList.add("MB_hidden");
          if (fromImage) {
            fromImage.style.backgroundImage = `url("${displayUrl}")`;
            fromImage.classList.add("containsImage");
            fromImage.classList.remove("MB_anim_fimg");
          } else {
            toImage.classList.remove("MB_hidden");
            toImage.classList.add("containsImage");
          }
        }
      });
    }
    MetadataContainer.classList.add("tr_VisuallyHidden");
    const metadataToken = ++metadataUpdateToken;
    setTimeout(() => {
      if (metadataToken !== metadataUpdateToken) return;
      const songName = SpotifyPlayer.GetName();
      if (SongNameSpan) {
        SongNameSpan.textContent = songName ?? "";
        if (Fullscreen_default.IsOpen) {
          const albumUri = Spicetify?.Player?.data?.item?.metadata?.album_uri;
          const albumId = albumUri?.split(":")?.[2];
          if (albumId) {
            SongNameSpan.classList.add("Clickable");
            SongNameSpan.onclick = () => navigateFromFullscreen(`/album/${albumId}`);
          } else {
            SongNameSpan.classList.remove("Clickable");
            SongNameSpan.onclick = null;
          }
        } else {
          SongNameSpan.classList.remove("Clickable");
          SongNameSpan.onclick = null;
        }
      }
      const contentType = SpotifyPlayer.GetContentType();
      const ArtistsDiv = MetadataContainer.querySelector(".Artists");
      if (contentType === "episode") {
        const showName = SpotifyPlayer.GetShowName();
        if (ArtistsDiv) {
          ArtistsDiv.innerHTML = "<span></span>";
          const span = ArtistsDiv.querySelector("span");
          if (span) span.textContent = showName ?? "";
        }
      }
      const artists = SpotifyPlayer.GetArtists();
      if (artists && ArtistsDiv && contentType !== "episode") {
        if (Fullscreen_default.IsOpen) {
          ArtistsDiv.innerHTML = "";
          const scrollWrapper = document.createElement("span");
          artists.forEach((artist, idx) => {
            const artistId = artist.uri?.split(":")?.[2];
            const span = document.createElement("span");
            span.textContent = artist.name;
            if (artistId) {
              span.classList.add("Clickable");
              span.onclick = () => navigateFromFullscreen(`/artist/${artistId}`);
            }
            scrollWrapper.appendChild(span);
            if (idx < artists.length - 1) {
              scrollWrapper.appendChild(document.createTextNode(", "));
            }
          });
          ArtistsDiv.appendChild(scrollWrapper);
        } else {
          ArtistsDiv.innerHTML = "<span></span>";
          const span = ArtistsDiv.querySelector("span");
          if (span) span.textContent = artists.map((artist) => artist.name).join(", ");
        }
      }
      SyncReleaseYear();
      setTimeout(() => {
        if (metadataToken !== metadataUpdateToken) return;
        MetadataContainer.classList.remove("tr_VisuallyHidden");
      }, 80);
    }, 350);
  }
  function ResolveNowBarSide(page2) {
    if (page2.classList.contains("CompactMode")) return "left";
    if (page2.querySelector(".ContentBox")?.classList.contains("LyricsHidden")) return "left";
    return $nowBarSide.get() === "right" ? "right" : "left";
  }
  function Session_NowBar_SetSide() {
    const NowBar = PageContainer?.querySelector(".ContentBox .NowBar");
    if (!NowBar) return;
    const spicyLyricsPage = PageContainer;
    if (!spicyLyricsPage) return;
    const CurrentSide = $nowBarSide.get();
    if (CurrentSide !== "left" && CurrentSide !== "right") $nowBarSide.set("left");
    const right = ResolveNowBarSide(spicyLyricsPage) === "right";
    NowBar.classList.toggle("RightSide", right);
    NowBar.classList.toggle("LeftSide", !right);
    spicyLyricsPage.classList.toggle("NowBarSide__Right", right);
    spicyLyricsPage.classList.toggle("NowBarSide__Left", !right);
    setTimeout(() => {
      GetCurrentLyricsContainerInstance()?.Resize();
      QueueForceScroll();
    }, 10);
  }
  function SyncNowBarSide() {
    const page2 = PageContainer;
    if (!page2) return;
    const right = ResolveNowBarSide(page2) === "right";
    if (page2.classList.contains(right ? "NowBarSide__Right" : "NowBarSide__Left")) return;
    Session_NowBar_SetSide();
  }
  function DeregisterNowBarBtn() {
    platform_default.AppendViewControls(true);
  }
  Global_default.Event.listen("playback:playpause", (e) => {
    if (Fullscreen_default.IsOpen) {
      if (ActivePlaybackControlsInstance) {
        const PlaybackControls = ActivePlaybackControlsInstance.GetElement();
        const PlayPauseButton = PlaybackControls.querySelector(".PlayStateToggle");
        if (!PlayPauseButton) return;
        if (e.data.isPaused) {
          PlayPauseButton.classList.remove("Playing");
          PlayPauseButton.classList.add("Paused");
          const SVG = PlayPauseButton.querySelector("svg");
          if (SVG) ReplaceIcon(SVG, Icons.Play);
        } else {
          PlayPauseButton.classList.remove("Paused");
          PlayPauseButton.classList.add("Playing");
          const SVG = PlayPauseButton.querySelector("svg");
          if (SVG) ReplaceIcon(SVG, Icons.Pause);
        }
      }
    }
  });
  function ReplaceIcon(svg, markup) {
    const template = document.createElement("template");
    template.innerHTML = markup.trim();
    const icon = template.content.firstElementChild;
    if (icon) svg.replaceWith(icon);
  }
  Global_default.Event.listen("playback:loop", (e) => {
    if (Fullscreen_default.IsOpen) {
      if (ActivePlaybackControlsInstance) {
        const PlaybackControls = ActivePlaybackControlsInstance.GetElement();
        const LoopButton = PlaybackControls.querySelector(".LoopToggle");
        if (!LoopButton) return;
        const SVG = LoopButton.querySelector("svg");
        if (!SVG) return;
        ReplaceIcon(SVG, e === "track" ? Icons.LoopTrack : Icons.Loop);
        if (e !== "none") {
          LoopButton.classList.add("Enabled");
        } else {
          LoopButton.classList.remove("Enabled");
        }
      }
    }
  });
  Global_default.Event.listen("playback:shuffle", (e) => {
    if (Fullscreen_default.IsOpen) {
      if (ActivePlaybackControlsInstance) {
        const PlaybackControls = ActivePlaybackControlsInstance.GetElement();
        const ShuffleButton = PlaybackControls.querySelector(".ShuffleToggle");
        if (!ShuffleButton) return;
        if (e !== "none") {
          ShuffleButton.classList.add("Enabled");
        } else {
          ShuffleButton.classList.remove("Enabled");
        }
      }
    }
  });
  Global_default.Event.listen("playback:position", (e) => {
    if (Fullscreen_default.IsOpen) {
      if (ActiveSetupSongProgressBarInstance) {
        const updateTimelineState = ActiveSongProgressBarInstance_Map.get(
          "updateTimelineState_Function"
        );
        updateTimelineState(e);
      }
    }
  });
  Global_default.Event.listen("playback:volume", (volume) => {
    if (!Fullscreen_default.IsOpen) return;
    if (!$showVolumeSlider.get()) return;
    if (!ActiveVolumeControlInstance) return;
    if (ActiveVolumeControlInstance.IsDragging()) return;
    ActiveVolumeControlInstance.SetVolume(volume);
  });
  Global_default.Event.listen("fullscreen:exit", () => {
    CleanUpActiveComponents();
    CleanupMediaBox();
  });
  Global_default.Event.listen("page:destroy", () => {
    CleanupMediaBox();
    CleanUpActiveComponents();
  });
  Global_default.Event.listen("nowbar:timeline:dragging", () => {
    ResetLastLine();
    QueueForceScroll();
  });
  Global_default.Event.listen("compact-mode:enable", () => {
    RepositionTimeline();
  });
  Global_default.Event.listen("compact-mode:disable", () => {
    RepositionTimeline();
  });
  $timelineOutsideMediaContent.subscribe(() => {
    RepositionTimeline();
  });
  $releaseYearPosition.listen(() => SyncReleaseYear());
  $showVolumeSlider.listen(() => {
    if (!Fullscreen_default.IsOpen) return;
    CleanUpActiveComponents();
    OpenNowBar(true);
  });
  onExperimentChange((experiment) => {
    if (!experiment.rebuildsNowBar) return;
    if (!Fullscreen_default.IsOpen) return;
    CleanUpActiveComponents();
    OpenNowBar(true);
  });

  // upstream/spicy-lyrics/src/utils/TextScroller.ts
  var SPEED_EM_PER_S = 2;
  var RAMP_S = 0.6;
  var MIN_TRAVEL_S = 1.2;
  var START_HOLD_S = 3;
  var END_HOLD_S = 2;
  var MIN_OVERFLOW_PX = 1;
  var RESIZE_SETTLE_MS = 200;
  var ANIMATION_ID = "SL_TextScroller";
  function rampEasing(seconds, supportsLinear) {
    if (!supportsLinear) return "ease-in-out";
    const r = Math.min(RAMP_S / seconds, 0.5);
    const peak = 1 / (1 - r);
    const steps = 8;
    const points = ["0 0%"];
    for (let i = 1; i <= steps; i++) {
      const u = r * i / steps;
      points.push(`${(peak * u * u / (2 * r)).toFixed(5)} ${(u * 100).toFixed(3)}%`);
    }
    for (let i = steps - 1; i >= 0; i--) {
      const u = 1 - r * i / steps;
      const rest = 1 - u;
      points.push(`${(1 - peak * rest * rest / (2 * r)).toFixed(5)} ${(u * 100).toFixed(3)}%`);
    }
    return `linear(${points.join(", ")})`;
  }
  function sameShape(a, b) {
    if (!a || !b) return a === b;
    return Math.abs(a[0] - b[0]) < 1 && Math.abs(a[1] - b[1]) < 1 && a[2] === b[2];
  }
  function CreateTextScroller(boxes, options2 = {}) {
    const members = boxes.map((box) => ({ box, track: null, animation: null, shape: null }));
    const doc = boxes[0]?.ownerDocument ?? document;
    const view = doc.defaultView ?? window;
    const supportsLinear = view.CSS.supports("animation-timing-function", "linear(0, 1)");
    const reducedMotion2 = options2.holdOnReducedMotion ? view.matchMedia("(prefers-reduced-motion: reduce)") : null;
    let frame2 = 0;
    let settleTimer = 0;
    let slidingTimer = 0;
    let restartQueued = false;
    let destroyed = false;
    let paused = !!options2.paused;
    const resizeObserver2 = new view.ResizeObserver(onResize);
    const mutationObserver2 = new view.MutationObserver(() => schedule(true));
    for (const { box } of members) {
      resizeObserver2.observe(box);
      mutationObserver2.observe(box, { childList: true, subtree: true, characterData: true });
    }
    function onResize() {
      if (destroyed) return;
      if (!members.some((m) => m.animation)) {
        schedule(false);
        return;
      }
      view.clearTimeout(settleTimer);
      settleTimer = view.setTimeout(() => {
        settleTimer = 0;
        schedule(false);
      }, RESIZE_SETTLE_MS);
    }
    function schedule(restart) {
      if (destroyed) return;
      restartQueued ||= restart;
      if (restart && settleTimer) {
        view.clearTimeout(settleTimer);
        settleTimer = 0;
      }
      if (frame2) return;
      frame2 = view.requestAnimationFrame(() => {
        frame2 = 0;
        const restartNow = restartQueued;
        restartQueued = false;
        build(restartNow);
      });
    }
    function measure(member) {
      const track = member.box.firstElementChild;
      if (track !== member.track) {
        if (member.track) resizeObserver2.unobserve(member.track);
        member.animation?.cancel();
        member.animation = null;
        member.track = track;
        if (track) resizeObserver2.observe(track);
      }
      const { box } = member;
      if (!track || box.offsetWidth === 0 || track.offsetWidth === 0) {
        member.shape = null;
        return null;
      }
      const boxStyle = view.getComputedStyle(box);
      const trackStyle = view.getComputedStyle(track);
      const boxRect = box.getBoundingClientRect();
      const scale = boxRect.width / box.offsetWidth || 1;
      const shift = parseFloat(trackStyle.translate) || 0;
      const left = (track.getBoundingClientRect().left - boxRect.left) / scale - shift;
      const paddingLeft = parseFloat(boxStyle.paddingLeft) || 0;
      const paddingRight = parseFloat(boxStyle.paddingRight) || 0;
      const windowLeft = box.clientLeft + paddingLeft;
      const windowRight = box.clientLeft + box.clientWidth - paddingRight;
      const from = windowLeft - left;
      const to = windowRight - (left + track.offsetWidth);
      const fontSize = parseFloat(trackStyle.fontSize) || 16;
      member.shape = [from, to, fontSize];
      const distance = from - to;
      if (distance < MIN_OVERFLOW_PX) return null;
      const seconds = Math.max(MIN_TRAVEL_S, distance / (fontSize * SPEED_EM_PER_S) + RAMP_S);
      return { member, track, from, to, seconds };
    }
    function build(restart) {
      if (destroyed) return;
      const previous = members.map((m) => m.shape);
      const travels = members.map(measure);
      if (options2.overflowClass) {
        members.forEach((m, i) => m.box.classList.toggle(options2.overflowClass, travels[i] !== null));
      }
      if (!restart && members.every((m, i) => sameShape(m.shape, previous[i]))) return;
      for (const member of members) {
        member.animation?.cancel();
        member.animation = null;
      }
      stopSliding();
      const moving = travels.filter((t) => t !== null);
      if (paused || moving.length === 0 || reducedMotion2?.matches) return;
      const longest = Math.max(...moving.map((t) => t.seconds));
      const cycle = START_HOLD_S + longest + END_HOLD_S + longest;
      const at = (s) => Math.min(s / cycle, 1);
      const startTime = doc.timeline.currentTime;
      for (const { member, track, from, to, seconds } of moving) {
        if (options2.slidingClass || options2.settlingClass) member.box.style.setProperty("--TextScrollTravel", `${from - to}px`);
        const easing = rampEasing(seconds, supportsLinear);
        const start2 = `${from}px`;
        const end = `${to}px`;
        member.animation = track.animate(
          [
            { offset: 0, translate: start2 },
            { offset: at(START_HOLD_S), translate: start2, easing },
            { offset: at(START_HOLD_S + seconds), translate: end },
            { offset: at(START_HOLD_S + longest + END_HOLD_S), translate: end, easing },
            { offset: at(START_HOLD_S + longest + END_HOLD_S + seconds), translate: start2 },
            { offset: 1, translate: start2 }
          ],
          { id: ANIMATION_ID, duration: cycle * 1e3, iterations: Infinity }
        );
        if (startTime !== null) member.animation.startTime = startTime;
      }
      if (options2.slidingClass || options2.settlingClass) {
        const away = moving.map((t) => {
          const land = (START_HOLD_S + longest + END_HOLD_S + t.seconds) * 1e3;
          return { box: t.member.box, from: START_HOLD_S * 1e3, until: land - RAMP_S * 1e3, land };
        });
        syncSliding(moving[0].member.animation, cycle * 1e3, away);
      }
    }
    function syncSliding(clock, cycleMs, away) {
      if (destroyed || clock.playState === "idle") return;
      const now2 = (Number(clock.currentTime) || 0) % cycleMs;
      let next = cycleMs - now2;
      for (const { box, from, until, land } of away) {
        if (options2.settlingClass) box.classList.toggle(options2.settlingClass, now2 >= until && now2 < land);
        if (options2.slidingClass) box.classList.toggle(options2.slidingClass, now2 >= from && now2 < until);
        for (const edge2 of [from, until, land]) if (edge2 > now2) next = Math.min(next, edge2 - now2);
      }
      slidingTimer = view.setTimeout(() => syncSliding(clock, cycleMs, away), next + 4);
    }
    function stopSliding() {
      view.clearTimeout(slidingTimer);
      slidingTimer = 0;
      for (const { box } of members) {
        if (options2.slidingClass) box.classList.remove(options2.slidingClass);
        if (options2.settlingClass) box.classList.remove(options2.settlingClass);
      }
    }
    const onReducedMotionChange = () => schedule(true);
    reducedMotion2?.addEventListener("change", onReducedMotionChange);
    return {
      refresh: () => build(true),
      pause() {
        if (destroyed || paused) return;
        paused = true;
        for (const member of members) {
          member.animation?.cancel();
          member.animation = null;
        }
        stopSliding();
      },
      resume() {
        if (destroyed) return;
        paused = false;
        build(true);
      },
      destroy() {
        if (destroyed) return;
        destroyed = true;
        if (frame2) view.cancelAnimationFrame(frame2);
        view.clearTimeout(settleTimer);
        resizeObserver2.disconnect();
        mutationObserver2.disconnect();
        reducedMotion2?.removeEventListener("change", onReducedMotionChange);
        for (const member of members) member.animation?.cancel();
        view.clearTimeout(slidingTimer);
      }
    };
  }

  // upstream/spicy-lyrics/src/utils/ViewSwitchClearance.ts
  var TARGET_ATTRIBUTE = "data-switch-clearance";
  var AWAKE_CLASS = "ViewSwitchAwake";
  var watched = null;
  var host = null;
  var edge = "";
  var mutationObserver = null;
  var resizeObserver = null;
  var pointerInside = false;
  function isAwake(viewSwitch2) {
    if (viewSwitch2.dataset.controls !== "Hidden" || pointerInside) return true;
    if (viewSwitch2.classList.contains("HasScroll") && viewSwitch2.dataset.view !== "queue") return true;
    return !!viewSwitch2.querySelector(":focus-visible");
  }
  function write(target) {
    if (target.style.getPropertyValue("--SL-ViewSwitchEnd") === edge) return;
    if (edge) target.style.setProperty("--SL-ViewSwitchEnd", edge);
    else target.style.removeProperty("--SL-ViewSwitchEnd");
  }
  function RefreshSwitchClearance() {
    if (!watched || !host) return;
    host.classList.toggle(AWAKE_CLASS, isAwake(watched));
    const next = `${watched.offsetLeft + watched.offsetWidth}px`;
    if (next === edge) return;
    edge = next;
    for (const target of host.querySelectorAll(`[${TARGET_ATTRIBUTE}]`)) write(target);
  }
  function ClaimSwitchClearance(target) {
    target.setAttribute(TARGET_ATTRIBUTE, "");
    write(target);
  }
  function WatchViewSwitch(viewSwitch2) {
    if (viewSwitch2 === watched) return;
    mutationObserver?.disconnect();
    resizeObserver?.disconnect();
    mutationObserver = resizeObserver = null;
    host?.classList.remove(AWAKE_CLASS);
    watched = viewSwitch2;
    host = viewSwitch2?.parentElement ?? null;
    edge = "";
    pointerInside = !!viewSwitch2?.matches(":hover");
    if (!viewSwitch2 || !host) return;
    const view = viewSwitch2.ownerDocument.defaultView ?? window;
    mutationObserver = new view.MutationObserver(RefreshSwitchClearance);
    mutationObserver.observe(viewSwitch2, { attributes: true, attributeFilter: ["data-controls", "data-view", "class"] });
    resizeObserver = new view.ResizeObserver(RefreshSwitchClearance);
    resizeObserver.observe(viewSwitch2);
    resizeObserver.observe(host);
    viewSwitch2.addEventListener("pointerenter", () => {
      pointerInside = true;
      RefreshSwitchClearance();
    });
    viewSwitch2.addEventListener("pointerleave", () => {
      pointerInside = false;
      RefreshSwitchClearance();
    });
    viewSwitch2.addEventListener("focusin", RefreshSwitchClearance);
    viewSwitch2.addEventListener("focusout", () => queueMicrotask(RefreshSwitchClearance));
    RefreshSwitchClearance();
  }

  // upstream/spicy-lyrics/src/components/Utils/QueueView.ts
  var queueLogger = new Logger_default("Queue View");
  var NEXT_UP_LIMIT = 30;
  var QUEUED_LIMIT = 50;
  var LEAVE_MS = 200;
  var LYRICS_RETURN_MS = 420;
  var SKELETON_DELAY_MS = 160;
  var CLEAR_CONFIRM_MS = 3e3;
  var REFRESH_SETTLE_MS = 150;
  var EDIT_ANSWER_MS = 1e3;
  var EDIT_TIMEOUT_MS = 6e3;
  var ENTER_DELAY_MS = 60;
  var ENTER_STAGGER_MS = 30;
  var ENTER_STAGGER_ROWS = 8;
  var EASE_OUT = "cubic-bezier(0.23, 1, 0.32, 1)";
  var EASE_IN_OUT = "cubic-bezier(0.77, 0, 0.175, 1)";
  var open = false;
  var panel = null;
  var list = null;
  var status = null;
  var unsubscribe = null;
  var leaveTimer = null;
  var closingTimer = null;
  var skeletonTimer = null;
  var refreshTimer = null;
  var loadGeneration = 0;
  var hasRendered = false;
  var lastState = null;
  var lastEditAt = -Infinity;
  var clearArmed = null;
  var viewSwitch = null;
  var noLyricsUri = null;
  var autoOpened = false;
  var dismissedUri = null;
  var switchTooltips = [];
  var nodes = /* @__PURE__ */ new Map();
  var rowTracks = /* @__PURE__ */ new WeakMap();
  var scrollers = /* @__PURE__ */ new Map();
  function DropScroller(row) {
    scrollers.get(row)?.destroy();
    scrollers.delete(row);
  }
  var liked = /* @__PURE__ */ new Map();
  var likeChecks = /* @__PURE__ */ new Set();
  var announcer = null;
  var editChain = Promise.resolve();
  var editsPending = 0;
  var refreshHeld = false;
  var awaitingQueue = /* @__PURE__ */ new WeakSet();
  var awaitingUids = /* @__PURE__ */ new Set();
  var snapNextRender = false;
  var announceRow = null;
  var playerApi = () => Spicetify.Platform?.PlayerAPI;
  var libraryApi = () => Spicetify.Platform?.LibraryAPI;
  var CanReorder = () => typeof playerApi()?.reorderQueue === "function";
  var CanRemove = () => typeof playerApi()?.removeFromQueue === "function";
  var CanLike = () => typeof libraryApi()?.add === "function" && typeof libraryApi()?.remove === "function";
  var Likeable = (track) => !track.isLocal && track.uri.startsWith("spotify:track:");
  var IsAutoplay = (track) => track.provider === "autoplay";
  var Movable = (track) => !!track.uid && !IsAutoplay(track);
  var reducedMotion = () => !!panel?.ownerDocument.defaultView?.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var IsQueueOpen = () => open;
  var CanShowQueue = () => !!PageContainer && Fullscreen_default.IsOpen && !IsPIP;
  function OpenQueue() {
    if (open || !CanShowQueue() || !PageContainer) return;
    const page2 = PageContainer;
    const box = page2.querySelector(".ContentBox");
    if (!box) return;
    open = true;
    if (leaveTimer) {
      clearTimeout(leaveTimer);
      leaveTimer = null;
    }
    if (!panel || !panel.isConnected || panel.parentElement !== box) {
      BuildPanel(box);
    } else {
      ClearList();
      HideStatus();
      hasRendered = false;
      lastState = null;
    }
    panel.classList.remove("Leaving");
    void panel.offsetWidth;
    panel.classList.add("Open");
    panel.removeAttribute("inert");
    if (closingTimer) clearTimeout(closingTimer);
    closingTimer = null;
    page2.classList.remove("QueueClosing");
    page2.classList.add("QueueOpen");
    SyncToggle();
    SyncNoLyricsLayout();
    Subscribe();
    void Load();
  }
  function CloseQueue(immediate = false) {
    if (!open && !immediate) return;
    open = false;
    autoOpened = false;
    EndDrag("cancel", false);
    FinishSettle();
    Unsubscribe();
    DisarmClear();
    liked.clear();
    likeChecks.clear();
    loadGeneration++;
    if (skeletonTimer) {
      clearTimeout(skeletonTimer);
      skeletonTimer = null;
    }
    const page2 = PageContainer;
    page2?.classList.remove("QueueOpen");
    if (page2 && !immediate) {
      page2.classList.add("QueueClosing");
      if (closingTimer) clearTimeout(closingTimer);
      closingTimer = setTimeout(() => {
        closingTimer = null;
        page2.classList.remove("QueueClosing");
      }, LYRICS_RETURN_MS);
    }
    SyncToggle();
    SyncNoLyricsLayout();
    if (!panel) return;
    const leaving = panel;
    const active = leaving.ownerDocument.activeElement;
    if (active && leaving.contains(active)) {
      const option = CheckedOption();
      if (option) option.focus({ preventScroll: true });
      else active.blur();
    }
    leaving.setAttribute("inert", "");
    leaving.classList.remove("Open");
    if (immediate) {
      DestroyPanel();
      return;
    }
    leaving.classList.add("Leaving");
    if (leaveTimer) clearTimeout(leaveTimer);
    leaveTimer = setTimeout(() => {
      leaveTimer = null;
      if (open) return;
      leaving.classList.remove("Leaving");
      if (panel === leaving) ClearList();
    }, LEAVE_MS);
  }
  function SyncAutoQueue() {
    if (!noLyricsUri || !$showQueueWhenNoLyrics.get()) {
      if (autoOpened) CloseQueue();
      return;
    }
    if (open || dismissedUri === noLyricsUri) return;
    if (noLyricsUri !== SpotifyPlayer.GetUri()) return;
    OpenQueue();
    autoOpened = open;
  }
  $showQueueWhenNoLyrics.listen(() => queueMicrotask(SyncAutoQueue));
  function DestroyPanel() {
    if (leaveTimer) clearTimeout(leaveTimer);
    leaveTimer = null;
    EndDrag("cancel", false);
    FinishSettle();
    scrollers.forEach((scroller2) => scroller2.destroy());
    scrollers.clear();
    panel?.remove();
    panel = null;
    list = null;
    status = null;
    announcer = null;
    nodes.clear();
    hasRendered = false;
    lastState = null;
  }
  function SyncToggle() {
    if (!viewSwitch) return;
    const view = open ? "queue" : "lyrics";
    viewSwitch.dataset.view = view;
    viewSwitch.querySelectorAll(".ViewSwitchOption").forEach((option) => {
      const checked = option.dataset.view === view;
      option.setAttribute("aria-checked", String(checked));
      option.tabIndex = checked ? 0 : -1;
    });
  }
  var CheckedOption = () => viewSwitch?.querySelector(".ViewSwitchOption[aria-checked='true']") ?? null;
  function KeepKeys(event) {
    if (event.key !== " " && event.key !== "Enter") return;
    if (event.target?.closest("button")) event.stopPropagation();
  }
  function ReleasePointerFocus(event) {
    if (event.detail === 0) return;
    const root2 = event.currentTarget;
    const active = root2.ownerDocument.activeElement;
    if (active && root2.contains(active)) active.blur();
  }
  function BuildPanel(box) {
    DestroyPanel();
    const doc = box.ownerDocument;
    const root2 = doc.createElement("div");
    root2.className = "QueuePanel";
    root2.setAttribute("role", "region");
    root2.setAttribute("aria-label", "Up Next");
    root2.setAttribute("inert", "");
    root2.addEventListener("keydown", KeepKeys);
    root2.addEventListener("click", ReleasePointerFocus);
    const inner = doc.createElement("div");
    inner.className = "QueueInner";
    const header = doc.createElement("div");
    header.className = "QueueHeader";
    const title = doc.createElement("h2");
    title.className = "QueueTitle";
    title.textContent = "Up Next";
    header.append(title);
    const scroll = doc.createElement("div");
    scroll.className = "QueueScroll";
    const listEl = doc.createElement("div");
    listEl.className = "QueueList";
    const statusEl = doc.createElement("div");
    statusEl.className = "QueueStatus";
    statusEl.setAttribute("aria-live", "polite");
    scroll.append(listEl, statusEl);
    const announce = doc.createElement("div");
    announce.className = "QueueAnnounce";
    announce.setAttribute("aria-live", "polite");
    inner.append(header, scroll, announce);
    root2.appendChild(inner);
    box.appendChild(root2);
    root2.addEventListener(
      "click",
      (event) => {
        if (!swallowClick) return;
        swallowClick = false;
        event.preventDefault();
        event.stopPropagation();
      },
      true
    );
    panel = root2;
    list = listEl;
    status = statusEl;
    announcer = announce;
  }
  function Subscribe() {
    if (unsubscribe) return;
    const offs = [];
    try {
      const off = playerApi()?.getEvents?.()?.addListener?.("queue_update", ScheduleRefresh);
      if (typeof off === "function") offs.push(off);
    } catch (err) {
      queueLogger.warn("Couldn't listen for queue updates", err);
    }
    try {
      const events = libraryApi()?.getEvents?.();
      if (typeof events?.addListener === "function") {
        const off = events.addListener("update_item", OnLibraryUpdate);
        offs.push(
          typeof off === "function" ? off : () => events.removeListener?.("update_item", OnLibraryUpdate)
        );
      }
    } catch (err) {
      queueLogger.warn("Couldn't listen for library updates", err);
    }
    Spicetify.Player.addEventListener("songchange", ScheduleRefresh);
    offs.push(() => Spicetify.Player.removeEventListener("songchange", ScheduleRefresh));
    unsubscribe = () => offs.forEach((off) => off());
  }
  function Unsubscribe() {
    unsubscribe?.();
    unsubscribe = null;
    if (refreshTimer !== null) clearTimeout(refreshTimer);
    refreshTimer = null;
  }
  function ScheduleRefresh() {
    if (!open) return;
    if (drag?.started || editsPending > 0) {
      refreshHeld = true;
      return;
    }
    if (refreshTimer !== null) clearTimeout(refreshTimer);
    refreshTimer = setTimeout(() => {
      refreshTimer = null;
      void Load();
    }, REFRESH_SETTLE_MS);
  }
  async function Load() {
    const generation2 = ++loadGeneration;
    if (!hasRendered && !skeletonTimer) {
      skeletonTimer = setTimeout(() => {
        skeletonTimer = null;
        if (generation2 === loadGeneration && !hasRendered) ShowStatus("loading");
      }, SKELETON_DELAY_MS);
    }
    try {
      const raw = await playerApi()?.getQueue?.();
      if (generation2 !== loadGeneration || !open) return;
      if (drag?.started || editsPending > 0) {
        refreshHeld = true;
        return;
      }
      if (!raw) throw new Error("No queue state");
      Render({
        queued: Array.isArray(raw.queued) ? raw.queued : [],
        nextUp: Array.isArray(raw.nextUp) ? raw.nextUp : []
      });
      awaitingQueue = /* @__PURE__ */ new WeakSet();
      awaitingUids = /* @__PURE__ */ new Set();
      const moved = announceRow;
      announceRow = null;
      if (moved?.isConnected) AnnounceMove(moved);
    } catch (err) {
      if (generation2 !== loadGeneration || !open) return;
      queueLogger.warn("Couldn't read the queue", err);
      if (!hasRendered) ShowStatus("error");
    } finally {
      if (generation2 === loadGeneration && skeletonTimer) {
        clearTimeout(skeletonTimer);
        skeletonTimer = null;
      }
    }
  }
  function ContextName() {
    const metadata2 = Spicetify.Player.data?.context?.metadata;
    const name = metadata2?.context_description;
    return typeof name === "string" && name.trim() ? name.trim() : null;
  }
  function Entries(state3) {
    const entries = [];
    const rowKeys = /* @__PURE__ */ new Set();
    const RowKey = (track) => {
      let key = `r:${track.uid || track.uri}`;
      while (rowKeys.has(key)) key += "+";
      rowKeys.add(key);
      return key;
    };
    const queued = state3.queued.filter((t) => t?.uri).slice(0, QUEUED_LIMIT);
    if (queued.length) {
      entries.push({ key: "label:queue", kind: "label", text: "In Queue", clear: true });
      for (const track of queued) {
        entries.push({ key: RowKey(track), kind: "row", track, queued: true });
      }
    }
    const nextUp = state3.nextUp.filter((t) => t?.uri);
    const shown = nextUp.slice(0, NEXT_UP_LIMIT);
    let provider = null;
    const labels = /* @__PURE__ */ new Set();
    for (const track of shown) {
      const group = track.provider === "autoplay" ? "autoplay" : "context";
      if (group !== provider) {
        provider = group;
        const context = ContextName();
        let key = `label:${group}`;
        while (labels.has(key)) key += "+";
        labels.add(key);
        entries.push({
          key,
          kind: "label",
          text: group === "autoplay" ? "Autoplay" : context ? `Next from ${context}` : "Next Up"
        });
      }
      entries.push({ key: RowKey(track), kind: "row", track, queued: false });
    }
    const rest = nextUp.length - shown.length;
    if (rest > 0) {
      entries.push({
        key: "more",
        kind: "more",
        text: `${rest} more ${rest === 1 ? "song" : "songs"} after these`
      });
    }
    return entries;
  }
  function ImageUrl(track) {
    const images = track.album?.images?.length ? track.album.images : track.images ?? [];
    const pick = images.find((i) => i.label === "standard") ?? images.find((i) => i.label === "small") ?? images[0];
    const url = pick?.url;
    if (!url) return null;
    if (url.startsWith("spotify:image:")) return url.replace("spotify:image:", "https://i.scdn.co/image/");
    return /^https?:/.test(url) ? url : null;
  }
  function FormatTime(ms) {
    if (!ms || !Number.isFinite(ms)) return "";
    const total = Math.round(ms / 1e3);
    return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
  }
  function BuildLabel(doc, entry) {
    const el2 = doc.createElement("div");
    el2.className = "QueueLabel";
    if (entry.key.startsWith("label:autoplay")) el2.classList.add("AutoplayLabel");
    const text = doc.createElement("h3");
    text.className = "QueueLabelText";
    el2.appendChild(text);
    if (entry.clear) {
      const clear2 = doc.createElement("button");
      clear2.type = "button";
      clear2.className = "QueueClear";
      clear2.textContent = "Clear";
      clear2.addEventListener("click", () => OnClear(clear2));
      el2.appendChild(clear2);
    }
    UpdateLabel(el2, entry);
    return el2;
  }
  function UpdateLabel(el2, entry) {
    const text = el2.querySelector(".QueueLabelText") ?? el2;
    if (text.textContent !== entry.text) text.textContent = entry.text;
  }
  function BuildRow(doc, entry) {
    const { track } = entry;
    const name = track.name || "Unknown song";
    const artists = (track.artists ?? []).map((a) => a?.name).filter(Boolean).join(", ");
    const row = doc.createElement("div");
    row.className = "QueueRow";
    if (entry.queued) row.classList.add("Queued");
    rowTracks.set(row, track);
    const play = doc.createElement("button");
    play.type = "button";
    play.className = "QueuePlay";
    play.setAttribute("aria-label", artists ? `Play ${name} by ${artists}` : `Play ${name}`);
    play.addEventListener("click", () => {
      const current3 = rowTracks.get(row);
      if (current3 && !awaitingQueue.has(row)) PlayTrack(current3);
    });
    const art = doc.createElement("span");
    art.className = "QueueArt";
    const url = ImageUrl(track);
    if (url) {
      const img = doc.createElement("img");
      img.alt = "";
      img.decoding = "async";
      img.loading = "lazy";
      img.draggable = false;
      img.addEventListener("load", () => art.classList.add("Loaded"), { once: true });
      img.src = url;
      art.appendChild(img);
    }
    const glyph = doc.createElement("span");
    glyph.className = "QueueArtPlay";
    glyph.setAttribute("aria-hidden", "true");
    glyph.innerHTML = Icons.Play;
    art.appendChild(glyph);
    const text = doc.createElement("span");
    text.className = "QueueText";
    const title = doc.createElement("span");
    title.className = "QueueName";
    const titleText = doc.createElement("span");
    titleText.className = "QueueNameText";
    const titleTrack = doc.createElement("span");
    titleTrack.className = "QueueTrack";
    titleTrack.textContent = name;
    titleText.appendChild(titleTrack);
    title.appendChild(titleText);
    if (track.isExplicit) {
      const badge = doc.createElement("span");
      badge.className = "QueueExplicit";
      badge.textContent = "E";
      badge.title = "Explicit";
      title.appendChild(badge);
    }
    const sub = doc.createElement("span");
    sub.className = "QueueArtists";
    const subTrack = doc.createElement("span");
    subTrack.className = "QueueTrack";
    subTrack.textContent = artists;
    sub.appendChild(subTrack);
    text.append(title, sub);
    scrollers.set(
      row,
      CreateTextScroller([titleText, sub], { holdOnReducedMotion: true, overflowClass: "Overflowing" })
    );
    const time = doc.createElement("span");
    time.className = "QueueTime";
    time.textContent = FormatTime(track.duration?.milliseconds);
    play.append(art, text, time);
    row.appendChild(play);
    play.addEventListener("pointerdown", (event) => PressRow(row, play, event));
    play.addEventListener("keydown", (event) => {
      if (!event.altKey || event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
      event.preventDefault();
      event.stopPropagation();
      if (event.repeat) return;
      MoveByKey(row, event.key === "ArrowUp" ? -1 : 1);
    });
    const actions = doc.createElement("span");
    actions.className = "QueueActions";
    if (CanLike() && Likeable(track)) {
      const like = doc.createElement("button");
      like.type = "button";
      like.className = "QueueLike";
      like.innerHTML = HEART;
      like.addEventListener("click", (event) => ToggleLike(row, event.detail > 0));
      actions.appendChild(like);
    }
    if (CanRemove()) {
      const remove = doc.createElement("button");
      remove.type = "button";
      remove.className = "QueueRemove";
      remove.setAttribute("aria-label", `Remove ${name} from the queue`);
      remove.innerHTML = Icons.Close;
      remove.addEventListener("click", (event) => {
        const current3 = rowTracks.get(row);
        if (current3) RemoveTrack(row, current3, event.detail === 0);
      });
      actions.appendChild(remove);
    }
    if (actions.childElementCount) row.appendChild(actions);
    SyncRow(row, entry);
    return row;
  }
  var HEART = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.25S3.75 15.4 3.75 9.4A4.4 4.4 0 0 1 12 7.25a4.4 4.4 0 0 1 8.25 2.15c0 6-8.25 10.85-8.25 10.85Z"/></svg>`;
  function SyncRow(row, entry) {
    const { track } = entry;
    const autoplay = IsAutoplay(track);
    row.classList.toggle("Queued", entry.queued);
    row.classList.toggle("Autoplay", autoplay);
    row.classList.toggle("Movable", CanReorder() && Movable(track));
    const like = row.querySelector(".QueueLike");
    const remove = row.querySelector(".QueueRemove");
    if (remove) remove.hidden = autoplay || !track.uid;
    row.classList.toggle("HasActions", !!like || !!remove && !remove.hidden);
    if (like) PaintLike(like, track);
  }
  function BuildMore(doc, entry) {
    const el2 = doc.createElement("div");
    el2.className = "QueueMore";
    UpdateLabel(el2, entry);
    return el2;
  }
  function Render(state3) {
    if (!list || !status || !panel) return;
    lastState = state3;
    const doc = list.ownerDocument;
    const entries = Entries(state3);
    const snap = snapNextRender;
    snapNextRender = false;
    const animate = hasRendered && !reducedMotion() && !snap;
    const firstRender = !hasRendered;
    if (!entries.length) {
      ClearList();
      ShowStatus("empty");
      hasRendered = true;
      return;
    }
    HideStatus();
    const before = /* @__PURE__ */ new Map();
    if (animate) nodes.forEach((el2) => before.set(el2, el2.getBoundingClientRect()));
    nodes.forEach((el2) => el2.getAnimations().forEach((a) => a.cancel()));
    AdoptRows(entries);
    const wanted = new Set(entries.map((e) => e.key));
    const leaving = [];
    nodes.forEach((el2, key) => {
      if (wanted.has(key)) return;
      nodes.delete(key);
      const rect = before.get(el2);
      if (animate && rect) {
        const opacity = Number.parseFloat(getComputedStyle(el2).opacity);
        leaving.push({ el: el2, rect, opacity: Number.isFinite(opacity) ? opacity : 1 });
      } else {
        el2.remove();
        DropScroller(el2);
      }
    });
    const created = /* @__PURE__ */ new Set();
    const ordered = [];
    for (const entry of entries) {
      let el2 = nodes.get(entry.key);
      if (!el2) {
        el2 = entry.kind === "row" ? BuildRow(doc, entry) : entry.kind === "label" ? BuildLabel(doc, entry) : BuildMore(doc, entry);
        nodes.set(entry.key, el2);
        created.add(el2);
      } else if (entry.kind === "row") {
        rowTracks.set(el2, entry.track);
        SyncRow(el2, entry);
      } else {
        UpdateLabel(el2, entry);
      }
      ordered.push(el2);
    }
    const focused = doc.activeElement;
    const hadFocus = !!focused && list.contains(focused);
    list.querySelectorAll(":scope > .QueueGhost").forEach((el2) => list.appendChild(el2));
    const placed = new Set(ordered);
    let cursor = list.firstElementChild;
    for (const el2 of ordered) {
      while (cursor && !placed.has(cursor)) cursor = cursor.nextElementSibling;
      if (cursor === el2) {
        cursor = el2.nextElementSibling;
        continue;
      }
      list.insertBefore(el2, cursor);
    }
    if (hadFocus && focused.isConnected && doc.activeElement !== focused) {
      focused.focus({ preventScroll: true });
    }
    CheckLikes(entries);
    const listRect = list.getBoundingClientRect();
    for (const { el: el2, rect, opacity } of leaving) {
      el2.classList.add("QueueGhost");
      el2.classList.remove("Removing");
      el2.style.top = `${rect.top - listRect.top}px`;
      el2.style.height = `${rect.height}px`;
      list.appendChild(el2);
      const fade = el2.animate(
        [
          { opacity, transform: "translateY(0)" },
          { opacity: 0, transform: "translateY(-8px)" }
        ],
        { duration: 180, easing: EASE_OUT, fill: "forwards" }
      );
      const gone = () => {
        el2.remove();
        DropScroller(el2);
      };
      fade.onfinish = gone;
      fade.oncancel = gone;
    }
    if (firstRender) {
      EnterRows(ordered);
    } else if (animate) {
      const easing = performance.now() - lastEditAt < EDIT_ANSWER_MS ? EASE_OUT : EASE_IN_OUT;
      nodes.forEach((el2) => {
        if (created.has(el2)) return;
        const from = before.get(el2);
        if (!from) return;
        const dy = from.top - el2.getBoundingClientRect().top;
        if (Math.abs(dy) < 0.5) return;
        el2.animate([{ transform: `translateY(${dy}px)` }, { transform: "translateY(0)" }], {
          duration: 280,
          easing
        });
      });
      created.forEach((el2) => {
        el2.animate(
          [
            { opacity: 0, transform: "translateY(8px)" },
            { opacity: 1, transform: "translateY(0)" }
          ],
          { duration: 260, delay: 80, easing: EASE_OUT, fill: "backwards" }
        );
      });
    }
    hasRendered = true;
  }
  function AdoptRows(entries) {
    const wanted = new Set(entries.map((e) => e.key));
    const spare = /* @__PURE__ */ new Map();
    nodes.forEach((el2, key) => {
      if (wanted.has(key) || !el2.classList.contains("QueueRow")) return;
      const track = rowTracks.get(el2);
      if (!track) return;
      const slot = `${el2.classList.contains("Queued") ? "q" : "n"}:${track.uri}`;
      const list2 = spare.get(slot) ?? [];
      list2.push({ key, el: el2 });
      spare.set(slot, list2);
    });
    if (!spare.size) return;
    for (const entry of entries) {
      if (entry.kind !== "row" || nodes.has(entry.key)) continue;
      const match = spare.get(`${entry.queued ? "q" : "n"}:${entry.track.uri}`)?.shift();
      if (!match) continue;
      nodes.delete(match.key);
      nodes.set(entry.key, match.el);
    }
  }
  function EnterRows(els) {
    const reduce = reducedMotion();
    els.forEach((el2, i) => {
      const delay = ENTER_DELAY_MS + Math.min(i, ENTER_STAGGER_ROWS) * ENTER_STAGGER_MS;
      el2.animate(
        reduce ? [{ opacity: 0 }, { opacity: 1 }] : [
          { opacity: 0, transform: "translateY(10px)" },
          { opacity: 1, transform: "translateY(0)" }
        ],
        { duration: 280, delay, easing: EASE_OUT, fill: "backwards" }
      );
    });
  }
  function ClearList() {
    nodes.forEach((el2) => el2.remove());
    nodes.clear();
    list?.querySelectorAll(".QueueGhost").forEach((el2) => el2.remove());
    scrollers.forEach((scroller2) => scroller2.destroy());
    scrollers.clear();
  }
  function HideStatus() {
    if (!status) return;
    status.className = "QueueStatus";
    status.replaceChildren();
  }
  function ShowStatus(kind) {
    if (!status) return;
    const doc = status.ownerDocument;
    status.className = `QueueStatus ${kind === "loading" ? "Loading" : "Message"}`;
    if (kind === "loading") {
      ClearList();
      const rows = Array.from({ length: 5 }, () => {
        const row = doc.createElement("div");
        row.className = "QueueSkeletonRow";
        row.innerHTML = `<span class="QueueSkeletonArt"></span><span class="QueueSkeletonText"><span></span><span></span></span>`;
        return row;
      });
      status.replaceChildren(...rows);
      status.setAttribute("aria-busy", "true");
      return;
    }
    status.removeAttribute("aria-busy");
    const title = doc.createElement("p");
    title.className = "QueueStatusTitle";
    const body = doc.createElement("p");
    body.className = "QueueStatusBody";
    if (kind === "empty") {
      title.textContent = "Nothing up next";
      body.textContent = "Songs you add to the queue show up here.";
      status.replaceChildren(title, body);
      return;
    }
    ClearList();
    title.textContent = "Couldn't load the queue";
    body.textContent = "Spotify didn't answer. Try again in a moment.";
    const retry = doc.createElement("button");
    retry.type = "button";
    retry.className = "QueueRetry";
    retry.textContent = "Try Again";
    retry.addEventListener("click", () => {
      HideStatus();
      void Load();
    });
    status.replaceChildren(title, body, retry);
  }
  function PlayTrack(track) {
    const api = playerApi();
    if (!api?.skipTo) return;
    Promise.resolve(api.skipTo({ uri: track.uri, uid: track.uid })).catch(
      (err) => queueLogger.warn("Couldn't play the queued song", err)
    );
  }
  function RemoveTrack(row, track, passFocus) {
    const api = playerApi();
    if (!api?.removeFromQueue || awaitingQueue.has(row)) return;
    row.classList.add("Removing");
    if (passFocus && row.contains(row.ownerDocument.activeElement)) {
      const rows = [...list?.querySelectorAll(":scope > .QueueRow:not(.QueueGhost)") ?? []];
      const at = rows.indexOf(row);
      const target = rows[at + 1]?.querySelector(".QueuePlay") ?? rows[at - 1]?.querySelector(".QueuePlay") ?? CheckedOption();
      target?.focus({ preventScroll: true });
    }
    lastEditAt = performance.now();
    if (lastState) {
      const keep = (t) => t.uid !== track.uid;
      Render({ queued: lastState.queued.filter(keep), nextUp: lastState.nextUp.filter(keep) });
    }
    QueueEdit(
      "remove the song from the queue",
      () => api.removeFromQueue([{ uri: track.uri, uid: track.uid }])
    );
  }
  function QueueEdit(what, run2) {
    editsPending++;
    const limited = () => new Promise((resolve2, reject) => {
      const timer = setTimeout(() => reject(new Error("No answer from Spotify")), EDIT_TIMEOUT_MS);
      Promise.resolve().then(run2).then(resolve2, reject).finally(() => clearTimeout(timer));
    });
    editChain = editChain.then(limited).catch((err) => queueLogger.warn(`Couldn't ${what}`, err)).finally(() => {
      editsPending--;
      if (editsPending > 0) return;
      refreshHeld = true;
      ReleaseRefresh();
    });
  }
  function ReleaseRefresh() {
    if (!refreshHeld || drag?.started || editsPending > 0) return;
    refreshHeld = false;
    ScheduleRefresh();
  }
  function KnownLike(track) {
    const known = liked.get(track.uri);
    if (known !== void 0) return known;
    try {
      const cached = libraryApi()?.containsSync?.(track.uri);
      if (typeof cached === "boolean") return cached;
    } catch {
    }
    const field = track.metadata?.["collection.in_collection"];
    return field === "true" ? true : field === "false" ? false : void 0;
  }
  function PaintLike(button, track) {
    const on2 = KnownLike(track) === true;
    const name = track.name || "this song";
    button.setAttribute("aria-pressed", String(on2));
    button.setAttribute("aria-label", on2 ? `Remove ${name} from Liked Songs` : `Save ${name} to Liked Songs`);
  }
  function SetLiked(uri, on2) {
    liked.set(uri, on2);
    nodes.forEach((el2) => {
      const track = rowTracks.get(el2);
      const like = track?.uri === uri ? el2.querySelector(".QueueLike") : null;
      if (like) PaintLike(like, track);
    });
  }
  function OnLibraryUpdate(event) {
    const data = event?.data ?? event;
    if (typeof data?.uri === "string" && typeof data?.isInLibrary === "boolean") {
      SetLiked(data.uri, data.isInLibrary);
    }
  }
  function CheckLikes(entries) {
    const api = libraryApi();
    if (typeof api?.contains !== "function" || !CanLike()) return;
    const uris = [
      ...new Set(
        entries.flatMap(
          (e) => e.kind === "row" && Likeable(e.track) && !liked.has(e.track.uri) && !likeChecks.has(e.track.uri) ? [e.track.uri] : []
        )
      )
    ];
    if (!uris.length) return;
    uris.forEach((uri) => likeChecks.add(uri));
    Promise.resolve(api.contains(...uris)).then((answer) => {
      if (!open || !Array.isArray(answer)) return;
      uris.forEach((uri, i) => {
        if (typeof answer[i] === "boolean") SetLiked(uri, answer[i]);
      });
    }).catch((err) => queueLogger.warn("Couldn't read which songs are liked", err)).finally(() => uris.forEach((uri) => likeChecks.delete(uri)));
  }
  function ToggleLike(row, animate) {
    const track = rowTracks.get(row);
    const api = libraryApi();
    if (!track || !api) return;
    const on2 = KnownLike(track) !== true;
    SetLiked(track.uri, on2);
    const glyph = row.querySelector(".QueueLike svg");
    if (on2 && animate && glyph && !reducedMotion()) {
      glyph.animate([{ scale: "0.8" }, { scale: "1" }], { duration: 220, easing: EASE_OUT });
    }
    const uris = [track.uri];
    Promise.resolve(on2 ? api.add({ uris }) : api.remove({ uris })).catch((err) => {
      queueLogger.warn(on2 ? "Couldn't like the song" : "Couldn't unlike the song", err);
      SetLiked(track.uri, !on2);
    });
  }
  function StateFromMove(state3, track, target) {
    const same = (t) => t.uid === track.uid;
    const queued = state3.queued.filter((t) => !same(t));
    const nextUp = state3.nextUp.filter((t) => !same(t));
    const anchor2 = "before" in target ? target.before : target.after;
    const shift = "before" in target ? 0 : 1;
    const inQueue = queued.findIndex((t) => t.uid === anchor2.uid);
    if (inQueue >= 0) {
      queued.splice(inQueue + shift, 0, { ...track, provider: "queue" });
      return { queued, nextUp };
    }
    const inNext = nextUp.findIndex((t) => t.uid === anchor2.uid);
    if (inNext < 0) return state3;
    nextUp.splice(inNext + shift, 0, { ...track, provider: track.provider === "queue" ? "context" : track.provider });
    return { queued, nextUp };
  }
  function CommitMove(row, target, snap = false) {
    const track = rowTracks.get(row);
    const api = playerApi();
    if (!track || !lastState || typeof api?.reorderQueue !== "function" || awaitingQueue.has(row)) return false;
    const anchor2 = "before" in target ? target.before : target.after;
    if (anchor2.uid === track.uid || awaitingUids.has(anchor2.uid)) return false;
    lastEditAt = performance.now();
    snapNextRender = snap;
    Render(StateFromMove(lastState, track, target));
    awaitingQueue.add(row);
    awaitingUids.add(track.uid);
    const ref = (t) => ({ uri: t.uri, uid: t.uid });
    const position = "before" in target ? { before: ref(target.before) } : { after: ref(target.after) };
    QueueEdit("move the song", () => api.reorderQueue([ref(track)], position));
    return true;
  }
  var ListItems = () => [...list?.children ?? []].filter(
    (el2) => el2 instanceof HTMLElement && !el2.classList.contains("QueueGhost") && (el2.classList.contains("QueueRow") || el2.classList.contains("QueueLabel"))
  );
  var IsRow = (el2) => !!el2 && el2.classList.contains("QueueRow") && !el2.classList.contains("Autoplay");
  function MoveByKey(row, step) {
    const track = rowTracks.get(row);
    if (!track || !CanReorder() || !Movable(track)) return;
    const items = ListItems();
    const at = items.indexOf(row);
    let target = null;
    const trackOf = (el2) => rowTracks.get(el2);
    if (step < 0) {
      const prev = items[at - 1];
      if (IsRow(prev)) target = { before: trackOf(prev) };
      else if (prev && IsRow(items[at - 2])) target = { after: trackOf(items[at - 2]) };
    } else {
      const next = items[at + 1];
      if (IsRow(next)) target = { after: trackOf(next) };
      else if (next?.classList.contains("QueueLabel") && !next.classList.contains("AutoplayLabel") && IsRow(items[at + 2])) {
        target = { after: trackOf(items[at + 2]) };
      }
    }
    if (!target || awaitingQueue.has(row)) return;
    if (CommitMove(row, target, true)) announceRow = row;
  }
  function AnnounceMove(row) {
    if (!announcer) return;
    const items = ListItems();
    let section = "";
    let position = 0;
    let count = 0;
    let found = false;
    for (const el2 of items) {
      if (el2.classList.contains("QueueLabel")) {
        if (found) break;
        section = el2.querySelector(".QueueLabelText")?.textContent ?? "";
        position = count = 0;
        continue;
      }
      count++;
      if (el2 === row) {
        position = count;
        found = true;
      }
    }
    const name = rowTracks.get(row)?.name || "Song";
    announcer.textContent = `${name} moved to ${position} of ${count}${section ? `, ${section}` : ""}`;
  }
  var DRAG_THRESHOLD = 5;
  var DRAG_EDGE = 56;
  var DRAG_SCROLL_MAX = 900;
  var DRAG_SLIDE_MS = 200;
  var drag = null;
  var swallowClick = false;
  function PressRow(row, handle, event) {
    FinishSettle();
    const track = rowTracks.get(row);
    if (drag || event.button !== 0 || event.pointerType === "touch" || !open || !track || !Movable(track) || !CanReorder() || awaitingQueue.has(row) || !row.ownerDocument.defaultView) {
      return;
    }
    const view = row.ownerDocument.defaultView;
    drag = {
      row,
      handle,
      pointerId: event.pointerId,
      startY: event.clientY,
      y: event.clientY,
      grab: event.clientY - row.getBoundingClientRect().top,
      started: false,
      homePrev: null,
      homeNext: null,
      frame: 0,
      float: null,
      at: 0,
      drawn: "",
      view
    };
    view.addEventListener("pointermove", OnDragMove, true);
    view.addEventListener("pointerup", OnDragUp, true);
    view.addEventListener("pointercancel", OnDragCancel, true);
    view.addEventListener("keydown", OnDragKey, true);
    view.addEventListener("blur", OnDragBlur);
  }
  function OnDragMove(event) {
    if (!drag || event.pointerId !== drag.pointerId) return;
    drag.y = event.clientY;
    if (drag.started || Math.abs(drag.y - drag.startY) < DRAG_THRESHOLD) return;
    StartDrag();
  }
  function StartDrag() {
    if (!drag || !list || !panel) return;
    drag.started = true;
    try {
      drag.handle.setPointerCapture(drag.pointerId);
      drag.handle.addEventListener("lostpointercapture", OnDragLost);
    } catch {
    }
    if (refreshTimer !== null) clearTimeout(refreshTimer);
    refreshTimer = null;
    refreshHeld = true;
    loadGeneration++;
    nodes.forEach((el2) => el2.getAnimations().forEach((a) => a.cancel()));
    drag.homePrev = PrevItem(drag.row);
    drag.homeNext = NextItem(drag.row);
    drag.float = BuildFloat(drag.row);
    drag.row.classList.add("DragGap");
    panel.classList.add("Dragging");
    drag.at = performance.now();
    const tick = (now2) => {
      if (!drag?.started) return;
      DragFrame(now2);
      drag.frame = drag.view.requestAnimationFrame(tick);
    };
    drag.frame = drag.view.requestAnimationFrame(tick);
  }
  function DragFrame(now2) {
    if (!drag || !list) return;
    const dt = Math.min(0.05, Math.max(0, (now2 - drag.at) / 1e3));
    drag.at = now2;
    const scroller2 = list.parentElement;
    if (scroller2) {
      const box = scroller2.getBoundingClientRect();
      const top = drag.y - box.top;
      const bottom = box.bottom - drag.y;
      const speed = (into) => DRAG_SCROLL_MAX * Math.min(1, (DRAG_EDGE - into) / DRAG_EDGE) * dt;
      if (top < DRAG_EDGE) scroller2.scrollTop -= speed(top);
      else if (bottom < DRAG_EDGE) scroller2.scrollTop += speed(bottom);
    }
    const drawn = `${drag.y}:${scroller2?.scrollTop ?? 0}`;
    if (drawn === drag.drawn) return;
    drag.drawn = drawn;
    const listTop = list.getBoundingClientRect().top;
    const rowTop = drag.y - drag.grab - listTop;
    PlaceDragged(rowTop + drag.row.offsetHeight / 2);
    const float = drag.float;
    const inner = float?.parentElement;
    if (float && inner) {
      let top = drag.y - drag.grab;
      const first = ListItems()[0];
      const bounds = scroller2?.getBoundingClientRect();
      if (bounds) {
        const floor = Math.min(bounds.bottom, drag.view.innerHeight) - float.offsetHeight;
        const last = ListItems().at(-1);
        const min = Math.max(bounds.top, first ? first.getBoundingClientRect().bottom : bounds.top);
        const max = Math.min(floor, last ? last.getBoundingClientRect().bottom - float.offsetHeight : floor);
        if (top < min) top = min - RubberBand(min - top, bounds.height);
        else if (top > max) top = max + RubberBand(top - max, bounds.height);
        top = Math.min(Math.max(top, bounds.top), floor);
      }
      float.style.translate = `0 ${top - inner.getBoundingClientRect().top}px`;
    }
  }
  function PlaceDragged(middle) {
    if (!drag || !list) return;
    const row = drag.row;
    const items = ListItems().filter((el2) => el2 !== row);
    let before = null;
    for (const el2 of items) {
      if (el2.offsetTop + el2.offsetHeight / 2 > middle) {
        before = el2;
        break;
      }
    }
    if (before === items[0]) before = items[1] ?? null;
    const autoplay = items.find((el2) => el2.classList.contains("AutoplayLabel")) ?? null;
    if (autoplay && (!before || items.indexOf(before) > items.indexOf(autoplay))) before = autoplay;
    if (before === NextItem(row)) return;
    const anchor2 = before ?? list.querySelector(":scope > .QueueMore");
    const reduce = reducedMotion();
    const from = new Map(items.map((el2) => [el2, el2.getBoundingClientRect().top]));
    items.forEach((el2) => el2.getAnimations().forEach((a) => a.cancel()));
    list.insertBefore(row, anchor2);
    if (reduce) return;
    for (const el2 of items) {
      const dy = from.get(el2) - el2.getBoundingClientRect().top;
      if (Math.abs(dy) < 0.5) continue;
      el2.animate([{ transform: `translateY(${dy}px)` }, { transform: "translateY(0)" }], {
        duration: DRAG_SLIDE_MS,
        easing: EASE_OUT
      });
    }
  }
  function NextItem(el2) {
    let next = el2.nextElementSibling;
    while (next && next.classList.contains("QueueGhost")) next = next.nextElementSibling;
    return next && !next.classList.contains("QueueMore") ? next : null;
  }
  function PrevItem(el2) {
    let prev = el2.previousElementSibling;
    while (prev && prev.classList.contains("QueueGhost")) prev = prev.previousElementSibling;
    return prev;
  }
  function DropTarget(row) {
    const anchorOf = (el2) => {
      const track = el2?.classList.contains("QueueRow") ? rowTracks.get(el2) : void 0;
      return track && !awaitingUids.has(track.uid) ? track : void 0;
    };
    const above = anchorOf(PrevItem(row));
    if (above) return { after: above };
    const below = anchorOf(NextItem(row));
    return below ? { before: below } : null;
  }
  function OnDragUp(event) {
    if (!drag || event.pointerId !== drag.pointerId) return;
    EndDrag("drop");
  }
  function OnDragCancel(event) {
    if (!drag || event.pointerId !== drag.pointerId) return;
    EndDrag("cancel");
  }
  function OnDragLost() {
    if (!drag?.started) return;
    try {
      drag.handle.setPointerCapture(drag.pointerId);
    } catch {
      EndDrag("cancel");
    }
  }
  function OnDragBlur() {
    EndDrag("cancel");
  }
  function OnDragKey(event) {
    if (!drag?.started || event.key !== "Escape") return;
    event.preventDefault();
    event.stopPropagation();
    EndDrag("cancel");
  }
  function EndDrag(how, animate = true) {
    const current3 = drag;
    if (!current3) return;
    drag = null;
    const { row, view } = current3;
    view.removeEventListener("pointermove", OnDragMove, true);
    view.removeEventListener("pointerup", OnDragUp, true);
    view.removeEventListener("pointercancel", OnDragCancel, true);
    view.removeEventListener("keydown", OnDragKey, true);
    view.removeEventListener("blur", OnDragBlur);
    current3.handle.removeEventListener("lostpointercapture", OnDragLost);
    if (!current3.started) return;
    view.cancelAnimationFrame(current3.frame);
    try {
      current3.handle.releasePointerCapture(current3.pointerId);
    } catch {
    }
    swallowClick = true;
    view.addEventListener("pointerdown", () => swallowClick = false, { capture: true, once: true });
    panel?.classList.remove("Dragging");
    const moved = PrevItem(row) !== current3.homePrev || NextItem(row) !== current3.homeNext;
    const target = how === "drop" && moved && row.isConnected ? DropTarget(row) : null;
    if (moved && !(target && CommitMove(row, target)) && list && row.isConnected) {
      if (current3.homeNext?.parentElement === list) list.insertBefore(row, current3.homeNext);
      else if (current3.homePrev?.parentElement === list) current3.homePrev.after(row);
    }
    if (row.ownerDocument.activeElement === current3.handle) current3.handle.blur();
    Settle(row, current3.float, animate);
    ReleaseRefresh();
  }
  var RubberBand = (overshoot, size) => overshoot * size * 0.55 / (size + 0.55 * overshoot);
  function BuildFloat(row) {
    const inner = panel?.querySelector(".QueueInner");
    if (!inner) return null;
    const at = row.getBoundingClientRect();
    const box = inner.getBoundingClientRect();
    scrollers.get(row)?.refresh();
    const float = row.cloneNode(true);
    float.classList.remove("DragGap");
    float.classList.add("QueueFloat");
    float.setAttribute("inert", "");
    float.setAttribute("aria-hidden", "true");
    float.querySelectorAll("img").forEach((img) => img.loading = "eager");
    float.style.left = `${at.left - box.left}px`;
    float.style.width = `${at.width}px`;
    float.style.translate = `0 ${at.top - box.top}px`;
    inner.appendChild(float);
    void float.offsetWidth;
    float.classList.add("Lifted");
    return float;
  }
  var settling = null;
  function Settle(row, float, animate) {
    const reveal = () => {
      float?.remove();
      row.classList.remove("DragGap");
      if (float) scrollers.get(row)?.refresh();
    };
    const inner = float?.parentElement;
    if (!float || !inner || !animate || !row.isConnected || reducedMotion()) {
      reveal();
      return;
    }
    const from = Number.parseFloat(float.style.translate.split(" ")[1] ?? "") || 0;
    const to = row.getBoundingClientRect().top - inner.getBoundingClientRect().top;
    float.classList.remove("Lifted");
    float.classList.add("Settling");
    float.classList.toggle("SettleHover", row.matches(":hover"));
    float.style.translate = `0 ${to}px`;
    const animation = float.animate(
      [{ translate: `0 ${from}px` }, { translate: `0 ${to}px` }],
      { duration: 240, easing: EASE_OUT }
    );
    settling = { row, float, animation };
    const done = () => {
      if (settling?.float === float) settling = null;
      reveal();
    };
    animation.onfinish = done;
    animation.oncancel = done;
  }
  function FinishSettle() {
    settling?.animation.cancel();
    settling = null;
  }
  function OnClear(button) {
    if (!button.classList.contains("Armed")) {
      DisarmClear();
      button.classList.add("Armed");
      button.textContent = "Clear Queue?";
      clearArmed = setTimeout(DisarmClear, CLEAR_CONFIRM_MS);
      return;
    }
    DisarmClear();
    const api = playerApi();
    if (typeof api?.clearQueue !== "function") return;
    QueueEdit("clear the queue", () => api.clearQueue());
  }
  function DisarmClear() {
    if (clearArmed) clearTimeout(clearArmed);
    clearArmed = null;
    panel?.querySelectorAll(".QueueClear.Armed").forEach((b) => {
      b.classList.remove("Armed");
      b.textContent = "Clear";
    });
  }
  var SWITCH_GAP = 9.6;
  var SWITCH_WIDTH = 48 * 2 + SWITCH_GAP;
  function RemoveSwitch(announce = true) {
    if (!viewSwitch) return;
    for (const tip of switchTooltips) tip.destroy?.();
    switchTooltips = [];
    WatchViewSwitch(null);
    viewSwitch.remove();
    viewSwitch = null;
    if (announce) Global_default.Event.evoke("view-switch:changed", null);
  }
  var SIDE_SWAP_MS = 400;
  var sideSwapStarts = [];
  var sideSwapAnimations = [];
  function SideSwapTargets() {
    const inner = open ? panel?.querySelector(".QueueInner") : null;
    return [inner, viewSwitch].filter((el2) => !!el2?.isConnected);
  }
  Global_default.Event.listen("nowbar:side-swap:before", () => {
    sideSwapStarts = SideSwapTargets().map((el2) => ({ el: el2, x: el2.getBoundingClientRect().left }));
  });
  Global_default.Event.listen("nowbar:side-swap:after", () => {
    RefreshSwitchClearance();
    const starts = sideSwapStarts;
    sideSwapStarts = [];
    for (const animation of sideSwapAnimations) animation.cancel();
    sideSwapAnimations = [];
    const view = (viewSwitch ?? panel)?.ownerDocument.defaultView;
    const reduce = !!view?.matchMedia("(prefers-reduced-motion: reduce)").matches;
    for (const { el: el2, x } of starts) {
      if (!el2.isConnected) continue;
      const dx = x - el2.getBoundingClientRect().left;
      if (Math.abs(dx) < 1) continue;
      sideSwapAnimations.push(
        reduce ? (
          // Only a start keyframe: it fades up to whatever the element rests at (the switch sits
          // at 0.65 or 0).
          el2.animate([{ opacity: 0, offset: 0 }], { duration: 200, easing: "ease" })
        ) : el2.animate([{ translate: `${dx}px 0` }, { translate: "0 0" }], {
          duration: SIDE_SWAP_MS,
          easing: "ease"
        })
      );
    }
  });
  for (const event of ["fullscreen:exit", "page:destroy"]) {
    Global_default.Event.listen(event, () => {
      CloseQueue(true);
      RemoveSwitch();
    });
  }

  // upstream/spicy-lyrics/src/utils/Lyrics/LyricsNotice.ts
  var NO_LYRICS_NOTICES = /* @__PURE__ */ new Set([
    "lyrics-not-found",
    "local-track",
    "dj",
    "ad",
    "video-track",
    "episode-track",
    "mixed-track"
  ]);
  var shownNotice = null;
  function shouldHideLyricsArea() {
    if (!shownNotice || !PageContainer) return false;
    if (IsQueueOpen()) return false;
    if (IsCardMode) return false;
    if (!$showNoLyricsNotice.get() && NO_LYRICS_NOTICES.has(shownNotice)) return true;
    return (shownNotice === "lyrics-not-found" || shownNotice === "local-track" || shownNotice === "dj") && !IsCompactMode() && (Fullscreen_default.IsOpen || Fullscreen_default.CinemaViewOpen);
  }
  function SyncNoLyricsLayout() {
    const page2 = PageContainer;
    if (!page2) return;
    const hide = shouldHideLyricsArea();
    const box = page2.querySelector(".ContentBox");
    const glide = box && box.classList.contains("LyricsHidden") !== hide ? startNowBarGlide(page2, box) : null;
    page2.querySelector(".ContentBox .LyricsContainer")?.classList.toggle("Hidden", hide);
    box?.classList.toggle("LyricsHidden", hide);
    SyncNowBarSide();
    glide?.();
  }
  var nowBarGlide = null;
  function startNowBarGlide(page2, box) {
    const nowBar = box.querySelector(":scope > .NowBar.Active");
    if (!nowBar || page2.closest(".spicy-pip-wrapper") || nowBar.style.transition) return null;
    if (nowBar.getAnimations().some((animation) => animation !== nowBarGlide)) return null;
    const from = nowBar.getBoundingClientRect();
    nowBarGlide?.cancel();
    nowBarGlide = null;
    nowBar.style.transition = "none";
    return () => {
      const to = nowBar.getBoundingClientRect();
      nowBar.style.removeProperty("transition");
      const dx = from.left - to.left;
      const dy = from.top - to.top;
      if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
      const animation = nowBar.animate(
        [{ translate: `${dx}px ${dy}px` }, { translate: "0 0" }],
        { duration: 400, easing: "ease" }
      );
      nowBarGlide = animation;
      animation.onfinish = animation.oncancel = () => {
        if (nowBarGlide === animation) nowBarGlide = null;
      };
    };
  }
  $showNoLyricsNotice.listen(() => queueMicrotask(SyncNoLyricsLayout));

  // upstream/spicy-lyrics/src/components/Utils/TransferElement.ts
  var transferLogger = new Logger_default("Transfer Element");
  function TransferElement(element, targetContainer, index = -1) {
    if (!element || !targetContainer) {
      transferLogger.error("Both element and target container must be provided.");
      return;
    }
    try {
      if (index < 0 || index >= targetContainer.children.length) {
        targetContainer.appendChild(element);
      } else {
        targetContainer.insertBefore(element, targetContainer.children[index]);
      }
    } catch (error) {
      transferLogger.error("Error transferring element:", error);
    }
  }

  // upstream/spicy-lyrics/src/components/Utils/Fullscreen.ts
  var fullscreenLogger = new Logger_default("Fullscreen");
  var Fullscreen = {
    Open,
    Close,
    CloseImmediately,
    Toggle,
    IsOpen: false,
    CinemaViewOpen: false
  };
  var ControlsMaid = new Maid();
  var controlsOpacitySpring = new Spring(0, 2, 2, 0);
  var artworkBrightnessSpring = new Spring(0, 2, 2, 0);
  var dockLiftSpring = new Spring(0, 2.5, 1, 0);
  var animationLastTimestamp;
  var isDockLayout = () => (PageContainer?.classList.contains("CanvasImmersive") || IsPIP && PageContainer?.classList.contains("Exp_PopupDock")) ?? false;
  var dockLiftWritten = null;
  function writeDockLift(header, dockLift) {
    const value = dockLift.toString();
    if (dockLiftWritten?.el === header && dockLiftWritten.value === value) return;
    header.style.setProperty("--DockLift", value);
    dockLiftWritten = { el: header, value };
  }
  var canvasStage = null;
  function getCanvasStage() {
    if (canvasStage?.isConnected && PageContainer?.contains(canvasStage)) return canvasStage;
    canvasStage = PageContainer?.querySelector(".ContentBox > .CanvasStage") ?? null;
    return canvasStage;
  }
  var visualsApplied = false;
  var pageHover = false;
  var mediaBoxHover = false;
  var lastPageMouseMove;
  var Page_MouseMove = () => {
    pageHover = true;
    lastPageMouseMove = performance.now();
    ToggleControls();
    if (!mediaBoxHover) {
      MouseMoveChecker();
    }
  };
  var MouseMoveChecker = () => {
    const now2 = performance.now();
    if (lastPageMouseMove !== void 0 && now2 - lastPageMouseMove >= 750 && !mediaBoxHover) {
      animationLastTimestamp = now2;
      ToggleControls(true);
      ControlsMaid.Clean("MouseMoveChecker");
      return;
    }
    ControlsMaid.Give(Scheduler_default.OnPreRender(MouseMoveChecker), "MouseMoveChecker");
  };
  var RunMediaBoxAnimation = () => {
    const timestampNow = performance.now();
    if (animationLastTimestamp !== void 0) {
      const deltaTime = (timestampNow - animationLastTimestamp) / 1e3;
      const controlsOpacity = controlsOpacitySpring.Step(deltaTime);
      const artworkBrightness = artworkBrightnessSpring.Step(deltaTime);
      if (controlsOpacitySpring.GetGoal() > 0) {
        dockLiftSpring.SetGoal(1);
      } else if (controlsOpacity <= 5e-3) {
        dockLiftSpring.SetGoal(0);
      }
      if (!isDockLayout()) dockLiftSpring.SetGoal(dockLiftSpring.GetGoal(), true);
      const dockLift = dockLiftSpring.Step(deltaTime);
      const MediaBox = PageContainer?.querySelector(
        ".ContentBox .NowBar .Header .MediaBox"
      );
      if (MediaBox) {
        MediaBox.style.setProperty("--ArtworkBrightness", artworkBrightness.toString());
        MediaBox.style.setProperty("--ControlsOpacity", controlsOpacity.toString());
        if (MediaBox.parentElement) writeDockLift(MediaBox.parentElement, dockLift);
      }
      getCanvasStage()?.style.setProperty("--StageBrightness", artworkBrightness.toString());
      if (controlsOpacitySpring.CanSleep() && artworkBrightnessSpring.CanSleep() && dockLiftSpring.CanSleep()) {
        animationLastTimestamp = void 0;
        visualsApplied = false;
        return;
      }
    }
    animationLastTimestamp = timestampNow;
    ControlsMaid.Give(Scheduler_default.OnPreRender(RunMediaBoxAnimation), "MediaBoxAnimation");
  };
  var controlsDragLock = false;
  var SetControlsDragLock = (locked) => {
    if (controlsDragLock === locked) return;
    controlsDragLock = locked;
    if (!locked) ToggleControls(true);
  };
  var SetControlsState = (goal) => {
    const mediaBox = PageContainer?.querySelector(".ContentBox .NowBar .Header .MediaBox");
    if (!mediaBox) return;
    const state3 = goal <= 0 ? "Hidden" : goal < 0.9 ? "Dim" : "Full";
    if (mediaBox.dataset.controls !== state3) mediaBox.dataset.controls = state3;
    const viewSwitch2 = PageContainer?.querySelector(".ContentBox > .ViewSwitch");
    if (viewSwitch2 && viewSwitch2.dataset.controls !== state3) viewSwitch2.dataset.controls = state3;
  };
  var ToggleControls = (force = false) => {
    if (controlsDragLock) return;
    const now2 = performance.now();
    const getControlsOpacityGoal = () => {
      if (lastPageMouseMove !== void 0 && now2 - lastPageMouseMove >= 750) {
        return 0;
      } else if (pageHover && !mediaBoxHover) {
        return 0.65;
      } else if (mediaBoxHover) {
        return 0.985;
      } else {
        return 0;
      }
    };
    const getArtworkBrightnessGoal = () => {
      if (lastPageMouseMove !== void 0 && now2 - lastPageMouseMove >= 750) {
        return 1;
      } else if (pageHover && !mediaBoxHover) {
        return 0.78;
      } else if (mediaBoxHover) {
        return 0.55;
      } else {
        return 1;
      }
    };
    const immersive = isDockLayout();
    for (const spring of [controlsOpacitySpring, artworkBrightnessSpring]) {
      spring.SetFrequency(immersive ? 2.5 : 2);
      spring.SetDampingRatio(immersive ? 1 : 2);
    }
    const controlsGoal = getControlsOpacityGoal();
    controlsOpacitySpring.SetGoal(controlsGoal);
    artworkBrightnessSpring.SetGoal(getArtworkBrightnessGoal());
    SetControlsState(controlsGoal);
    if (force || visualsApplied === false) {
      visualsApplied = true;
      RunMediaBoxAnimation();
    }
  };
  var EventAbortController;
  var MediaBox_MouseIn = () => {
    mediaBoxHover = true;
    pageHover = true;
    ToggleControls();
    ControlsMaid.Clean("MouseMoveChecker");
  };
  var MediaBox_MouseOut = () => {
    mediaBoxHover = false;
    pageHover = true;
    ToggleControls();
  };
  var MediaBox_MouseMove = () => {
    mediaBoxHover = true;
    pageHover = true;
    ControlsMaid.Clean("MouseMoveChecker");
    ToggleControls();
  };
  var Page_MouseIn = () => {
    mediaBoxHover = false;
    pageHover = true;
    ToggleControls();
  };
  var Page_MouseOut = () => {
    mediaBoxHover = false;
    pageHover = false;
    ToggleControls();
    ControlsMaid.Clean("MouseMoveChecker");
  };
  var HIDDEN_MAIN_STYLES = {
    "content-visibility": "hidden",
    position: "fixed",
    inset: "0"
  };
  function hideMainElement(mainElement) {
    for (const [property, value] of Object.entries(HIDDEN_MAIN_STYLES)) {
      mainElement.style.setProperty(property, value);
    }
    SetKawarpSuspended("npvbg", true);
  }
  var NATIVE_CHROME_VARS = [
    "--NativeChromeMid",
    "--NativeChromeControlMax",
    "--NativeChromeLeftInset",
    "--NativeChromeRightInset"
  ];
  function syncNativeChromeInsets(page2) {
    const spacerIn = (row, edge2) => {
      const el2 = edge2 === "first" ? row?.firstElementChild : row?.lastElementChild;
      return el2 instanceof HTMLElement && el2.childElementCount === 0 && el2.offsetWidth > 0 ? el2.getBoundingClientRect() : null;
    };
    const gapOf = (row) => parseFloat(getComputedStyle(row).columnGap) || 0;
    const navBar = document.querySelector("#global-nav-bar");
    const leftRow = document.querySelector(".main-globalNav-historyButtonsWrapper");
    const rightRow = document.querySelector(".main-globalNav-contentRight");
    const left = spacerIn(leftRow, "first");
    const right = spacerIn(rightRow, "last");
    const values = {
      "--NativeChromeMid": null,
      "--NativeChromeControlMax": null,
      "--NativeChromeLeftInset": left && leftRow ? left.right + gapOf(leftRow) : null,
      "--NativeChromeRightInset": right && rightRow ? window.innerWidth - right.left + gapOf(rightRow) : null
    };
    if (navBar && leftRow && (left || right)) {
      const bar = navBar.getBoundingClientRect();
      values["--NativeChromeMid"] = bar.top + bar.height / 2;
      values["--NativeChromeControlMax"] = leftRow.getBoundingClientRect().height;
    }
    for (const name of NATIVE_CHROME_VARS) {
      const value = values[name] === null ? "" : `${values[name]}px`;
      if (page2.style.getPropertyValue(name) === value) continue;
      if (value) page2.style.setProperty(name, value);
      else page2.style.removeProperty(name);
    }
  }
  function clearNativeChromeInsets(page2) {
    for (const name of NATIVE_CHROME_VARS) page2.style.removeProperty(name);
  }
  function showMainElement() {
    SetKawarpSuspended("npvbg", false);
    const mainElement = document.querySelector("#main");
    if (!mainElement) return;
    for (const property of Object.keys(HIDDEN_MAIN_STYLES)) {
      mainElement.style.removeProperty(property);
    }
  }
  var ExitFullscreenElement = async () => {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
    }
    setTimeout(Compactify, 1e3);
  };
  var EnterSpicyLyricsFullscreen = async () => {
    const mainElement = document.querySelector("#main");
    if (mainElement) {
      hideMainElement(mainElement);
    }
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : String(err);
      fullscreenLogger.error(`Fullscreen error: ${errorMessage}`);
    }
    document.documentElement.focus();
    setTimeout(Compactify, 1e3);
  };
  function CleanupMediaBox() {
    EventAbortController?.abort();
    EventAbortController = void 0;
    ControlsMaid.CleanUp();
    animationLastTimestamp = void 0;
    lastPageMouseMove = void 0;
    visualsApplied = false;
    mediaBoxHover = false;
    pageHover = false;
    controlsDragLock = false;
  }
  var fullscreenGeneration = 0;
  var closeInFlight = null;
  var IsFullscreenClosing = () => closeInFlight !== null;
  function Open(skipDocumentFullscreen = false, moveElement = true) {
    const SpicyPage = PageContainer;
    const Root = document.body;
    const mainElement = document.querySelector("#main");
    const generation2 = ++fullscreenGeneration;
    closeInFlight = null;
    const stillOpen = () => Fullscreen.IsOpen && generation2 === fullscreenGeneration && PageContainer === SpicyPage;
    if (SpicyPage) {
      Fullscreen.IsOpen = true;
      Fullscreen.CinemaViewOpen = skipDocumentFullscreen;
      if (moveElement) TransferElement(SpicyPage, Root);
      SpicyPage.classList.add("Fullscreen");
      if (mainElement && moveElement) {
        hideMainElement(mainElement);
      }
      const nowBarToggle = Tooltips.NowBarToggle;
      if (nowBarToggle && typeof nowBarToggle.destroy === "function") {
        nowBarToggle.destroy();
      }
      const NowBarToggle = SpicyPage.querySelector(
        ".ViewControls #NowBarToggle"
      );
      if (NowBarToggle) {
        NowBarToggle.remove();
      }
      CleanUpActiveComponents();
      CleanupMediaBox();
      OpenNowBar(true);
      const handleFullscreen = async () => {
        try {
          if (!skipDocumentFullscreen) {
            await EnterSpicyLyricsFullscreen();
          }
          setTimeout(() => platform_default.AppendViewControls(true), 50);
        } catch (err) {
          const errorMessage = err instanceof Error ? err.message : String(err);
          fullscreenLogger.error(`Fullscreen error: ${errorMessage}`);
        }
      };
      handleFullscreen();
      ResetLastLine();
      const MediaBox = SpicyPage.querySelector(
        ".ContentBox .NowBar .Header .MediaBox"
      );
      const MediaImageContainer = SpicyPage.querySelector(
        ".ContentBox .NowBar .Header .MediaBox .MediaImageContainer"
      );
      if (MediaBox && MediaImageContainer) {
        EventAbortController = new AbortController();
        const signal = EventAbortController.signal;
        MediaBox.addEventListener("mouseenter", MediaBox_MouseIn, { signal });
        MediaBox.addEventListener("mouseleave", MediaBox_MouseOut, { signal });
        MediaBox.addEventListener("mousemove", MediaBox_MouseMove, { signal });
        if (SpicyPage) {
          SpicyPage.addEventListener("mouseenter", Page_MouseIn, { signal });
          SpicyPage.addEventListener("mousemove", Page_MouseMove, { signal });
          SpicyPage.addEventListener("mouseleave", Page_MouseOut, { signal });
        }
        if (!IsPIP) {
          syncNativeChromeInsets(SpicyPage);
          let syncFrame = null;
          const sync = () => {
            if (syncFrame !== null) return;
            syncFrame = requestCappedFrame(() => {
              syncFrame = null;
              syncNativeChromeInsets(SpicyPage);
            });
          };
          signal.addEventListener("abort", () => {
            if (syncFrame !== null) cancelCappedFrame(syncFrame);
          });
          window.addEventListener("resize", sync, { signal });
          const root2 = document.querySelector(".Root");
          if (root2) {
            let zoom = root2.style.getPropertyValue("--zoom-level");
            const zoomObserver = new MutationObserver(() => {
              const next = root2.style.getPropertyValue("--zoom-level");
              if (next === zoom) return;
              zoom = next;
              sync();
            });
            zoomObserver.observe(root2, { attributes: true, attributeFilter: ["style"] });
            signal.addEventListener("abort", () => zoomObserver.disconnect());
          }
        }
      }
      Global_default.Event.evoke("fullscreen:open", null);
    }
    setTimeout(() => {
      if (IsPIP || !stillOpen()) return;
      Compactify();
      if ($forceCompactMode.get() && !IsCompactMode()) {
        SpicyPage?.classList.add("ForcedCompactMode");
        EnableCompactMode();
      }
    }, 750);
    setTimeout(() => {
      if (!stillOpen()) return;
      platform_default.AppendViewControls(true);
      SyncNoLyricsLayout();
    }, 75);
    GetCurrentLyricsContainerInstance()?.Resize();
  }
  function finishClose(SpicyPage, transfer) {
    if (transfer) {
      const root2 = GetPageRoot();
      if (root2) {
        TransferElement(SpicyPage, root2);
      } else {
        transfer = false;
        queueMicrotask(() => void platform_default.Destroy());
      }
    }
    SpicyPage.classList.remove("Fullscreen", "frame_F_Exit");
    clearNativeChromeInsets(SpicyPage);
    SpicyPage.classList.remove("ForcedCompactMode", "CompactifyEnabledCompactMode");
    DisableCompactMode();
    void ExitFullscreenElement().then(() => {
      if (transfer) setTimeout(() => platform_default.AppendViewControls(true), 50);
    });
    SyncNoLyricsLayout();
    if (transfer && $currentLyricsData.get().includes("NO_LYRICS")) DeregisterNowBarBtn();
    ResetLastLine();
    if (!$isNowBarOpen.get()) {
      CloseNowBar();
    }
    CleanupMediaBox();
    CleanUpActiveComponents();
    Global_default.Event.evoke("fullscreen:exit", null);
  }
  function Close(isPip = false) {
    if (closeInFlight) return closeInFlight;
    const SpicyPage = PageContainer;
    if (!SpicyPage) return Promise.resolve(false);
    const generation2 = ++fullscreenGeneration;
    Fullscreen.IsOpen = false;
    Fullscreen.CinemaViewOpen = false;
    if (isPip) {
      SpicyPage.classList.remove("Fullscreen");
      ResetLastLine();
      if (!$isNowBarOpen.get()) {
        CloseNowBar();
      }
      CleanupMediaBox();
      CleanUpActiveComponents();
      Global_default.Event.evoke("fullscreen:exit", null);
      GetCurrentLyricsContainerInstance()?.Resize();
      return Promise.resolve(true);
    }
    showMainElement();
    SpicyPage.classList.add("frame_F_Exit");
    document.body.style.pointerEvents = "none";
    const run2 = async () => {
      try {
        await new Promise((r) => setTimeout(r, 650));
      } finally {
        document.body.style.removeProperty("pointer-events");
      }
      if (generation2 !== fullscreenGeneration || PageContainer !== SpicyPage) {
        SpicyPage.classList.remove("frame_F_Exit");
        return false;
      }
      finishClose(SpicyPage, true);
      GetCurrentLyricsContainerInstance()?.Resize();
      return true;
    };
    const promise = run2().finally(() => {
      if (closeInFlight === promise) closeInFlight = null;
    });
    closeInFlight = promise;
    return promise;
  }
  function CloseImmediately() {
    const SpicyPage = PageContainer;
    if (!SpicyPage || !Fullscreen.IsOpen && closeInFlight === null) return;
    ++fullscreenGeneration;
    closeInFlight = null;
    Fullscreen.IsOpen = false;
    Fullscreen.CinemaViewOpen = false;
    document.body.style.removeProperty("pointer-events");
    if (IsPIP) {
      SpicyPage.classList.remove("Fullscreen");
      CleanupMediaBox();
      CleanUpActiveComponents();
      Global_default.Event.evoke("fullscreen:exit", null);
      return;
    }
    showMainElement();
    finishClose(SpicyPage, false);
  }
  function Toggle(skipDocumentFullscreen = false) {
    const SpicyPage = PageContainer;
    if (SpicyPage) {
      if (Fullscreen.IsOpen) {
        Close();
      } else {
        Open(skipDocumentFullscreen);
      }
    }
  }
  var Fullscreen_default = Fullscreen;

  // upstream/spicy-lyrics/src/utils/jitter.ts
  var MAX_TIMER_MS2 = 2147483647;
  var clampDelay = (ms) => Math.min(Math.max(ms, 0), MAX_TIMER_MS2);
  function jitter(ms, ratio) {
    return clampDelay(ms * (1 - ratio + Math.random() * ratio * 2));
  }
  function fullJitter(ms) {
    return clampDelay(Math.random() * ms);
  }

  // upstream/spicy-lyrics/src/utils/API/CircuitBreaker.ts
  var breakerLogger = new Logger_default("Query Breaker");
  var cfg = () => getRemoteConfig().breaker;
  var DEFAULT_STATE = {
    openUntil: 0,
    ladderIndex: 0,
    lastTripAt: 0,
    lastProbeAt: 0
  };
  var store2 = GetInstantStore("SpicyLyrics_QueryBreaker_g1", 1, DEFAULT_STATE);
  var state = store2.Items;
  var ServiceUnavailableError = class extends Error {
    retryAfterMs;
    constructor(retryAfterMs) {
      super(`Request suppressed; retry in ~${Math.round(retryAfterMs / 1e3)}s`);
      this.name = "ServiceUnavailableError";
      this.retryAfterMs = retryAfterMs;
    }
  };
  var consecutiveFailures = 0;
  var probeInFlight = false;
  var probeStartedAt = 0;
  var probeSeq = 0;
  var activeProbeToken = 0;
  var generation = 0;
  function probeIsHeld(now2) {
    if (!probeInFlight) return false;
    if (now2 - probeStartedAt > cfg().probeStaleAfterMs) {
      breakerLogger.warn("Probe never settled, releasing the slot");
      probeInFlight = false;
      activeProbeToken = 0;
      return false;
    }
    return true;
  }
  function claimSettle(lease) {
    if (lease.kind !== "normal") {
      if (lease.probeToken !== activeProbeToken) {
        breakerLogger.info("Superseded probe settled, ignoring its outcome");
        return false;
      }
      probeInFlight = false;
      activeProbeToken = 0;
    }
    if (lease.gen !== generation) {
      breakerLogger.info("Lease predates a breaker transition, ignoring its outcome");
      return false;
    }
    return true;
  }
  function normalizeState() {
    const now2 = Date.now();
    let changed = false;
    if (state.openUntil - now2 > cfg().openUntilSanityMs) {
      breakerLogger.warn("openUntil beyond sanity bound, resetting", state.openUntil);
      state.openUntil = 0;
      state.ladderIndex = 0;
      state.lastTripAt = 0;
      changed = true;
    }
    if (state.lastTripAt > now2) {
      state.lastTripAt = 0;
      changed = true;
    }
    if (state.lastProbeAt > now2) {
      state.lastProbeAt = 0;
      changed = true;
    }
    if (state.ladderIndex > 0 && now2 - state.lastTripAt > cfg().ladderDecayMs) {
      breakerLogger.info("Ladder decayed back to its first rung");
      state.ladderIndex = 0;
      changed = true;
    }
    if (changed) store2.SaveChanges();
  }
  normalizeState();
  onRemoteConfigChange(({ breaker }) => {
    const now2 = Date.now();
    if (state.openUntil - now2 <= breaker.openUntilSanityMs) return;
    state.openUntil = now2 + breaker.openUntilSanityMs;
    store2.SaveChanges();
    breakerLogger.info("Open window capped by a new sanity bound");
  });
  function IsTripStatus(status2) {
    return cfg().tripStatuses.includes(status2);
  }
  function Acquire(probeCandidate) {
    const now2 = Date.now();
    if (now2 < state.openUntil) {
      if (!probeCandidate) throw new ServiceUnavailableError(state.openUntil - now2);
      if (probeIsHeld(now2)) throw new ServiceUnavailableError(state.openUntil - now2);
      const sinceLastProbe = now2 - state.lastProbeAt;
      if (sinceLastProbe < cfg().probeMinIntervalMs) {
        throw new ServiceUnavailableError(cfg().probeMinIntervalMs - sinceLastProbe);
      }
      return grantProbe("earlyProbe", now2);
    }
    if (state.openUntil !== 0) {
      if (probeIsHeld(now2)) throw new ServiceUnavailableError(cfg().probeMinIntervalMs);
      return grantProbe("halfOpen", now2);
    }
    return { kind: "normal", gen: generation };
  }
  function grantProbe(kind, now2) {
    probeInFlight = true;
    probeStartedAt = now2;
    activeProbeToken = ++probeSeq;
    state.lastProbeAt = now2;
    store2.SaveChanges();
    breakerLogger.info("Probe granted", kind);
    return { kind, probeToken: activeProbeToken, gen: generation };
  }
  function SettleSuccess(lease) {
    if (!claimSettle(lease)) return;
    consecutiveFailures = 0;
    if (state.openUntil !== 0 || state.ladderIndex !== 0) {
      breakerLogger.info("Service reachable again, breaker closed");
      generation += 1;
      state.openUntil = 0;
      state.ladderIndex = 0;
      store2.SaveChanges();
    }
  }
  function SettleFailure(lease, retryAfterHeaderMs) {
    if (!claimSettle(lease)) return;
    if (lease.kind === "earlyProbe") return;
    if (lease.kind === "halfOpen") {
      trip(retryAfterHeaderMs);
      return;
    }
    consecutiveFailures += 1;
    if (consecutiveFailures >= cfg().failureThreshold) trip(retryAfterHeaderMs);
  }
  function trip(retryAfterHeaderMs) {
    const now2 = Date.now();
    const { ladderMs, ladderJitterRatio, openUntilSanityMs } = cfg();
    const rung = ladderMs[Math.min(state.ladderIndex, ladderMs.length - 1)];
    const pause = Math.min(retryAfterHeaderMs ?? jitter(rung, ladderJitterRatio), openUntilSanityMs);
    state.openUntil = now2 + pause;
    state.lastTripAt = now2;
    state.ladderIndex = Math.min(state.ladderIndex + 1, ladderMs.length - 1);
    generation += 1;
    consecutiveFailures = 0;
    store2.SaveChanges();
    breakerLogger.warn(`Breaker open for ${Math.round(pause / 1e3)}s`, {
      ladderIndex: state.ladderIndex,
      fromHeader: retryAfterHeaderMs !== void 0
    });
  }
  function ParseRetryAfter(header) {
    if (!header) return void 0;
    const seconds = Number(header);
    if (Number.isFinite(seconds) && seconds > 0) return seconds * 1e3;
    const date = Date.parse(header);
    if (Number.isNaN(date)) return void 0;
    const delta = date - Date.now();
    return delta > 0 ? delta : void 0;
  }

  // upstream/spicy-lyrics/src/components/Global/Defaults.ts
  var isDev = false;
  var Defaults = {
    lyrics: {
      api: {
        url: isDev ? "http://localhost:3000" : "https://api.spicylyrics.org"
      }
    }
  };
  var Defaults_default = Defaults;

  // upstream/spicy-lyrics/src/utils/API/Query.ts
  var queryLogger = new Logger_default("API Query");
  var QueryHttpError = class extends Error {
    status;
    retryAfterMs;
    constructor(status2, retryAfterMs) {
      super(`Request failed with status ${status2}`);
      this.name = "QueryHttpError";
      this.status = status2;
      this.retryAfterMs = retryAfterMs;
    }
  };
  var QueryNetworkError = class extends Error {
    constructor(cause) {
      super("Request failed before a response could be read");
      this.name = "QueryNetworkError";
      this.cause = cause;
    }
  };
  async function Query(queries, headers = {}, options2 = {}) {
    const host2 = Defaults_default.lyrics.api.url;
    const clientVersion = Session_default.SpicyLyrics.GetCurrentVersion();
    const lease = Acquire(options2.probe === true);
    queryLogger.info("Sending API query request", {
      queries,
      host: host2,
      clientVersion: clientVersion?.Text,
      headers
    });
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), getRemoteConfig().query.requestTimeoutMs);
    try {
      let res;
      const sentAt = performance.now();
      try {
        res = await fetch(`${host2}/query`, {
          method: "POST",
          signal: controller.signal,
          headers: {
            "X-mode": "2",
            "Content-Type": "application/json",
            "SpicyLyrics-Version": clientVersion?.Text ?? "",
            ...headers
          },
          body: JSON.stringify({
            queries,
            client: {
              version: clientVersion?.Text ?? "unknown"
            }
          })
        });
      } catch (error) {
        SettleFailure(lease);
        throw new QueryNetworkError(error);
      }
      const headersAt = performance.now();
      queryLogger.info("Received response", { status: res.status });
      if (IsTripStatus(res.status)) {
        const retryAfterMs = ParseRetryAfter(res.headers.get("Retry-After"));
        SettleFailure(lease, retryAfterMs);
        queryLogger.error(`Request refused with status ${res.status}`);
        throw new QueryHttpError(res.status, retryAfterMs);
      }
      SettleSuccess(lease);
      if (!res.ok) {
        queryLogger.error(`Request failed with status ${res.status}`);
        throw new QueryHttpError(res.status);
      }
      let data;
      let doneAt = 0;
      try {
        const text = await res.text();
        doneAt = performance.now();
        data = JSON.parse(text);
      } catch (error) {
        if (controller.signal.aborted) throw new QueryNetworkError(error);
        throw error;
      }
      queryLogger.debug("Response data", data);
      const results = /* @__PURE__ */ new Map();
      for (const job of data.queries) {
        results.set(job.operationId, job.result);
        queryLogger.debug("Query result set", { operationId: job.operationId, result: job.result });
      }
      return {
        stats: {
          sentAt,
          headersAt,
          doneAt,
          edge: res.headers.get("bproxy-status"),
          region: res.headers.get("bproxy-route-region")
        },
        get(operationId) {
          queryLogger.debug("Attempting to retrieve query result for operationId", operationId);
          const result = results.get(operationId);
          if (!result) {
            queryLogger.warn("Query result not found for operationId", operationId, Array.from(results.keys()));
          } else {
            queryLogger.debug("Query result retrieved for operationId", operationId, result);
          }
          return result;
        }
      };
    } catch (error) {
      queryLogger.error("Query error", error);
      throw error;
    } finally {
      clearTimeout(timer);
    }
  }

  // upstream/spicy-lyrics/src/utils/SessionManager/config.ts
  var OPERATIONS = {
    createSession: "createSession",
    refreshSession: "refreshSession",
    ping: "ping",
    pingConfig: "pingConfig"
  };
  var DEFAULT_PING_CONFIG = {
    pingIntervalMs: 3e5,
    minPingIntervalMs: 24e4,
    sessionTtlSeconds: 3600,
    refreshAtTtlFraction: 0.8
  };
  function sessionTuning() {
    return getRemoteConfig().session;
  }
  var store3 = GetInstantStore(
    "SpicyLyrics_PingConfig_g1",
    1,
    DEFAULT_PING_CONFIG
  );
  var current2 = store3.Items;
  function isPositiveFinite(value) {
    return typeof value === "number" && Number.isFinite(value) && value > 0;
  }
  function applyPingConfig(data) {
    if (typeof data !== "object" || data === null) return;
    const incoming = data;
    let changed = false;
    if (isPositiveFinite(incoming.pingIntervalMs) && incoming.pingIntervalMs !== current2.pingIntervalMs) {
      current2.pingIntervalMs = incoming.pingIntervalMs;
      changed = true;
    }
    if (isPositiveFinite(incoming.minPingIntervalMs) && incoming.minPingIntervalMs !== current2.minPingIntervalMs) {
      current2.minPingIntervalMs = incoming.minPingIntervalMs;
      changed = true;
    }
    if (isPositiveFinite(incoming.sessionTtlSeconds) && incoming.sessionTtlSeconds !== current2.sessionTtlSeconds) {
      current2.sessionTtlSeconds = incoming.sessionTtlSeconds;
      changed = true;
    }
    if (isPositiveFinite(incoming.refreshAtTtlFraction) && incoming.refreshAtTtlFraction <= 1 && incoming.refreshAtTtlFraction !== current2.refreshAtTtlFraction) {
      current2.refreshAtTtlFraction = incoming.refreshAtTtlFraction;
      changed = true;
    }
    if (changed) store3.SaveChanges();
  }
  var MAX_TIMER_MS3 = 2147483647;
  var MIN_REFRESH_DELAY_MS = 5e3;
  var MIN_REFRESH_AT_TTL_FRACTION = 0.5;
  var clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  function basePingDelayMs() {
    return clamp(
      Math.max(current2.pingIntervalMs, current2.minPingIntervalMs),
      DEFAULT_PING_CONFIG.pingIntervalMs,
      MAX_TIMER_MS3
    );
  }
  function pingDelayMs() {
    return jitter(basePingDelayMs(), sessionTuning().pingJitterRatio);
  }
  function refreshDelayMs() {
    const fraction = clamp(current2.refreshAtTtlFraction, MIN_REFRESH_AT_TTL_FRACTION, 1);
    const ttlMs = current2.sessionTtlSeconds * 1e3;
    const base = clamp(ttlMs * fraction, MIN_REFRESH_DELAY_MS, MAX_TIMER_MS3);
    const latest = clamp(ttlMs, MIN_REFRESH_DELAY_MS, MAX_TIMER_MS3);
    return Math.min(jitter(base, sessionTuning().refreshJitterRatio), latest);
  }

  // upstream/spicy-lyrics/src/utils/SessionManager/operations.ts
  function unwrap(getter) {
    const result = getter.get("0");
    if (!result) throw new Error("session op: no result at operationId 0");
    return result;
  }
  function absorbPingConfig(getter) {
    const result = getter.get("1");
    if (!result || result.httpStatus !== 200) return;
    applyPingConfig(result.data);
  }
  async function opCreateSession(spotifyToken) {
    const getter = await Query(
      [
        { operation: OPERATIONS.createSession, variables: {} },
        { operation: OPERATIONS.pingConfig, variables: {} }
      ],
      { Authorization: spotifyToken }
    );
    absorbPingConfig(getter);
    return unwrap(getter);
  }
  async function opRefreshSession(tk, spotifyToken) {
    const getter = await Query(
      [
        { operation: OPERATIONS.refreshSession, variables: { tk } },
        { operation: OPERATIONS.pingConfig, variables: {} }
      ],
      { Authorization: spotifyToken }
    );
    absorbPingConfig(getter);
    return unwrap(getter);
  }
  async function opPing(tk) {
    const getter = await Query([{ operation: OPERATIONS.ping, variables: { tk } }]);
    return unwrap(getter);
  }

  // upstream/spicy-lyrics/src/utils/SessionManager/state.ts
  var state2 = {
    tk: null,
    createdAt: 0,
    lastPingAt: 0
  };
  function getTk() {
    return state2.tk;
  }
  function setTk(tk) {
    state2.tk = tk;
    state2.createdAt = Date.now();
  }
  function clearTk() {
    state2.tk = null;
  }
  function markPing(ts) {
    state2.lastPingAt = ts;
  }

  // upstream/spicy-lyrics/src/utils/SessionManager/types.ts
  var SessionStatus = {
    OK: 200,
    UNAUTHORIZED: 401,
    SESSION_DEAD: 403,
    THROTTLED: 429,
    SERVER_ERROR: 500,
    UPSTREAM_ERROR: 502
  };

  // upstream/spicy-lyrics/src/utils/SessionManager/SessionManager.ts
  var SessionManager = class {
    logger = new Logger_default("SessionManager");
    pingTimer = null;
    refreshTimer = null;
    recoverTimer = null;
    ensurePromise = null;
    recreateBackoffMs = 0;
    createBackoffMs = sessionTuning().backoffBaseMs;
    pingFailures = 0;
    refreshFailures = 0;
    async ensureSession() {
      if (this.ensurePromise) return this.ensurePromise;
      const run2 = this.runEnsure();
      this.ensurePromise = run2.finally(() => {
        this.ensurePromise = null;
      });
      return this.ensurePromise;
    }
    async runEnsure() {
      if (getTk()) {
        this.startTimers();
        return;
      }
      await this.createLoop();
    }
    async createLoop() {
      while (!getTk()) {
        const token = await this.getSpotifyToken();
        if (!token) {
          await this.sleep(this.nextCreateDelay());
          continue;
        }
        let result;
        try {
          result = await opCreateSession(token);
        } catch (error) {
          if (error instanceof ServiceUnavailableError) {
            this.logger.info("createSession suppressed by breaker, waiting it out");
            await this.sleep(error.retryAfterMs);
            continue;
          }
          this.logger.warn("createSession transport error", error);
          await this.sleep(this.nextCreateDelay());
          continue;
        }
        const status2 = result.httpStatus;
        if (status2 === SessionStatus.OK && result.data?.tk) {
          setTk(result.data.tk);
          this.resetCreateBackoff();
          this.startTimers();
          return;
        }
        if (status2 === SessionStatus.UPSTREAM_ERROR) {
          this.logger.warn("createSession upstream unavailable, backing off");
          await this.sleep(this.nextCreateDelay());
          continue;
        }
        if (status2 === SessionStatus.UNAUTHORIZED) Platform_default.InvalidateSpotifyAccessToken(token);
        this.logger.warn("createSession failed", status2, result.data);
        await this.sleep(this.nextCreateDelay());
      }
    }
    async refreshTick() {
      const tk = getTk();
      if (!tk) return;
      const token = await this.getSpotifyToken();
      if (!token) {
        this.scheduleRefresh(this.nextRefreshFailureDelay());
        return;
      }
      let result;
      try {
        result = await opRefreshSession(tk, token);
      } catch (error) {
        this.logger.warn("refresh transport error", error);
        this.scheduleRefresh(this.nextRefreshFailureDelay());
        return;
      }
      const status2 = result.httpStatus;
      if (status2 === SessionStatus.OK && result.data?.tk) {
        setTk(result.data.tk);
        this.resetRecreateBackoff();
        this.refreshFailures = 0;
        this.scheduleRefresh();
        return;
      }
      if (status2 === SessionStatus.SESSION_DEAD) {
        this.logger.warn("refresh session dead, recreating");
        this.recover();
        return;
      }
      if (status2 === SessionStatus.UPSTREAM_ERROR) {
        this.logger.warn("refresh upstream unavailable, retrying with backoff");
        this.scheduleRefresh(this.nextRefreshFailureDelay());
        return;
      }
      if (status2 === SessionStatus.UNAUTHORIZED) Platform_default.InvalidateSpotifyAccessToken(token);
      this.logger.warn("refresh non-ok status", status2, result.data);
      this.scheduleRefresh(this.nextRefreshFailureDelay());
    }
    async pingTick() {
      const tk = getTk();
      if (!tk) return;
      let result;
      try {
        result = await opPing(tk);
      } catch (error) {
        this.logger.warn("ping transport error", error);
        this.schedulePing(this.nextPingFailureDelay());
        return;
      }
      const status2 = result.httpStatus;
      if (status2 === SessionStatus.OK) {
        markPing(Date.now());
        this.resetRecreateBackoff();
        this.pingFailures = 0;
        this.schedulePing();
        return;
      }
      if (status2 === SessionStatus.SESSION_DEAD) {
        this.logger.warn("ping session dead, recreating");
        this.recover();
        return;
      }
      this.logger.warn("ping non-ok status", status2, result.data);
      this.schedulePing(this.nextPingFailureDelay());
    }
    recover() {
      clearTk();
      this.clearTimers();
      const delay = this.nextRecreateDelay();
      this.logger.info(`Recreating session in ${Math.round(delay / 1e3)}s`);
      this.recoverTimer = setTimeout(() => {
        void this.ensureSession();
      }, delay);
    }
    async getSpotifyToken() {
      try {
        const token = await Platform_default.GetSpotifyAccessToken();
        return token || null;
      } catch (error) {
        this.logger.warn("failed to get spotify token", error);
        return null;
      }
    }
    startTimers() {
      this.schedulePing();
      this.scheduleRefresh();
    }
    schedulePing(delay = pingDelayMs()) {
      if (this.pingTimer) clearTimeout(this.pingTimer);
      this.pingTimer = setTimeout(() => {
        void this.pingTick();
      }, delay);
    }
    scheduleRefresh(delay = refreshDelayMs()) {
      if (this.refreshTimer) clearTimeout(this.refreshTimer);
      this.refreshTimer = setTimeout(() => {
        void this.refreshTick();
      }, delay);
    }
    clearTimers() {
      if (this.pingTimer) {
        clearTimeout(this.pingTimer);
        this.pingTimer = null;
      }
      if (this.refreshTimer) {
        clearTimeout(this.refreshTimer);
        this.refreshTimer = null;
      }
      if (this.recoverTimer) {
        clearTimeout(this.recoverTimer);
        this.recoverTimer = null;
      }
    }
    /**
     * Sessions die in correlated waves — a server restart or a deploy kills every
     * one at once — so the first recovery is spread across a window rather than
     * fired immediately. Nothing outside this class reads the session token, so
     * the delay costs the user nothing.
     */
    nextRecreateDelay() {
      const { backoffBaseMs, backoffMaxMs, recoverSpreadMs, recreateJitterRatio } = sessionTuning();
      if (this.recreateBackoffMs === 0) {
        this.recreateBackoffMs = backoffBaseMs;
        return fullJitter(recoverSpreadMs);
      }
      this.recreateBackoffMs = Math.min(this.recreateBackoffMs * 2, backoffMaxMs);
      return jitter(this.recreateBackoffMs, recreateJitterRatio);
    }
    resetRecreateBackoff() {
      this.recreateBackoffMs = 0;
    }
    /** Doubles the healthy ping interval per failure: 5m, 10m, 20m, capped at 30m. */
    nextPingFailureDelay() {
      const { pingFailureMaxMs, pingFailureJitterRatio } = sessionTuning();
      const base = basePingDelayMs() * Math.pow(2, this.pingFailures);
      this.pingFailures += 1;
      return jitter(Math.min(base, pingFailureMaxMs), pingFailureJitterRatio);
    }
    /** 1m, 2m, 4m, 8m, capped at 15m — bounded by the TTL slack, see config.ts. */
    nextRefreshFailureDelay() {
      const { refreshFailureBaseMs, refreshFailureMaxMs, refreshFailureJitterRatio } = sessionTuning();
      const base = refreshFailureBaseMs * Math.pow(2, this.refreshFailures);
      this.refreshFailures += 1;
      return jitter(Math.min(base, refreshFailureMaxMs), refreshFailureJitterRatio);
    }
    nextCreateDelay() {
      const { backoffMaxMs, createJitterRatio } = sessionTuning();
      const delay = this.createBackoffMs;
      this.createBackoffMs = Math.min(this.createBackoffMs * 2, backoffMaxMs);
      return jitter(delay, createJitterRatio);
    }
    resetCreateBackoff() {
      this.createBackoffMs = sessionTuning().backoffBaseMs;
    }
    sleep(ms) {
      return new Promise((resolve2) => setTimeout(resolve2, ms));
    }
  };

  // upstream/spicy-lyrics/src/utils/SessionManager/index.ts
  var sessionManager = new SessionManager();

  // upstream/spicy-lyrics/src/utils/ClientCheck/pane.ts
  var PANE_URL = "https://clienttest.pane.spicylyrics.org/";
  var PANE_ORIGIN = new URL(PANE_URL).origin;

  // upstream/spicy-lyrics/src/utils/ClientCheck/index.ts
  var logger5 = new Logger_default("Client Check");

  // upstream/spicy-lyrics/src/utils/BugReport.ts
  var SAMPLE_SECONDS = 60;
  var IDLE_GAP_MS = 1e3;
  var SETTLE_MS = 2e3;
  var samples = [];
  var lastFrame = 0;
  var sampling = false;
  var samplingCheckedFor = -1;
  var settleUntil = 0;
  var panelOpenedAt = null;
  var settle = () => {
    settleUntil = performance.now() + SETTLE_MS;
  };
  Global_default.Event.listen("page:open", settle);
  Global_default.Event.listen("playback:songchange", settle);
  function lyricsOnScreen() {
    return !!PageContainer?.isConnected && // The lyrics' own window: with Popup Lyrics, the main one can be minimised.
    PageContainer.ownerDocument.visibilityState === "visible" && !document.querySelector(".sl-sp") && !!PageContainer.querySelector(".LyricsContainer .line");
  }
  onAnimationFrame((timestamp) => {
    const second = Math.floor(timestamp / 1e3);
    if (second !== samplingCheckedFor) {
      samplingCheckedFor = second;
      sampling = lyricsOnScreen();
      panelOpenedAt = document.querySelector(".sl-sp") ? panelOpenedAt ?? second : null;
    }
    const gap = timestamp - lastFrame;
    lastFrame = timestamp;
    if (!sampling || gap > IDLE_GAP_MS || timestamp < settleUntil) return;
    let current3 = samples[samples.length - 1];
    if (current3?.second !== second) {
      current3 = { second, gaps: [] };
      samples.push(current3);
      while (samples.length > 0 && second - samples[0].second >= SAMPLE_SECONDS) samples.shift();
    }
    current3.gaps.push(gap);
  });
  async function CopyText(text, from) {
    const doc = from.ownerDocument;
    try {
      await doc.defaultView.navigator.clipboard.writeText(text);
      return true;
    } catch {
    }
    try {
      await Spicetify.Platform.ClipboardAPI.copy(text);
      return true;
    } catch {
    }
    const area = doc.createElement("textarea");
    area.value = text;
    area.style.cssText = "position:fixed;opacity:0;pointer-events:none";
    doc.body.appendChild(area);
    area.select();
    try {
      return doc.execCommand("copy");
    } catch {
      return false;
    } finally {
      area.remove();
    }
  }

  // upstream/spicy-lyrics/src/utils/Lyrics/Applyer/Credits/LoadStats.ts
  function describeRegion(route) {
    const servers = getRemoteConfig().loadStats.servers;
    const served = Object.hasOwn(servers, route) ? servers[route] : void 0;
    const [, country = "", city = route] = route.split(".");
    return {
      region: served?.region || city.charAt(0).toUpperCase() + city.slice(1),
      country: served?.country || country.toUpperCase(),
      continent: served?.continent || ""
    };
  }
  var placeText = (place2) => [place2.region, place2.country].filter(Boolean).join(", ");
  var queryTimings = [];
  var timingListeners = /* @__PURE__ */ new Set();
  try {
    new PerformanceObserver((list2) => {
      let found = false;
      for (const entry of list2.getEntries()) {
        if (!entry.name.endsWith("/query")) continue;
        queryTimings.push(entry);
        found = true;
      }
      if (queryTimings.length > 16) queryTimings.splice(0, queryTimings.length - 16);
      if (found) for (const listener of timingListeners) listener();
    }).observe({ type: "resource" });
  } catch {
  }
  function browserDuration(sentAt) {
    let best = null;
    for (const entry of queryTimings) {
      const off = Math.abs(entry.startTime - sentAt);
      if (off < 3 && (!best || off < Math.abs(best.startTime - sentAt))) best = entry;
    }
    return best ? best.duration : null;
  }
  var CACHE_READS_KEY = "SpicyLyrics_LoadStats_CacheReads";
  var recordedReads = /* @__PURE__ */ new WeakSet();
  function usualCacheRead(answer, ms) {
    let reads = [];
    try {
      const saved = JSON.parse(localStorage.getItem(CACHE_READS_KEY) ?? "[]");
      if (Array.isArray(saved)) reads = saved.filter((n) => typeof n === "number" && n >= 0);
    } catch {
    }
    if (!recordedReads.has(answer)) {
      recordedReads.add(answer);
      reads = [...reads, ms].slice(-20);
      try {
        localStorage.setItem(CACHE_READS_KEY, JSON.stringify(reads));
      } catch {
      }
    }
    return Math.min(ms, ...reads);
  }
  function collect(answer) {
    const { startedAt, readyAt, query } = answer;
    if (startedAt === void 0 || readyAt === void 0) return null;
    const total = Math.max(0, readyAt - startedAt);
    const base = { headline: total, total, node: null, region: null, edge: null, bytes: null, heldMs: 0 };
    if (answer.from === "cache") {
      return {
        ...base,
        headline: usualCacheRead(answer, total),
        source: "This device's cache",
        steps: [{ key: "local", label: "This read", ms: total }]
      };
    }
    if (answer.from === "Local DB") {
      return { ...base, source: "Local DB", steps: [{ key: "local", label: "Read from Local DB", ms: total }] };
    }
    if (!query) return { ...base, source: "Spicy Lyrics API", steps: [{ key: "trip", label: "Request", ms: total }] };
    const check = answer.check && answer.check.ms >= 1 ? answer.check : null;
    const checkMs = check ? Math.max(0, check.ms - check.heldMs) : 0;
    const region = query.region;
    const request = Math.max(0, browserDuration(query.sentAt) ?? query.doneAt - query.sentAt);
    return {
      headline: request,
      total: total + checkMs,
      source: "Spicy Lyrics API",
      node: region ? describeRegion(region) : null,
      region,
      edge: query.edge,
      bytes: answer.bytes ?? null,
      heldMs: check?.heldMs ?? 0,
      steps: [
        ...check ? [{ key: "check", label: "Client check", ms: checkMs }] : [],
        { key: "prep", label: "Getting ready", ms: query.sentAt - startedAt },
        { key: "trip", label: "Request", ms: request },
        { key: "process", label: "Processing", ms: readyAt - (query.sentAt + request) }
      ].map((step) => ({ ...step, ms: Math.max(0, step.ms) }))
    };
  }
  var formatMs = (ms) => ms < 1 ? "<1" : String(Math.round(ms));
  function formatWait(ms) {
    if (ms < 1e3) return `${formatMs(ms)}ms`;
    const s = Math.round(ms / 1e3);
    return s < 60 ? `${s}s` : `${Math.floor(s / 60)}m${s % 60 ? ` ${s % 60}s` : ""}`;
  }
  var formatBytes = (bytes) => bytes < 1024 ? `${bytes} B` : `${(bytes / 1024).toFixed(bytes < 10240 ? 1 : 0)} KB`;
  var BOLT_PATH = "M9.2 1 3 9.1h4.3L6.6 15 13 6.8H8.6z";
  var isFast = (stats) => stats.steps.some((step) => step.key === "trip") && stats.headline <= getRemoteConfig().loadStats.fastMs;
  function bolt(doc, className) {
    const svg = doc.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 16 16");
    svg.setAttribute("aria-hidden", "true");
    svg.classList.add(className);
    const path = doc.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", BOLT_PATH);
    path.setAttribute("fill", "currentColor");
    svg.append(path);
    return svg;
  }
  function renderLine(trigger, stats) {
    trigger.replaceChildren(...isFast(stats) ? [bolt(trigger.ownerDocument, "LoadStatsBolt")] : [], lineText(stats));
  }
  function lineText(stats) {
    const where = (stats.node ? `Served from ${stats.node.region}` : null) ?? (stats.source === "Local DB" ? "from Local DB" : stats.steps[0].key === "local" ? "from cache" : null);
    return `Loaded in ${formatMs(stats.headline)}ms${where ? ` \xB7 ${where}` : ""}`;
  }
  function copyText(stats) {
    const parts = [`Spicy Lyrics loaded these lyrics in ${formatMs(stats.headline)}ms`];
    if (stats.node) parts.push(` from ${placeText(stats.node)}`);
    else if (stats.steps[0].key === "local") parts.push(` from ${stats.source === "Local DB" ? "the Local DB" : "the cache"}`);
    return `${parts.join("")}.`;
  }
  function el(doc, tag, className, text) {
    const element = doc.createElement(tag);
    element.className = className;
    if (text !== void 0) element.textContent = text;
    return element;
  }
  function keepKeys(element) {
    element.addEventListener("keydown", (event) => {
      if (event.key === " " || event.key === "Enter") event.stopPropagation();
    });
  }
  function buildCard(doc, stats) {
    const card = el(doc, "div", "SLLoadStatsCard");
    card.popover = "auto";
    card.setAttribute("role", "dialog");
    card.setAttribute("aria-label", "Load stats");
    const head = el(doc, "div", "SLLS-Head");
    const total = el(doc, "div", "SLLS-Total");
    const number = el(doc, "span", "SLLS-Num", formatMs(stats.headline));
    if (isFast(stats)) total.append(bolt(doc, "SLLS-Bolt"));
    total.append(number, el(doc, "span", "SLLS-Unit", "ms"));
    const local = stats.steps[0].key === "local";
    const caption = stats.node ? `Served from ${placeText(stats.node)}` : local ? `From ${stats.source === "Local DB" ? "your Local DB" : "this device's cache"}, no request needed` : "For the lyrics request";
    head.append(total, el(doc, "p", "SLLS-Caption", caption));
    const group = (title) => {
      const section = el(doc, "section", "SLLS-Group");
      section.append(el(doc, "h3", "SLLS-GroupTitle", title));
      const list2 = el(doc, "dl", "SLLS-List");
      section.append(list2);
      return { section, list: list2 };
    };
    const timing = group("Timing");
    const sum = stats.steps.reduce((all, step) => all + step.ms, 0) || 1;
    let start2 = 0;
    for (const step of stats.steps) {
      const row = el(doc, "div", "SLLS-Row");
      row.dataset.k = step.key;
      const track = el(doc, "span", "SLLS-Track");
      track.setAttribute("aria-hidden", "true");
      const bar = el(doc, "span", "SLLS-Bar");
      bar.style.setProperty("--start", String(start2 / sum));
      bar.style.setProperty("--share", String(step.ms / sum));
      track.append(bar);
      start2 += step.ms;
      row.append(el(doc, "dt", "", step.label), track, el(doc, "dd", "", `${formatMs(step.ms)}ms`));
      timing.list.append(row);
    }
    if (stats.steps.length > 1) {
      const row = el(doc, "div", "SLLS-Row SLLS-TotalRow");
      row.append(el(doc, "dt", "", "Start to finish"), el(doc, "dd", "", `${formatMs(stats.total)}ms`));
      timing.list.append(row);
    }
    if (stats.heldMs >= 1) {
      const row = el(doc, "div", "SLLS-Row SLLS-HeldRow");
      row.append(el(doc, "dt", "", "Waited for you"), el(doc, "dd", "", formatWait(stats.heldMs)));
      timing.list.append(row);
    }
    const request = group("Details");
    const fact = (label, value) => {
      const row = el(doc, "div", "SLLS-Row");
      row.append(el(doc, "dt", "", label), el(doc, "dd", "", value));
      request.list.append(row);
    };
    fact("Source", stats.source);
    if (stats.node?.continent) fact("Continent", stats.node.continent);
    if (stats.region) fact("Route", stats.region);
    if (stats.bytes) fact("Size", formatBytes(stats.bytes));
    const copy = el(doc, "button", "SLLS-Copy", "Copy stats");
    copy.type = "button";
    keepKeys(copy);
    copy.addEventListener("click", async () => {
      const copied = await CopyText(copyText(stats), copy);
      copy.textContent = copied ? "Copied" : "Couldn't copy";
      setTimeout(() => {
        copy.textContent = "Copy stats";
      }, 1600);
    });
    card.append(head, timing.section, ...local ? [] : [request.section], copy);
    card.addEventListener("toggle", (event) => HoldAutoScroll(event.newState === "open"));
    card.addEventListener("toggle", (event) => {
      if (event.newState !== "open") return;
      const view = doc.defaultView ?? window;
      if (view.matchMedia("(prefers-reduced-motion: reduce)").matches || stats.headline < 1) return;
      const from = view.performance.now();
      const duration = 480;
      const tick = (now2) => {
        const t = Math.min(1, (now2 - from) / duration);
        number.textContent = formatMs(stats.headline * (1 - (1 - t) ** 3));
        if (t < 1) view.requestAnimationFrame(tick);
      };
      view.requestAnimationFrame(tick);
    });
    return card;
  }
  var cards = /* @__PURE__ */ new WeakMap();
  var built = /* @__PURE__ */ new Set();
  function attachCard(trigger, stats) {
    if (trigger.popoverTargetElement?.isConnected) return;
    const doc = trigger.ownerDocument;
    const old = cards.get(doc);
    if (old) {
      old.remove();
      built.delete(old);
    }
    const card = buildCard(doc, stats);
    doc.body.append(card);
    cards.set(doc, card);
    built.add(card);
    trigger.popoverTargetElement = card;
  }
  function ApplyLoadStats(data, CreditsElement) {
    if (!isExperimentEnabled("loadStats")) return;
    const answer = GetLyricsAnswer(data?.uri);
    let stats = answer && collect(answer);
    if (!answer || !stats) return;
    const row = el(document, "div", "LoadStats");
    const trigger = el(document, "button", "LoadStatsButton");
    trigger.type = "button";
    renderLine(trigger, stats);
    keepKeys(trigger);
    trigger.addEventListener("click", () => attachCard(trigger, stats));
    const sentAt = answer.query?.sentAt;
    if (sentAt !== void 0 && browserDuration(sentAt) === null) {
      const stop = () => timingListeners.delete(listen2);
      const listen2 = () => {
        if (!trigger.isConnected) return stop();
        if (browserDuration(sentAt) === null) return;
        stop();
        stats = collect(answer);
        if (stats) renderLine(trigger, stats);
      };
      timingListeners.add(listen2);
      setTimeout(stop, 5e3);
    }
    row.append(trigger);
    CreditsElement.append(row);
  }

  // upstream/spicy-lyrics/src/utils/Lyrics/Applyer/Credits/PinnedCredits.ts
  var ROW_ORDER = [".Credits", ".LyricsProvider", ".SongInfo", ".LoadStats"];
  var home = null;
  var layer = null;
  var observer = null;
  var timelineObserver = null;
  var scroller = null;
  function rowRank(row) {
    return ROW_ORDER.findIndex((selector) => row.matches(selector));
  }
  function unpin() {
    const ghost = layer?.classList.contains("TimelineCredits") && layer.isConnected ? layer.cloneNode(true) : null;
    const track = layer?.firstElementChild;
    const ghostTrack = ghost?.firstElementChild;
    if (track && ghostTrack) {
      ghostTrack.style.translate = (track.ownerDocument.defaultView ?? window).getComputedStyle(track).translate;
    }
    scroller?.destroy();
    scroller = null;
    if (layer && home) {
      const rows = [
        ...home.children,
        ...layer.querySelectorAll(ROW_ORDER.map((s) => `.SongCredits > ${s}`).join(", "))
      ];
      home.append(...rows.sort((a, b) => rowRank(a) - rowRank(b)));
    }
    observer?.disconnect();
    observer = null;
    timelineObserver?.disconnect();
    timelineObserver = null;
    if (layer?.classList.contains("TimelineCredits")) {
      leaveTimeline(layer, ghost);
      layer = null;
      return;
    }
    const container = layer?.parentElement;
    container?.classList.remove("HasPinnedCredits");
    container?.style.removeProperty("--SL-PinnedCreditsHeight");
    layer?.remove();
    layer = null;
  }
  function leaveTimeline(line, ghost) {
    if (!ghost) {
      line.remove();
      return;
    }
    ghost.classList.add("Leaving");
    ghost.inert = true;
    ghost.setAttribute("aria-hidden", "true");
    line.replaceWith(ghost);
    const drop = () => ghost.remove();
    ghost.addEventListener("animationend", drop, { once: true });
    setTimeout(drop, 400);
  }
  function fitTimelineLine() {
    const credits = layer?.firstElementChild;
    if (!layer || !credits) return;
    delete layer.dataset.marquee;
    const style = (layer.ownerDocument.defaultView ?? window).getComputedStyle(layer);
    const room = layer.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    if (credits.offsetWidth <= room) return;
    layer.dataset.marquee = "";
  }
  function attachToTimeline(nowBar) {
    if (!layer) return;
    const timeline = nowBar.querySelector(".Timeline");
    if (timeline && layer.parentElement !== timeline) timeline.append(layer);
  }
  function syncLayout() {
    const container = layer?.parentElement;
    const content = container?.querySelector(":scope > .LyricsContent");
    const scroll = content?.querySelector(".SpicyLyricsScrollContainer");
    if (!layer || !container || !content || !scroll) return;
    const column = layer.firstElementChild;
    const style = (scroll.ownerDocument.defaultView ?? window).getComputedStyle(scroll);
    const contentRect = content.getBoundingClientRect();
    const scrollRect = scroll.getBoundingClientRect();
    layer.style.fontSize = style.fontSize;
    column.style.paddingLeft = `${scrollRect.left - contentRect.left + parseFloat(style.paddingLeft)}px`;
    column.style.paddingRight = `${contentRect.right - scrollRect.right + parseFloat(style.paddingRight)}px`;
    container.style.setProperty("--SL-PinnedCreditsHeight", `${Math.ceil(layer.offsetHeight)}px`);
  }
  function place() {
    unpin();
    const mode = $pinnedCredits.get();
    const scroll = home?.parentElement;
    const content = scroll?.closest(".LyricsContent");
    const container = content?.parentElement;
    if (mode === "off" || !home || !scroll || !content || !container?.classList.contains("LyricsContainer"))
      return;
    const doc = container.ownerDocument;
    const view = doc.defaultView ?? window;
    if (container.closest("#SpicyLyricsPage")?.classList.contains("CardMode")) return;
    const nowBar = container.closest(".spicy-pip-wrapper") && isExperimentEnabled("popupDock") ? container.closest(".ContentBox")?.querySelector(".NowBar") : null;
    if (nowBar) {
      const rows2 = [...home.children].filter((row) => rowRank(row) > 0 && !row.matches(".LoadStats"));
      if (rows2.length === 0) return;
      layer = doc.createElement("div");
      layer.classList.add("TimelineCredits");
      const credits2 = doc.createElement("div");
      credits2.className = home.className;
      credits2.append(...rows2);
      layer.append(credits2);
      attachToTimeline(nowBar);
      observer = new view.ResizeObserver(fitTimelineLine);
      observer.observe(layer);
      observer.observe(credits2);
      scroller = CreateTextScroller([layer], { holdOnReducedMotion: true });
      timelineObserver = new view.MutationObserver(() => attachToTimeline(nowBar));
      timelineObserver.observe(nowBar, { childList: true, subtree: true });
      return;
    }
    if (!view.CSS.supports("anchor-name", "--a")) return;
    const rows = [...home.children].filter(
      (row) => mode === "full" ? rowRank(row) >= 0 : rowRank(row) > 0
    );
    if (rows.length === 0) return;
    layer = doc.createElement("div");
    layer.classList.add("LyricsPinnedCredits");
    layer.classList.toggle("EndsOnOppositeLine", scroll.classList.contains("EndsOnOppositeLine"));
    const column = doc.createElement("div");
    column.classList.add("PinnedCreditsColumn");
    const credits = doc.createElement("div");
    credits.className = home.className;
    credits.append(...rows);
    column.append(credits);
    layer.append(column);
    content.after(layer);
    container.classList.add("HasPinnedCredits");
    ClaimSwitchClearance(layer);
    observer = new view.ResizeObserver(syncLayout);
    observer.observe(layer);
    observer.observe(content);
    observer.observe(scroll);
    syncLayout();
  }
  function PinSongCredits(credits) {
    unpin();
    home = credits;
    queueMicrotask(place);
  }
  $pinnedCredits.listen(() => {
    if (home?.isConnected) queueMicrotask(place);
  });
  $experiment("popupDock").listen(() => {
    if (home?.isConnected) queueMicrotask(place);
  });

  // upstream/spicy-lyrics/src/utils/Lyrics/Applyer/Credits/ApplyLyricsCredits.ts
  function MarkLastLineSide(container, opposite, rtl) {
    container.classList.toggle("EndsOnOppositeLine", opposite && !rtl);
  }
  function ApplyLyricsCredits(data, LyricsContainer) {
    if (!data?.SongWriters || !LyricsContainer) return;
    const CreditsElement = document.createElement("div");
    CreditsElement.classList.add("Credits");
    CreditsRow(CreditsElement, "Written by", data.SongWriters.join(", "));
    LyricsContainer.appendChild(CreditsElement);
  }
  function ApplySongCredits(data, LyricsContainer) {
    if (!LyricsContainer) return;
    const CreditsElement = document.createElement("div");
    CreditsElement.classList.add("SongCredits");
    ApplyLyricsCredits(data, CreditsElement);
    ApplyLyricsProvider(data, CreditsElement);
    ApplyIsByCommunity(data, CreditsElement);
    ApplyLoadStats(data, CreditsElement);
    if (CreditsElement.querySelector(":scope > .SongInfo")) CreditsElement.classList.add("FromCommunity");
    if (CreditsElement.childElementCount > 0) {
      LyricsContainer.appendChild(CreditsElement);
      PinSongCredits(CreditsElement);
    }
  }

  // upstream/spicy-lyrics/src/utils/Lyrics/LyricsSkeleton.ts
  var DEFAULT_LABEL = "Loading Lyrics";
  var LINE_WIDTHS = [74, 58, 86, 49, 68, 81, 55, 72, 63, 84, 52, 77, 66, 88, 57, 70];
  var SkeletonMarkup = `
  <div class="LyricsSkeleton">
    <div class="SkeletonLines" aria-hidden="true">
      ${LINE_WIDTHS.map((w, i) => `<div class="SkeletonLine" style="width: ${w}%; --i: ${i}"></div>`).join("")}
    </div>
    <div class="SkeletonStatus" role="status" aria-live="polite">
      <span class="SkeletonLabel">${DEFAULT_LABEL}</span><span class="SkeletonDots" aria-hidden="true"><i></i><i></i><i></i></span>
    </div>
  </div>`;
  var getSkeleton = () => PageContainer?.querySelector(".LyricsContainer .LyricsSkeleton") ?? null;
  function HideLyricsSkeleton() {
    getSkeleton()?.classList.remove("active");
  }

  // upstream/spicy-lyrics/src/utils/Lyrics/Applyer/OnApply.ts
  var EventPrefix = "lyrics:";
  var EmitNotApplyed = () => {
    Global_default.Event.evoke(`${EventPrefix}not-apply`, null);
  };
  var EmitApply = (Type, Content) => {
    PageContainer?.querySelector(
      ".LyricsContainer .LyricsContent"
    )?.classList.remove("HiddenTransitioned");
    HideLyricsSkeleton();
    Global_default.Event.evoke(`${EventPrefix}apply`, { Type, Content });
  };

  // upstream/spicy-lyrics/src/utils/Addons.ts
  var ArabicPersianRegex = /[\u0600-\u06FF]/;

  // upstream/spicy-lyrics/src/utils/Lyrics/Applyer/Utils/Emphasize.ts
  var getSubstractions = () => ({
    StartTime: isBloomRenderer() ? -21 : 0,
    EndTime: isBloomRenderer() ? -40 : 250
  });
  var RefreshedEmphasisTrimMs = 0;
  var RefreshedEmphasisMinShare = 0.5;
  function letterTimes(count, start2, end, lead, parts) {
    const spread = (n, from, to) => Array.from({ length: n }, (_, i) => [from + i * (to - from) / n, from + (i + 1) * (to - from) / n]);
    if (!parts) return spread(count, start2, end);
    const sungStart = ConvertTime(lead.StartTime);
    const scale = (end - start2) / Math.max(1, ConvertTime(lead.EndTime) - sungStart);
    const times = [];
    let cursor = start2;
    parts.forEach((part, i) => {
      const next = parts[i + 1];
      const partEnd = next ? Math.min(end, Math.max(cursor, start2 + (ConvertTime(next.StartTime) - sungStart) * scale)) : end;
      times.push(...spread(part.Letters, cursor, partEnd));
      cursor = partEnd;
    });
    return times;
  }
  function createFlameGroup(startTime, endTime) {
    const s = getSubstractions();
    return {
      Letters: [],
      StartTime: ConvertTime(startTime) - s.StartTime,
      EndTime: ConvertTime(endTime) - s.EndTime
    };
  }
  function Emphasize(letters, applyTo, lead, isBgWord = false, parts, flameGroup = null) {
    const Substractions = getSubstractions();
    const StartTime = ConvertTime(lead.StartTime) - Substractions.StartTime;
    let EndTime = ConvertTime(lead.EndTime) - Substractions.EndTime;
    const refreshed = isBloomRenderer();
    if (refreshed) {
      const sung = EndTime - StartTime;
      EndTime = StartTime + Math.max(sung - RefreshedEmphasisTrimMs, sung * RefreshedEmphasisMinShare);
    }
    const totalDuration = EndTime - StartTime;
    const times = letterTimes(letters.length, StartTime, EndTime, lead, parts);
    const word = applyTo;
    const Letters = [];
    const FlameOffset = flameGroup?.Letters.length ?? 0;
    letters.forEach((letter, index) => {
      const letterElem = document.createElement("span");
      letterElem.textContent = letter;
      letterElem.classList.add("letter");
      letterElem.classList.add("Emphasis");
      if (letter.trim().length === 0) {
        letterElem.classList.add("SpaceLetter");
      }
      const isLastLetter = index === letters.length - 1;
      const [letterStartTime, letterEndTime] = times[index];
      const letterDuration = letterEndTime - letterStartTime;
      if (isLastLetter) {
        letterElem.classList.add("LastLetterInWord");
      }
      if (ArabicPersianRegex.test(lead.Text)) {
        word.setAttribute("font", "Vazirmatn");
      }
      const mcont2 = isBgWord ? {
        BGLetter: true
      } : {};
      Letters.push({
        HTMLElement: letterElem,
        StartTime: letterStartTime,
        EndTime: letterEndTime,
        TotalTime: letterDuration,
        Emphasis: true,
        ...mcont2
      });
      if (!isBloomRenderer()) {
        letterElem.style.setProperty("--gradient-position", `-20%`);
      }
      letterElem.style.setProperty("--text-shadow-opacity", `0%`);
      letterElem.style.setProperty("--text-shadow-blur-radius", `4px`);
      if (!refreshed) {
        letterElem.style.scale = IdleEmphasisLyricsScale.toString();
        letterElem.style.transform = `translateY(calc(var(--DefaultLyricsSize) * 0.02))`;
      }
      word.appendChild(letterElem);
    });
    word.classList.add("letterGroup");
    flameGroup?.Letters.push(...Letters);
    const mcont = isBgWord ? {
      BGWord: true
    } : {};
    if (CurrentLineLyricsObject >= 0 && LyricsObject.Types.Syllable.Lines?.[CurrentLineLyricsObject].Syllables) {
      LyricsObject.Types.Syllable.Lines[CurrentLineLyricsObject].Syllables.Lead.push({
        HTMLElement: word,
        StartTime,
        EndTime,
        TotalTime: totalDuration,
        LetterGroup: true,
        Letters,
        ...parts ? { Paced: true } : {},
        ...flameGroup ? { FlameGroup: flameGroup, FlameOffset } : {},
        ...mcont
      });
    } else {
      console.warn(
        "Cannot add letter group: CurrentLineLyricsObject is invalid or Syllables.Lead doesn't exist"
      );
    }
  }

  // upstream/spicy-lyrics/src/utils/Lyrics/Applyer/Utils/IsLetterCapable.ts
  var MinDuration = 1e3;
  var Spring2 = (letterLength, totalDuration) => {
    return totalDuration >= MinDuration;
  };
  var RefreshedMaxLetters = 7;
  var RefreshedMinLetters = 2;
  var Bloom = (letterLength, totalDuration, isBackground) => {
    if (isBackground) return false;
    return letterLength >= RefreshedMinLetters && letterLength <= RefreshedMaxLetters && totalDuration >= MinDuration;
  };
  function MinLetterCapableDuration() {
    return MinDuration;
  }
  function IsLetterCapable(letterLength, totalDuration, isBackground = false) {
    return isBloomRenderer() ? Bloom(letterLength, totalDuration, isBackground) : Spring2(letterLength, totalDuration);
  }

  // upstream/spicy-lyrics/src/utils/Lyrics/Applyer/Utils/JoinSplitWords.ts
  var MaxJoinGapMs = 100;
  var MaxPaceRatio = 3;
  var HasSpace = (text) => text !== void 0 && /\s/.test(text);
  var StartsNewWord = (prev, next) => /[-‐-―/]$/.test(prev.Text) || /^[-‐-―/]/.test(next.Text);
  var UnspacedScript = /[\p{scx=Han}\p{scx=Hiragana}\p{scx=Katakana}\p{scx=Thai}\p{scx=Lao}\p{scx=Khmer}\p{scx=Myanmar}]/u;
  function paceIsEven(run2) {
    const duration = ConvertTime(run2[run2.length - 1].EndTime) - ConvertTime(run2[0].StartTime);
    const chars = run2.reduce((sum, part) => sum + part.Text.length, 0);
    if (duration <= 0 || chars === 0) return false;
    return run2.every((part) => {
      const timeShare = (ConvertTime(part.EndTime) - ConvertTime(part.StartTime)) / duration;
      const charShare = part.Text.length / chars;
      return timeShare >= charShare / MaxPaceRatio && timeShare <= charShare * MaxPaceRatio;
    });
  }
  function isOneWord(run2) {
    if (!run2.every((part) => HasLyricsText(part.Text) && !HasSpace(part.Text) && !HasSpace(part.TransliteratedText))) {
      return false;
    }
    return !run2.some((part) => UnspacedScript.test(part.Text));
  }
  function isSungSteadily(run2) {
    for (let i = 1; i < run2.length; i++) {
      if (ConvertTime(run2[i].StartTime) - ConvertTime(run2[i - 1].EndTime) > MaxJoinGapMs) return false;
    }
    return paceIsEven(run2);
  }
  function join(run2) {
    const first = run2[0];
    const last = run2[run2.length - 1];
    const hasRomanization2 = run2.some((part) => part.TransliteratedText !== void 0);
    return {
      ...first,
      Text: run2.map((part) => part.Text).join(""),
      ...hasRomanization2 ? { TransliteratedText: run2.map((part) => part.TransliteratedText ?? part.Text).join("") } : {},
      EndTime: Math.max(...run2.map((part) => part.EndTime)),
      IsPartOfWord: last.IsPartOfWord,
      Parts: run2,
      // Set from the last part even when it's undefined, so the first part's
      // value, which says the word goes on, doesn't survive the spread.
      TransliteratedIsPartOfWord: last.TransliteratedIsPartOfWord
    };
  }
  function JoinSplitWords(syllables, mode, keepJoined = () => true) {
    const joined = [];
    for (let i = 0; i < syllables.length; i++) {
      let end = i;
      while (syllables[end].IsPartOfWord && end + 1 < syllables.length && !StartsNewWord(syllables[end], syllables[end + 1])) {
        end++;
      }
      const run2 = syllables.slice(i, end + 1);
      const word = run2.length > 1 && isOneWord(run2) && (mode !== "steady" || isSungSteadily(run2)) ? join(run2) : null;
      if (word && (mode !== "held" || keepJoined(word))) {
        joined.push(word);
      } else {
        joined.push(...run2);
      }
      i = end;
    }
    return joined;
  }

  // upstream/spicy-lyrics/src/utils/Lyrics/Applyer/Utils/SplitLetters.ts
  var segmenter = typeof Intl !== "undefined" && "Segmenter" in Intl ? new Intl.Segmenter(void 0, { granularity: "grapheme" }) : null;
  var JoinsNextRegex = /[्্੍્୍்్್്්္្‍]$/;
  function SplitLetters(text) {
    const graphemes = segmenter ? Array.from(segmenter.segment(text), (s) => s.segment) : Array.from(text);
    const letters = [];
    for (const grapheme of graphemes) {
      const last = letters.length - 1;
      if (last >= 0 && JoinsNextRegex.test(letters[last]) && grapheme.trim().length > 0) {
        letters[last] += grapheme;
      } else {
        letters.push(grapheme);
      }
    }
    return letters;
  }

  // upstream/spicy-lyrics/src/utils/Lyrics/Applyer/Synced/Syllable.ts
  var syllableLogger = new Logger_default("Syllable Lyrics");
  var renderableSyllables = (syllables, useRomanized) => {
    const words = useRomanized ? syllables.map(
      (s) => s.TransliteratedIsPartOfWord === void 0 ? s : { ...s, IsPartOfWord: s.TransliteratedIsPartOfWord }
    ) : syllables;
    const merge = $syllableMerge.get();
    const parts = merge === "off" ? words : JoinSplitWords(words, merge, (word) => splitLetters(word, useRomanized) !== null);
    return parts.filter(HasRenderableText);
  };
  function splitLetters(syllable, useRomanized) {
    const duration = ConvertTime(syllable.EndTime) - ConvertTime(syllable.StartTime);
    if (duration < MinLetterCapableDuration()) return null;
    const text = StripZeroWidth(PickDisplayText(syllable, useRomanized));
    const letters = SplitLetters(text);
    return letters.length > 0 && IsLetterCapable(letters.length, duration) && !isRtl_default(text) ? letters : null;
  }
  function pacedParts(syllable, useRomanized, letterCount) {
    if (!syllable.Parts || !$syllablePace.get()) return void 0;
    const parts = syllable.Parts.map((part) => ({
      StartTime: part.StartTime,
      Letters: SplitLetters(StripZeroWidth(PickDisplayText(part, useRomanized))).length
    }));
    return parts.reduce((sum, part) => sum + part.Letters, 0) === letterCount ? parts : void 0;
  }
  function planWords(parts, UseRomanized, isBackground) {
    const texts = parts.map((part) => StripZeroWidth(PickDisplayText(part, UseRomanized)));
    const durations = parts.map((part) => ConvertTime(part.EndTime) - ConvertTime(part.StartTime));
    const lettersOf = (i, duration) => duration >= MinLetterCapableDuration() ? SplitLetters(texts[i]) : [];
    const plans = [];
    for (let i = 0; i < parts.length; i++) {
      let end = i;
      if (isBloomRenderer()) {
        while (PickPartOfWord(parts[end], UseRomanized) && end + 1 < parts.length) end++;
      }
      if (end === i) {
        const letters2 = lettersOf(i, durations[i]);
        plans.push({
          Letters: letters2,
          Split: letters2.length > 0 && IsLetterCapable(letters2.length, durations[i], isBackground) && !isRtl_default(texts[i]),
          WordLetters: letters2.length || SplitLetters(texts[i]).length,
          Group: null
        });
        continue;
      }
      const duration = ConvertTime(parts[end].EndTime) - ConvertTime(parts[i].StartTime);
      const letters = parts.slice(i, end + 1).map((_, k) => lettersOf(i + k, duration));
      const total = letters.reduce((sum, l) => sum + l.length, 0);
      const split = total > 0 && IsLetterCapable(total, duration, isBackground) && !texts.slice(i, end + 1).some((text) => isRtl_default(text));
      const group = split ? createFlameGroup(parts[i].StartTime, parts[end].EndTime) : null;
      for (let k = 0; k <= end - i; k++) {
        plans.push({
          Letters: letters[k],
          Split: split && letters[k].length > 0,
          WordLetters: total || texts.slice(i, end + 1).join("").length,
          Group: group
        });
      }
      i = end;
    }
    return plans;
  }
  var tagWordLetters = (count) => {
    const lead = LyricsObject.Types.Syllable.Lines[CurrentLineLyricsObject]?.Syllables?.Lead;
    const entry = lead?.[lead.length - 1];
    if (entry) entry.WordLetters = count;
  };
  function ApplySyllableLyrics(data, UseRomanized = false) {
    if (!$lyricsContainerExists.get()) return;
    const UnderLine = RomanizeUnderLine();
    const ShowRomanized = UseRomanized && !UnderLine;
    EmitNotApplyed();
    DestroyAllLyricsContainers();
    const LyricsContainerParent = PageContainer?.querySelector(
      ".LyricsContainer .LyricsContent"
    );
    const LyricsContainerInstance = CreateLyricsContainer();
    const LyricsContainer = LyricsContainerInstance.Container;
    if (!LyricsContainer) {
      syllableLogger.error("LyricsContainer not found");
      return;
    }
    const content = RemoveEmptyLyricsLines(data.Content);
    const hasOppositeAligned = content.some((item) => item.OppositeAligned === true);
    LyricsContainer.classList.toggle("HasDuetLines", hasOppositeAligned);
    const hasRtlLines = content.some(
      (line) => line.Lead.Syllables.some((syllable) => isRtl_default(syllable.Text)) || line.Background?.some((bg) => bg.Syllables.some((syllable) => isRtl_default(syllable.Text))) === true
    );
    LyricsContainer.classList.toggle("HasRtlLines", hasRtlLines);
    const lastLine2 = content[content.length - 1];
    MarkLastLineSide(
      LyricsContainer,
      !!lastLine2?.OppositeAligned,
      !!lastLine2?.Lead.Syllables.some((syllable) => isRtl_default(syllable.Text))
    );
    LyricsContainer.setAttribute("data-lyrics-type", "Syllable");
    ClearLyricsContentArrays();
    ClearScrollSimplebar();
    ClearLyricsPageContainer();
    const virtualContainer = document.createElement("div");
    virtualContainer.classList.add("VirtualLyricsContainer");
    LyricsContainer.appendChild(virtualContainer);
    const lineElements = [];
    if (data.StartTime >= getLyricsBetweenShow()) {
      const musicalLine = document.createElement("div");
      musicalLine.classList.add("line");
      musicalLine.classList.add("musical-line");
      LyricsObject.Types.Syllable.Lines.push({
        HTMLElement: musicalLine,
        StartTime: 0,
        EndTime: ConvertTime(data.StartTime),
        TotalTime: ConvertTime(data.StartTime),
        DotLine: true
      });
      SetWordArrayInCurentLine();
      if (content[0]?.OppositeAligned) {
        musicalLine.classList.add("OppositeAligned");
      }
      const dotGroup = document.createElement("div");
      dotGroup.classList.add("dotGroup");
      const musicalDots1 = document.createElement("span");
      const musicalDots2 = document.createElement("span");
      const musicalDots3 = document.createElement("span");
      const totalTime = ConvertTime(data.StartTime);
      const baseDotTime = totalTime / 3;
      const dotPadding = getInterludeTimePadding() / 3;
      const dot1EndTime = Math.max(0, baseDotTime + dotPadding);
      const dot2EndTime = Math.max(dot1EndTime, baseDotTime * 2 + dotPadding * 2);
      const dot3EndTime = Math.max(dot2EndTime, totalTime + getInterludeTimePadding());
      musicalDots1.classList.add("word");
      musicalDots1.classList.add("dot");
      musicalDots1.textContent = "\u2022";
      if (LyricsObject.Types.Syllable.Lines[CurrentLineLyricsObject]?.Syllables?.Lead) {
        LyricsObject.Types.Syllable.Lines[CurrentLineLyricsObject].Syllables?.Lead.push({
          HTMLElement: musicalDots1,
          StartTime: 0,
          EndTime: dot1EndTime,
          TotalTime: dot1EndTime,
          Dot: true
        });
      } else {
        console.warn("Syllables.Lead is undefined for CurrentLineLyricsObject");
      }
      musicalDots2.classList.add("word");
      musicalDots2.classList.add("dot");
      musicalDots2.textContent = "\u2022";
      if (LyricsObject.Types.Syllable.Lines[CurrentLineLyricsObject]?.Syllables?.Lead) {
        LyricsObject.Types.Syllable.Lines[CurrentLineLyricsObject].Syllables?.Lead.push({
          HTMLElement: musicalDots2,
          StartTime: dot1EndTime,
          EndTime: dot2EndTime,
          TotalTime: dot2EndTime - dot1EndTime,
          Dot: true
        });
      } else {
        console.warn("Syllables.Lead is undefined for CurrentLineLyricsObject");
      }
      musicalDots3.classList.add("word");
      musicalDots3.classList.add("dot");
      musicalDots3.textContent = "\u2022";
      if (LyricsObject.Types.Syllable.Lines[CurrentLineLyricsObject]?.Syllables?.Lead) {
        LyricsObject.Types.Syllable.Lines[CurrentLineLyricsObject].Syllables?.Lead.push({
          HTMLElement: musicalDots3,
          StartTime: dot2EndTime,
          EndTime: dot3EndTime,
          TotalTime: dot3EndTime - dot2EndTime,
          Dot: true
        });
      } else {
        console.warn("Syllables.Lead is undefined for CurrentLineLyricsObject");
      }
      dotGroup.appendChild(musicalDots1);
      dotGroup.appendChild(musicalDots2);
      dotGroup.appendChild(musicalDots3);
      musicalLine.appendChild(dotGroup);
      lineElements.push(musicalLine);
    }
    content.forEach((line, index, arr) => {
      const lineElem = document.createElement("div");
      lineElem.classList.add("line");
      const nextLineStartTime = arr[index + 1]?.Lead.StartTime ?? 0;
      const lineEndTimeAndNextLineStartTimeDistance = nextLineStartTime !== 0 ? nextLineStartTime - line.Lead.EndTime : 0;
      const lineEndTime = $minimalLyricsMode.get() || isBloomRenderer() ? nextLineStartTime === 0 ? line.Lead.EndTime : lineEndTimeAndNextLineStartTimeDistance < getLyricsBetweenShow() && nextLineStartTime > line.Lead.EndTime ? nextLineStartTime : line.Lead.EndTime : line.Lead.EndTime;
      LyricsObject.Types.Syllable.Lines.push({
        HTMLElement: lineElem,
        StartTime: ConvertTime(line.Lead.StartTime),
        EndTime: ConvertTime(lineEndTime),
        TotalTime: ConvertTime(lineEndTime) - ConvertTime(line.Lead.StartTime),
        LeadEndTime: ConvertTime(line.Lead.EndTime)
      });
      SetWordArrayInCurentLine();
      if (line.OppositeAligned) {
        lineElem.classList.add("OppositeAligned");
      }
      lineElements.push(lineElem);
      let currentWordGroup = null;
      const leadParts = renderableSyllables(line.Lead.Syllables, ShowRomanized);
      const leadPlans = planWords(leadParts, ShowRomanized, false);
      leadParts.forEach((lead, iL, aL) => {
        let word = document.createElement("span");
        const leadPartOfWord = PickPartOfWord(lead, ShowRomanized);
        if (isRtl_default(lead.Text) && !lineElem.classList.contains("rtl")) {
          lineElem.classList.add("rtl");
        }
        const totalDuration = ConvertTime(lead.EndTime) - ConvertTime(lead.StartTime);
        const leadRenderText = StripZeroWidth(
          PickDisplayText(lead, ShowRomanized)
        );
        const plan = leadPlans[iL];
        const letters = plan.Letters;
        if (plan.Split) {
          word = document.createElement("div");
          Emphasize(letters, word, lead, false, pacedParts(lead, ShowRomanized, letters.length), plan.Group);
          tagWordLetters(plan.WordLetters);
          iL === aL.length - 1 ? word.classList.add("LastWordInLine") : leadPartOfWord ? word.classList.add("PartOfWord") : null;
          if (!isBloomRenderer()) {
            word.style.setProperty("--text-shadow-opacity", `0%`);
            word.style.setProperty("--text-shadow-blur-radius", `4px`);
            word.style.scale = IdleEmphasisLyricsScale.toString();
            word.style.transform = `translateY(calc(var(--DefaultLyricsSize) * 0.02))`;
          }
        } else {
          word.textContent = leadRenderText;
          if (!isBloomRenderer()) {
            word.style.setProperty("--gradient-position", `-20%`);
            word.style.setProperty("--text-shadow-opacity", `0%`);
            word.style.setProperty("--text-shadow-blur-radius", `4px`);
            word.style.scale = IdleLyricsScale.toString();
            word.style.transform = `translateY(calc(var(--DefaultLyricsSize) * 0.01))`;
          }
          word.classList.add("word");
          iL === aL.length - 1 ? word.classList.add("LastWordInLine") : leadPartOfWord ? word.classList.add("PartOfWord") : null;
          if (LyricsObject.Types.Syllable.Lines[CurrentLineLyricsObject]?.Syllables?.Lead) {
            LyricsObject.Types.Syllable.Lines[CurrentLineLyricsObject].Syllables?.Lead.push({
              HTMLElement: word,
              StartTime: ConvertTime(lead.StartTime),
              EndTime: ConvertTime(lead.EndTime),
              TotalTime: totalDuration
            });
            tagWordLetters(plan.WordLetters);
          } else {
            console.warn("Syllables.Lead is undefined for CurrentLineLyricsObject");
          }
        }
        const prevPartOfWord = iL > 0 && PickPartOfWord(aL[iL - 1], ShowRomanized);
        if (leadPartOfWord || prevPartOfWord && currentWordGroup) {
          if (!currentWordGroup) {
            const group = document.createElement("span");
            group.classList.add("word-group");
            lineElem.appendChild(group);
            currentWordGroup = group;
          }
          currentWordGroup.appendChild(word);
          if (!leadPartOfWord && prevPartOfWord) {
            currentWordGroup = null;
          }
        } else {
          currentWordGroup = null;
          lineElem.appendChild(word);
        }
      });
      const backgrounds = line.Background?.filter((bg) => !IsEmptySyllableGroup(bg)) ?? [];
      if (UnderLine) {
        AppendSyllableRomanization(lineElem, line.Lead.Syllables, backgrounds.length > 0);
      }
      if (line.Background) {
        line.Background.filter((bg) => !IsEmptySyllableGroup(bg)).forEach((bg) => {
          const lineE = document.createElement("div");
          lineE.classList.add("line", "bg-line");
          LyricsObject.Types.Syllable.Lines.push({
            HTMLElement: lineE,
            StartTime: ConvertTime(bg.StartTime),
            EndTime: ConvertTime(bg.EndTime),
            TotalTime: ConvertTime(bg.EndTime) - ConvertTime(bg.StartTime),
            BGLine: true
          });
          SetWordArrayInCurentLine();
          if (line.OppositeAligned) {
            lineE.classList.add("OppositeAligned");
          }
          lineElements.push(lineE);
          let currentBGWordGroup = null;
          const bgParts = renderableSyllables(bg.Syllables, ShowRomanized);
          const bgPlans = planWords(bgParts, ShowRomanized, true);
          bgParts.forEach((bw, bI, bA) => {
            let bwE = document.createElement("span");
            const bgPartOfWord = PickPartOfWord(bw, ShowRomanized);
            if (isRtl_default(bw.Text) && !lineE.classList.contains("rtl")) {
              lineE.classList.add("rtl");
            }
            const bgRenderText = StripZeroWidth(
              PickDisplayText(bw, ShowRomanized)
            );
            const plan = bgPlans[bI];
            if (plan.Split) {
              bwE = document.createElement("div");
              Emphasize(plan.Letters, bwE, bw, true, pacedParts(bw, ShowRomanized, plan.Letters.length), plan.Group);
              tagWordLetters(plan.WordLetters);
              bI === bA.length - 1 ? bwE.classList.add("LastWordInLine") : bgPartOfWord ? bwE.classList.add("PartOfWord") : null;
              if (!isBloomRenderer()) {
                bwE.style.setProperty("--text-shadow-opacity", `0%`);
                bwE.style.setProperty("--text-shadow-blur-radius", `4px`);
                bwE.style.scale = IdleEmphasisLyricsScale.toString();
                bwE.style.transform = `translateY(calc(var(--font-size) * 0.02))`;
              }
            } else {
              bwE.textContent = bgRenderText;
              if (!isBloomRenderer()) {
                bwE.style.setProperty("--gradient-position", `0%`);
                bwE.style.setProperty("--text-shadow-opacity", `0%`);
                bwE.style.setProperty("--text-shadow-blur-radius", `4px`);
                bwE.style.scale = IdleLyricsScale.toString();
                bwE.style.transform = `translateY(calc(var(--font-size) * 0.01))`;
              }
              if (LyricsObject.Types.Syllable.Lines[CurrentLineLyricsObject]?.Syllables?.Lead) {
                LyricsObject.Types.Syllable.Lines[CurrentLineLyricsObject].Syllables?.Lead.push({
                  HTMLElement: bwE,
                  StartTime: ConvertTime(bw.StartTime),
                  EndTime: ConvertTime(bw.EndTime),
                  TotalTime: ConvertTime(bw.EndTime) - ConvertTime(bw.StartTime),
                  BGWord: true
                });
                tagWordLetters(plan.WordLetters);
              } else {
                console.warn("Syllables.Lead is undefined for CurrentLineLyricsObject");
              }
              bwE.classList.add("bg-word");
              bwE.classList.add("word");
              bI === bA.length - 1 ? bwE.classList.add("LastWordInLine") : bgPartOfWord ? bwE.classList.add("PartOfWord") : null;
            }
            const prevBGPartOfWord = bI > 0 && PickPartOfWord(bA[bI - 1], ShowRomanized);
            if (bgPartOfWord || prevBGPartOfWord && currentBGWordGroup) {
              if (!currentBGWordGroup) {
                const group = document.createElement("span");
                group.classList.add("word-group");
                lineE.appendChild(group);
                currentBGWordGroup = group;
              }
              currentBGWordGroup.appendChild(bwE);
              if (!bgPartOfWord && prevBGPartOfWord) {
                currentBGWordGroup = null;
              }
            } else {
              currentBGWordGroup = null;
              lineE.appendChild(bwE);
            }
          });
          if (UnderLine) AppendSyllableRomanization(lineE, bg.Syllables);
        });
      }
      if (arr[index + 1] && arr[index + 1].Lead.StartTime - line.Lead.EndTime >= getLyricsBetweenShow()) {
        const musicalLine = document.createElement("div");
        musicalLine.classList.add("line");
        musicalLine.classList.add("musical-line");
        LyricsObject.Types.Syllable.Lines.push({
          HTMLElement: musicalLine,
          StartTime: ConvertTime(line.Lead.EndTime),
          EndTime: ConvertTime(arr[index + 1].Lead.StartTime),
          TotalTime: ConvertTime(arr[index + 1].Lead.StartTime) - ConvertTime(line.Lead.EndTime),
          DotLine: true
        });
        SetWordArrayInCurentLine();
        if (arr[index + 1].OppositeAligned) {
          musicalLine.classList.add("OppositeAligned");
        }
        const dotGroup = document.createElement("div");
        dotGroup.classList.add("dotGroup");
        const musicalDots1 = document.createElement("span");
        const musicalDots2 = document.createElement("span");
        const musicalDots3 = document.createElement("span");
        const gapStartTime = ConvertTime(line.Lead.EndTime);
        const totalTime = ConvertTime(arr[index + 1].Lead.StartTime) - gapStartTime;
        const baseDotTime = totalTime / 3;
        const dotPadding = getInterludeTimePadding() / 3;
        const dot1EndTime = Math.max(gapStartTime, gapStartTime + baseDotTime + dotPadding);
        const dot2EndTime = Math.max(dot1EndTime, gapStartTime + baseDotTime * 2 + dotPadding * 2);
        const dot3EndTime = Math.max(dot2EndTime, gapStartTime + totalTime + getInterludeTimePadding());
        musicalDots1.classList.add("word");
        musicalDots1.classList.add("dot");
        musicalDots1.textContent = "\u2022";
        if (LyricsObject.Types.Syllable.Lines[CurrentLineLyricsObject]?.Syllables?.Lead) {
          LyricsObject.Types.Syllable.Lines[CurrentLineLyricsObject].Syllables?.Lead.push({
            HTMLElement: musicalDots1,
            StartTime: gapStartTime,
            EndTime: dot1EndTime,
            TotalTime: dot1EndTime - gapStartTime,
            Dot: true
          });
        } else {
          console.warn("Syllables.Lead is undefined for CurrentLineLyricsObject");
        }
        musicalDots2.classList.add("word");
        musicalDots2.classList.add("dot");
        musicalDots2.textContent = "\u2022";
        if (LyricsObject.Types.Syllable.Lines[CurrentLineLyricsObject]?.Syllables?.Lead) {
          LyricsObject.Types.Syllable.Lines[CurrentLineLyricsObject].Syllables?.Lead.push({
            HTMLElement: musicalDots2,
            StartTime: dot1EndTime,
            EndTime: dot2EndTime,
            TotalTime: dot2EndTime - dot1EndTime,
            Dot: true
          });
        } else {
          console.warn("Syllables.Lead is undefined for CurrentLineLyricsObject");
        }
        musicalDots3.classList.add("word");
        musicalDots3.classList.add("dot");
        musicalDots3.textContent = "\u2022";
        if (LyricsObject.Types.Syllable.Lines[CurrentLineLyricsObject]?.Syllables?.Lead) {
          LyricsObject.Types.Syllable.Lines[CurrentLineLyricsObject].Syllables?.Lead.push({
            HTMLElement: musicalDots3,
            StartTime: dot2EndTime,
            EndTime: dot3EndTime,
            TotalTime: dot3EndTime - dot2EndTime,
            Dot: true
          });
        } else {
          console.warn("Syllables.Lead is undefined for CurrentLineLyricsObject");
        }
        dotGroup.appendChild(musicalDots1);
        dotGroup.appendChild(musicalDots2);
        dotGroup.appendChild(musicalDots3);
        musicalLine.appendChild(dotGroup);
        lineElements.push(musicalLine);
      }
    });
    ApplySongCredits(data, LyricsContainer);
    if (LyricsContainerParent) {
      LyricsContainerInstance.Append(LyricsContainerParent);
    }
    if (ScrollSimplebar) RecalculateScrollSimplebar();
    else MountScrollSimplebar();
    const scrollEl = ScrollSimplebar?.getScrollElement();
    if (scrollEl) initLyricsVirtualizer(scrollEl, virtualContainer, lineElements);
    const LyricsStylingContainer = PageContainer?.querySelector(
      ".LyricsContainer .LyricsContent .simplebar-content"
    );
    if (LyricsStylingContainer) {
      removeAllStyles(LyricsStylingContainer);
      if (data.classes) {
        LyricsStylingContainer.className = data.classes;
      }
      if (data.styles) {
        applyStyles(LyricsStylingContainer, data.styles);
      }
    } else {
      console.warn("LyricsStylingContainer not found");
    }
    EmitApply(data.Type, content);
    setRomanizedStatus(UseRomanized);
  }

  // upstream/spicy-lyrics/src/utils/Lyrics/Applyer/Synced/Line.ts
  var lineLogger = new Logger_default("Line Lyrics");
  function ApplyLineLyrics(data, UseRomanized = false) {
    if (!$lyricsContainerExists.get()) return;
    const UnderLine = RomanizeUnderLine();
    const ShowRomanized = UseRomanized && !UnderLine;
    EmitNotApplyed();
    DestroyAllLyricsContainers();
    const LyricsContainerParent = PageContainer?.querySelector(
      ".LyricsContainer .LyricsContent"
    );
    const LyricsContainerInstance = CreateLyricsContainer();
    const LyricsContainer = LyricsContainerInstance.Container;
    if (!LyricsContainer) {
      lineLogger.error("LyricsContainer not found");
      return;
    }
    const content = RemoveEmptyLyricsLines(data.Content);
    const hasOppositeAligned = content.some((item) => item.OppositeAligned === true);
    LyricsContainer.classList.toggle("HasDuetLines", hasOppositeAligned);
    const hasRtlLines = content.some((line) => isRtl_default(line.Text));
    LyricsContainer.classList.toggle("HasRtlLines", hasRtlLines);
    const lastLine2 = content[content.length - 1];
    MarkLastLineSide(LyricsContainer, !!lastLine2?.OppositeAligned, !!lastLine2 && isRtl_default(lastLine2.Text));
    LyricsContainer.setAttribute("data-lyrics-type", "Line");
    ClearLyricsContentArrays();
    ClearScrollSimplebar();
    ClearLyricsPageContainer();
    const virtualContainer = document.createElement("div");
    virtualContainer.classList.add("VirtualLyricsContainer");
    LyricsContainer.appendChild(virtualContainer);
    const lineElements = [];
    if (data.StartTime >= getLyricsBetweenShow()) {
      const musicalLine = document.createElement("div");
      musicalLine.classList.add("line");
      musicalLine.classList.add("musical-line");
      LyricsObject.Types.Line.Lines.push({
        HTMLElement: musicalLine,
        StartTime: 0,
        EndTime: ConvertTime(data.StartTime),
        TotalTime: ConvertTime(data.StartTime),
        DotLine: true
      });
      SetWordArrayInCurentLine_LINE_SYNCED();
      if (content[0]?.OppositeAligned) {
        musicalLine.classList.add("OppositeAligned");
      }
      const dotGroup = document.createElement("div");
      dotGroup.classList.add("dotGroup");
      const musicalDots1 = document.createElement("span");
      const musicalDots2 = document.createElement("span");
      const musicalDots3 = document.createElement("span");
      const totalTime = ConvertTime(data.StartTime);
      const baseDotTime = totalTime / 3;
      const dotPadding = getInterludeTimePadding() / 3;
      const dot1EndTime = Math.max(0, baseDotTime + dotPadding);
      const dot2EndTime = Math.max(dot1EndTime, baseDotTime * 2 + dotPadding * 2);
      const dot3EndTime = Math.max(dot2EndTime, totalTime + getInterludeTimePadding());
      musicalDots1.classList.add("word");
      musicalDots1.classList.add("dot");
      musicalDots1.textContent = "\u2022";
      if (LyricsObject.Types.Line.Lines[LINE_SYNCED_CurrentLineLyricsObject]?.Syllables?.Lead) {
        LyricsObject.Types.Line.Lines[LINE_SYNCED_CurrentLineLyricsObject].Syllables?.Lead.push({
          HTMLElement: musicalDots1,
          StartTime: 0,
          EndTime: dot1EndTime,
          TotalTime: dot1EndTime,
          Dot: true
        });
      } else {
        console.warn("Syllables.Lead is undefined for LINE_SYNCED_CurrentLineLyricsObject");
      }
      musicalDots2.classList.add("word");
      musicalDots2.classList.add("dot");
      musicalDots2.textContent = "\u2022";
      if (LyricsObject.Types.Line.Lines[LINE_SYNCED_CurrentLineLyricsObject]?.Syllables?.Lead) {
        LyricsObject.Types.Line.Lines[LINE_SYNCED_CurrentLineLyricsObject].Syllables?.Lead.push({
          HTMLElement: musicalDots2,
          StartTime: dot1EndTime,
          EndTime: dot2EndTime,
          TotalTime: dot2EndTime - dot1EndTime,
          Dot: true
        });
      } else {
        console.warn("Syllables.Lead is undefined for LINE_SYNCED_CurrentLineLyricsObject");
      }
      musicalDots3.classList.add("word");
      musicalDots3.classList.add("dot");
      musicalDots3.textContent = "\u2022";
      if (LyricsObject.Types.Line.Lines[LINE_SYNCED_CurrentLineLyricsObject]?.Syllables?.Lead) {
        LyricsObject.Types.Line.Lines[LINE_SYNCED_CurrentLineLyricsObject].Syllables?.Lead.push({
          HTMLElement: musicalDots3,
          StartTime: dot2EndTime,
          EndTime: dot3EndTime,
          TotalTime: dot3EndTime - dot2EndTime,
          Dot: true
        });
      } else {
        console.warn("Syllables.Lead is undefined for LINE_SYNCED_CurrentLineLyricsObject");
      }
      dotGroup.appendChild(musicalDots1);
      dotGroup.appendChild(musicalDots2);
      dotGroup.appendChild(musicalDots3);
      musicalLine.appendChild(dotGroup);
      lineElements.push(musicalLine);
    }
    content.forEach((line, index, arr) => {
      const lineElem = document.createElement("div");
      lineElem.textContent = StripZeroWidth(
        PickDisplayText(line, ShowRomanized)
      );
      lineElem.classList.add("line");
      if (UnderLine) AppendLineRomanization(lineElem, line);
      if (isRtl_default(line.Text) && !lineElem.classList.contains("rtl")) {
        lineElem.classList.add("rtl");
      }
      const nextLineStartTime = arr[index + 1]?.StartTime ?? 0;
      const lineEndTimeAndNextLineStartTimeDistance = nextLineStartTime !== 0 ? nextLineStartTime - line.EndTime : 0;
      const lineEndTime = isBloomRenderer() ? nextLineStartTime === 0 ? line.EndTime : lineEndTimeAndNextLineStartTimeDistance < getLyricsBetweenShow() && nextLineStartTime > line.EndTime ? nextLineStartTime : line.EndTime : line.EndTime;
      LyricsObject.Types.Line.Lines.push({
        HTMLElement: lineElem,
        StartTime: ConvertTime(line.StartTime),
        EndTime: ConvertTime(lineEndTime),
        TotalTime: ConvertTime(lineEndTime) - ConvertTime(line.StartTime),
        LeadEndTime: ConvertTime(line.EndTime)
      });
      if (line.OppositeAligned) {
        lineElem.classList.add("OppositeAligned");
      }
      lineElements.push(lineElem);
      if (arr[index + 1] && arr[index + 1].StartTime - line.EndTime >= getLyricsBetweenShow()) {
        const musicalLine = document.createElement("div");
        musicalLine.classList.add("line");
        musicalLine.classList.add("musical-line");
        LyricsObject.Types.Line.Lines.push({
          HTMLElement: musicalLine,
          StartTime: ConvertTime(line.EndTime),
          EndTime: ConvertTime(arr[index + 1].StartTime),
          TotalTime: ConvertTime(arr[index + 1].StartTime) - ConvertTime(line.EndTime),
          DotLine: true
        });
        SetWordArrayInCurentLine_LINE_SYNCED();
        if (arr[index + 1].OppositeAligned) {
          musicalLine.classList.add("OppositeAligned");
        }
        const dotGroup = document.createElement("div");
        dotGroup.classList.add("dotGroup");
        const musicalDots1 = document.createElement("span");
        const musicalDots2 = document.createElement("span");
        const musicalDots3 = document.createElement("span");
        const gapStartTime = ConvertTime(line.EndTime);
        const totalTime = ConvertTime(arr[index + 1].StartTime) - gapStartTime;
        const baseDotTime = totalTime / 3;
        const dotPadding = getInterludeTimePadding() / 3;
        const dot1EndTime = Math.max(gapStartTime, gapStartTime + baseDotTime + dotPadding);
        const dot2EndTime = Math.max(dot1EndTime, gapStartTime + baseDotTime * 2 + dotPadding * 2);
        const dot3EndTime = Math.max(dot2EndTime, gapStartTime + totalTime + getInterludeTimePadding());
        musicalDots1.classList.add("word");
        musicalDots1.classList.add("dot");
        musicalDots1.textContent = "\u2022";
        if (LyricsObject.Types.Line.Lines[LINE_SYNCED_CurrentLineLyricsObject]?.Syllables?.Lead) {
          LyricsObject.Types.Line.Lines[LINE_SYNCED_CurrentLineLyricsObject].Syllables?.Lead.push({
            HTMLElement: musicalDots1,
            StartTime: gapStartTime,
            EndTime: dot1EndTime,
            TotalTime: dot1EndTime - gapStartTime,
            Dot: true
          });
        } else {
          console.warn("Syllables.Lead is undefined for LINE_SYNCED_CurrentLineLyricsObject");
        }
        musicalDots2.classList.add("word");
        musicalDots2.classList.add("dot");
        musicalDots2.textContent = "\u2022";
        LyricsObject.Types.Line.Lines[LINE_SYNCED_CurrentLineLyricsObject].Syllables?.Lead.push({
          HTMLElement: musicalDots2,
          StartTime: dot1EndTime,
          EndTime: dot2EndTime,
          TotalTime: dot2EndTime - dot1EndTime,
          Dot: true
        });
        musicalDots3.classList.add("word");
        musicalDots3.classList.add("dot");
        musicalDots3.textContent = "\u2022";
        LyricsObject.Types.Line.Lines[LINE_SYNCED_CurrentLineLyricsObject].Syllables?.Lead.push({
          HTMLElement: musicalDots3,
          StartTime: dot2EndTime,
          EndTime: dot3EndTime,
          TotalTime: dot3EndTime - dot2EndTime,
          Dot: true
        });
        dotGroup.appendChild(musicalDots1);
        dotGroup.appendChild(musicalDots2);
        dotGroup.appendChild(musicalDots3);
        musicalLine.appendChild(dotGroup);
        lineElements.push(musicalLine);
      }
    });
    ApplySongCredits(data, LyricsContainer);
    if (LyricsContainerParent) {
      LyricsContainerInstance.Append(LyricsContainerParent);
    }
    if (ScrollSimplebar) RecalculateScrollSimplebar();
    else MountScrollSimplebar();
    const scrollEl = ScrollSimplebar?.getScrollElement();
    if (scrollEl) initLyricsVirtualizer(scrollEl, virtualContainer, lineElements);
    const LyricsStylingContainer = PageContainer?.querySelector(
      ".LyricsContainer .LyricsContent .simplebar-content"
    );
    if (LyricsStylingContainer) {
      removeAllStyles(LyricsStylingContainer);
      if (data.classes) {
        LyricsStylingContainer.className = data.classes;
      }
      if (data.styles) {
        applyStyles(LyricsStylingContainer, data.styles);
      }
    } else {
      console.warn("LyricsStylingContainer not found");
    }
    EmitApply(data.Type, content);
    setRomanizedStatus(UseRomanized);
  }

  // upstream/spicy-lyrics/src/utils/Lyrics/Applyer/Static.ts
  var staticLogger = new Logger_default("Static Lyrics");
  function ApplyStaticLyrics(data, UseRomanized = false) {
    if (!$lyricsContainerExists.get()) return;
    const UnderLine = RomanizeUnderLine();
    const ShowRomanized = UseRomanized && !UnderLine;
    EmitNotApplyed();
    DestroyAllLyricsContainers();
    const LyricsContainerParent = PageContainer?.querySelector(
      ".LyricsContainer .LyricsContent"
    );
    const LyricsContainerInstance = CreateLyricsContainer();
    const LyricsContainer = LyricsContainerInstance.Container;
    if (!LyricsContainer) {
      staticLogger.error("Cannot apply static lyrics: LyricsContainer not found");
      return;
    }
    const lines = RemoveEmptyLyricsLines(data.Lines);
    LyricsContainer.classList.remove("HasDuetLines");
    MarkLastLineSide(LyricsContainer, false, false);
    const hasRtlLines = lines.some((line) => isRtl_default(line.Text));
    LyricsContainer.classList.toggle("HasRtlLines", hasRtlLines);
    LyricsContainer.setAttribute("data-lyrics-type", "Static");
    ClearLyricsContentArrays();
    ClearScrollSimplebar();
    ClearLyricsPageContainer();
    const virtualContainer = document.createElement("div");
    virtualContainer.classList.add("VirtualLyricsContainer");
    LyricsContainer.appendChild(virtualContainer);
    const lineElements = [];
    lines.forEach((line) => {
      const lineElem = document.createElement("div");
      lineElem.textContent = StripZeroWidth(
        PickDisplayText(line, ShowRomanized)
      );
      if (isRtl_default(line.Text) && !lineElem.classList.contains("rtl")) {
        lineElem.classList.add("rtl");
      }
      lineElem.classList.add("line");
      lineElem.classList.add("static");
      if (UnderLine) AppendLineRomanization(lineElem, line);
      const staticLine = {
        HTMLElement: lineElem
      };
      LyricsObject.Types.Static.Lines.push(staticLine);
      lineElements.push(lineElem);
    });
    ApplySongCredits(data, LyricsContainer);
    if (LyricsContainerParent) {
      LyricsContainerInstance.Append(LyricsContainerParent);
    }
    if (ScrollSimplebar) {
      RecalculateScrollSimplebar();
    } else {
      MountScrollSimplebar();
    }
    const scrollEl = ScrollSimplebar?.getScrollElement();
    if (scrollEl) initLyricsVirtualizer(scrollEl, virtualContainer, lineElements);
    const LyricsStylingContainer = PageContainer?.querySelector(
      ".LyricsContainer .LyricsContent .simplebar-content"
    );
    if (LyricsStylingContainer) {
      if (data.offline) {
        LyricsStylingContainer.classList.add("offline");
      }
      removeAllStyles(LyricsStylingContainer);
      if (data.classes) {
        LyricsStylingContainer.className = data.classes;
      }
      if (data.styles) {
        applyStyles(LyricsStylingContainer, data.styles);
      }
    }
    EmitApply(data.Type, lines);
    setRomanizedStatus(UseRomanized);
  }

  // standalone/main.ts
  var page = document.getElementById("SpicyLyricsPage");
  var rawLyrics = null;
  var options = {};
  var fullscreen = false;
  var suspended = false;
  var ready = false;
  var messages = {
    "playback-setup": "Connect Spotify to start listening",
    "credentials-invalid": "Check the server credentials file",
    "playback-auth": "Reconnect Spotify playback",
    "playback-rate-limited": "Spotify will reconnect shortly",
    "playback-unavailable": "Reconnecting to Spotify\u2026",
    "lyrics-setup": "Add a web-player token to load lyrics",
    "lyrics-auth": "Refresh your web-player token for lyrics",
    "lyrics-queued": "Spicy Lyrics is preparing this song\u2026",
    "lyrics-rate-limited": "Lyrics will retry shortly\u2026",
    "lyrics-unavailable": "Lyrics are temporarily unavailable",
    "lyrics-format": "Unsupported lyrics response",
    "lyrics-not-found": "No lyrics for this song"
  };
  function clear() {
    $lyricsContainerExists.set(false);
    $currentLyricsType.set("None");
    CleanupScrollEvents();
    DestroyAllLyricsContainers();
    ClearScrollSimplebar();
    ClearLyricsContentArrays();
    CleanUpIsByCommunity();
    page.querySelector(".LyricsContent").replaceChildren();
    ResetLastLine();
  }
  function notice(text) {
    clear();
    const el2 = document.createElement("p");
    el2.className = "CardNotice";
    el2.textContent = text;
    el2.setAttribute("role", "status");
    page.querySelector(".LyricsContent").append(el2);
  }
  function apply() {
    if (!rawLyrics) return;
    clear();
    const data = structuredClone(rawLyrics);
    $currentLyricsData.set(JSON.stringify(rawLyrics));
    $currentLyricsType.set(data.Type);
    $lyricsContainerExists.set(true);
    const romanized = !!options.showTransliteration;
    try {
      if (data.Type === "Syllable") ApplySyllableLyrics(data, romanized);
      else if (data.Type === "Line") ApplyLineLyrics(data, romanized);
      else if (data.Type === "Static") ApplyStaticLyrics(data, romanized);
      else {
        notice(messages["lyrics-format"]);
        return;
      }
      InitializeScrollEvents(ScrollSimplebar);
      if (suspended) $lyricsContainerExists.set(false);
    } catch (error) {
      console.error("Unable to render Spicy Lyrics", error);
      notice(messages["lyrics-format"]);
    }
  }
  function metadata(data) {
    const title = page.querySelector(".SongName span");
    const artist = page.querySelector(".Artists span");
    title.textContent = data.track?.title || "Nothing playing";
    artist.textContent = data.track?.artist || "";
    const cover = page.querySelector(".MediaImageContainer");
    cover.replaceChildren();
    if (data.track?.cover && (/^https:\/\//.test(data.track.cover) || data.track.cover.startsWith(`${location.origin}/preview/`))) {
      const img = document.createElement("img");
      img.src = data.track.cover;
      img.alt = "Album cover";
      img.referrerPolicy = "no-referrer";
      img.onerror = () => img.remove();
      cover.append(img);
      page.style.setProperty("--card-artwork", `url(${JSON.stringify(data.track.cover)})`);
    } else page.style.removeProperty("--card-artwork");
  }
  function layout(vertical) {
    page.classList.toggle("Fullscreen", vertical);
    page.classList.toggle("CardVertical", vertical);
    page.classList.toggle("CardHorizontal", !vertical);
    page.classList.toggle("MediaRight", !vertical && options.mediaPosition === "right");
    requestAnimationFrame(() => {
      ScrollSimplebar?.recalculate();
      ResetLastLine();
    });
  }
  function send(type) {
    window.parent.postMessage({ spotifyCards: true, type }, location.origin);
  }
  async function start() {
    const res = await fetch("../dist/page.html");
    if (!res.ok) throw new Error("Page template unavailable");
    page.innerHTML = await res.text();
    setPage(page);
    page.classList.add("SpicyRenderer", "SpotifyCard");
    page.querySelector(".ViewControls")?.remove();
    notice("Waiting for Spotify\u2026");
    ready = true;
    send("ready");
    requestAnimationFrame(function tick() {
      if (!suspended && rawLyrics) ScrollToActiveLine(ScrollSimplebar);
      requestAnimationFrame(tick);
    });
  }
  window.addEventListener("message", (event) => {
    if (event.source !== window.parent || event.origin !== location.origin || !event.data?.spotifyCards || !ready) return;
    const { type, data } = event.data;
    if (type === "config") {
      options = data || {};
      setOffset(options.lyricsOffset);
      $rendererVisualStyle.set(matchMedia("(prefers-reduced-motion: reduce)").matches ? "bloom" : "spring");
      layout(fullscreen || (options.card || options.layout) === "vertical");
    } else if (type === "playback") {
      const changed = playback?.track?.id !== data.track?.id;
      updatePlayback(data);
      if (changed || !data.track) {
        rawLyrics = null;
        metadata(data);
        notice(data.track ? data.track.lyricsId ? "Finding the words\u2026" : "Lyrics aren\u2019t available for this audio" : "Nothing playing. Put on something you love.");
      }
      page.classList.toggle("Paused", !data.playing);
    } else if (type === "lyrics") {
      if (data.trackId !== playback?.track?.lyricsId) return;
      rawLyrics = data.lyrics?.raw || null;
      if (rawLyrics) apply();
      else notice(messages[data.code] || messages["lyrics-not-found"]);
    } else if (type === "error") {
      const progress2 = SpotifyPlayer.GetPosition() - (Number(options.lyricsOffset) || 0);
      if (playback) updatePlayback({ ...playback, progress: progress2, playing: false });
      if (!rawLyrics) notice(messages[data.code] || messages["playback-unavailable"]);
    } else if (type === "fullscreen") {
      fullscreen = !!data;
      layout(fullscreen || (options.card || options.layout) === "vertical");
    } else if (type === "suspend") {
      suspended = true;
      $lyricsContainerExists.set(false);
    } else if (type === "resume") {
      suspended = false;
      if (rawLyrics) $lyricsContainerExists.set(true);
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && fullscreen) send("toggle-fullscreen");
  });
  start().catch((error) => {
    page.textContent = "Unable to load Spicy Lyrics. Run npm run build.";
    console.error(error);
  });
})();
//# sourceMappingURL=spotifycards.js.map
