import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { DEFAULT_SITE_CONTENT, PersonaVariant, SiteContent } from '../data/siteContent';

const STORAGE_KEY = 'serenia_dynamic_content_v2';

interface ContentContextValue {
  content: SiteContent;
  activePersona: PersonaVariant;
  setPersonaId: (id: PersonaVariant['id']) => void;
  updateContent: (updater: (prev: SiteContent) => SiteContent) => void;
  resetContent: () => void;
  hasCustomEdits: boolean;
}

const ContentContext = createContext<ContentContextValue>({
  content: DEFAULT_SITE_CONTENT,
  activePersona: DEFAULT_SITE_CONTENT.hero.personas[0],
  setPersonaId: () => {},
  updateContent: () => {},
  resetContent: () => {},
  hasCustomEdits: false,
});

export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContent>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object' && parsed.meta && parsed.hero) {
          return { ...DEFAULT_SITE_CONTENT, ...parsed };
        }
      }
    } catch {
      // Ignore malformed storage
    }
    return DEFAULT_SITE_CONTENT;
  });

  const [personaId, setPersonaId] = useState<PersonaVariant['id']>('family');
  const [hasCustomEdits, setHasCustomEdits] = useState<boolean>(() => {
    try {
      return Boolean(localStorage.getItem(STORAGE_KEY));
    } catch {
      return false;
    }
  });

  useEffect(() => {
    let cancelled = false;
    // Only hydrate from feed if user hasn't made custom local edits
    if (hasCustomEdits) return;

    fetch('/data/site-content.json', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: Partial<SiteContent> | null) => {
        if (!cancelled && data && data.meta && data.hero) {
          setContent({ ...DEFAULT_SITE_CONTENT, ...data });
        }
      })
      .catch(() => {
        // Fallback to DEFAULT_SITE_CONTENT
      });
    return () => {
      cancelled = true;
    };
  }, [hasCustomEdits]);

  const updateContent = (updater: (prev: SiteContent) => SiteContent) => {
    setContent((prev) => {
      const next = updater(prev);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        setHasCustomEdits(true);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const resetContent = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    setHasCustomEdits(false);
    setContent(DEFAULT_SITE_CONTENT);
  };

  const activePersona =
    content.hero.personas.find((p) => p.id === personaId) || content.hero.personas[0];

  return (
    <ContentContext.Provider
      value={{
        content,
        activePersona,
        setPersonaId,
        updateContent,
        resetContent,
        hasCustomEdits,
      }}
    >
      {children}
    </ContentContext.Provider>
  );
}

export function useSiteContent() {
  return useContext(ContentContext).content;
}

export function useDynamicContext() {
  return useContext(ContentContext);
}
