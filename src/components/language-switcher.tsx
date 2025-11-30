"use client";

import { useLanguage } from "./language-context";

export function LanguageSwitcher() {
  const { language, options, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-2 py-1 shadow-sm backdrop-blur dark:border-slate-700 dark:bg-slate-900/60">
      {options.map((option) => {
        const isActive = option.code === language;
        return (
          <button
            key={option.code}
            type="button"
            onClick={() => setLanguage(option.code)}
            className={[
              "rounded-full px-3 py-1 text-sm font-medium transition",
              isActive
                ? "bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow"
                : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white",
            ].join(" ")}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
