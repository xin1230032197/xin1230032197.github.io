"use client";

import { useSyncExternalStore } from "react";

const storageKey = "codex-reading-palette";
const hexColor = /^#[0-9a-f]{6}$/i;
const defaultColor = "#ae86e4";

export const readingPaletteScript = `(function(){
  try {
    var saved = localStorage.getItem('${storageKey}');
    var root = document.documentElement;
    if (saved === 'spectrum') root.dataset.readingPalette = saved;
    if (saved && ${hexColor}.test(saved)) {
      root.style.setProperty('--reading-custom', saved);
      root.dataset.readingPalette = 'custom';
    }
  } catch (e) {}
})();`;

function subscribe(notify: () => void) {
  const observer = new MutationObserver(notify);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-reading-palette", "style"],
  });
  return () => observer.disconnect();
}

function currentPalette() {
  const root = document.documentElement;
  if (root.dataset.readingPalette === "spectrum") return "spectrum";
  if (root.dataset.readingPalette === "custom") {
    const color = root.style.getPropertyValue("--reading-custom");
    if (hexColor.test(color)) return color;
  }
  return "theme";
}

function setPalette(value: string) {
  const root = document.documentElement;
  if (hexColor.test(value)) {
    root.style.setProperty("--reading-custom", value);
    root.dataset.readingPalette = "custom";
  } else {
    root.style.removeProperty("--reading-custom");
    root.dataset.readingPalette = value;
  }
  try {
    localStorage.setItem(storageKey, value);
  } catch {
    /* The choice still applies to the current page. */
  }
}

export function ReadingPalette() {
  const palette = useSyncExternalStore(subscribe, currentPalette, () => "theme");
  const custom = hexColor.test(palette);
  return (
    <details className="reading-palette">
      <summary>正文调色盘</summary>
      <div className="reading-palette-options" role="group" aria-label="正文配色">
        <button type="button" aria-pressed={palette === "theme"} onClick={() => setPalette("theme")}>
          跟随主题
        </button>
        <button type="button" title="参考早期 QQ 空间的留言配色" aria-pressed={palette === "spectrum"} onClick={() => setPalette("spectrum")}>
          <span className="spectrum-swatch" aria-hidden="true" /> 五彩
        </button>
        <label>
          <input
            type="color"
            value={custom ? palette : defaultColor}
            aria-label="自选正文颜色"
            onChange={(event) => setPalette(event.currentTarget.value)}
          />
          自选
        </label>
      </div>
      <div className="reading-palette-sample markdown-palette" aria-label="配色预览">
        <span>正文</span>
        <strong>加粗</strong>
        <span className="sample-list">• 列表</span>
        <span className="sample-link">链接</span>
      </div>
    </details>
  );
}
