"use client";

import { languageSwitchEnabled } from "@/config/wedding";
import { dictionary } from "@/i18n/dictionary";
import { useSite } from "@/components/SiteProvider";

export function Controls() {
  const site = useSite();
  const copy = dictionary[site.locale];
  const nextLocale = site.locale === "ar" ? "en" : "ar";

  return (
    <div className="controls">
      <div className="control-group" role="group" aria-label={copy.themeLabel}>
        <button
          type="button"
          className="swatch ivory"
          aria-label={copy.themeIvory}
          aria-pressed={site.theme === "ivory"}
          onClick={() => site.setTheme("ivory")}
        />
        <button
          type="button"
          className="swatch wine"
          aria-label={copy.themeWine}
          aria-pressed={site.theme === "wine"}
          onClick={() => site.setTheme("wine")}
        />
        <button
          type="button"
          className="swatch blush"
          aria-label={copy.themeBlush}
          aria-pressed={site.theme === "blush"}
          onClick={() => site.setTheme("blush")}
        />
        <button
          type="button"
          className="swatch pearl"
          aria-label={copy.themePearl}
          aria-pressed={site.theme === "pearl"}
          onClick={() => site.setTheme("pearl")}
        />
        {/* Kept for a later bilingual release. Set languageSwitchEnabled to show it again. */}
        {languageSwitchEnabled ? (
          <button
            type="button"
            className="icon-btn lang-btn"
            aria-label={copy.langSwitch}
            onClick={() => site.setLocale(nextLocale)}
          >
            {copy.langCode}
          </button>
        ) : null}
      </div>
      <div className="control-group">
        <button
          type="button"
          className={`icon-btn music-btn ${site.playing ? "is-on" : ""}`}
          aria-label={site.audioError ? copy.musicUnavailable : site.playing ? copy.musicPause : copy.musicPlay}
          aria-pressed={site.playing}
          disabled={site.audioError}
          onClick={site.toggleMusic}
        >
          {site.playing ? (
            <span className="bars" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          ) : (
            <svg className="note" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M9 17.5a2.5 2.5 0 1 1-2-2.45V6.2l10-2v8.55a2.5 2.5 0 1 1-2-2.45V6.1l-6 1.2v8.2a2.5 2.5 0 0 1 0 2z"
              />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}
