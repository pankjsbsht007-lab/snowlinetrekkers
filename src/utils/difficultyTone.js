// Central place for difficulty -> accent color mapping so it stays
// consistent across trek cards, spec cards, and detail pages.

export function difficultyTone(difficulty = "") {
  const key = difficulty.toLowerCase();
  if (key.includes("easy")) {
    return {
      badge: "bg-accent-emerald text-white",
      soft: "bg-accent-emerald-soft text-accent-emerald",
      dot: "bg-accent-emerald",
    };
  }
  if (key.includes("difficult") || key === "hard" || key.includes("very hard")) {
    return {
      badge: "bg-accent-rose text-white",
      soft: "bg-accent-rose-soft text-accent-rose",
      dot: "bg-accent-rose",
    };
  }
  // Moderate / Moderate+ and anything unmatched
  return {
    badge: "bg-accent-amber text-white",
    soft: "bg-accent-amber-soft text-accent-amber",
    dot: "bg-accent-amber",
  };
}
