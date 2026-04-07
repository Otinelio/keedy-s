/**
 * Visuels optimisés Unsplash (ambiance sombre / chaude).
 * Pour du hors-ligne, enregistrez les fichiers dans ce dossier et importez-les.
 */
export const images = {
  heroHome:
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1280&h=1600&q=80",
  burger:
    "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&h=1000&q=80",
  pasta:
    "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=800&h=1000&q=80",
  cocktail:
    "https://images.unsplash.com/photo-1514362545844-57e3fad3a795?auto=format&fit=crop&w=800&h=1200&q=80",
  cocktail2:
    "https://images.unsplash.com/photo-1551538827-93793ffb689f?auto=format&fit=crop&w=800&h=1200&q=80",
  dessert:
    "https://images.unsplash.com/photo-1624353365286-3f8d625e917e?auto=format&fit=crop&w=800&h=1000&q=80",
  breakfast:
    "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&h=1000&q=80",
  chef:
    "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=1920&h=1080&q=80",
  ambiance:
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&h=800&q=80",
} as const;

export type ImageKey = keyof typeof images;
