export interface Property {
  id: string;
  title: string;
  image: string;
  price: string;
  stats: string;
  minIncome: string; // Used for algorithm matching
  tags: {
    incomeTier: string[]; // ["Até R$ 10.000", "R$ 10.000 - R$ 25.000", "R$ 25.000 - R$ 50.000", "Acima de R$ 50.000"]
    work: string[];
    family: string[];
    vibe: string[];
  };
  features: {
    incomeReason: string;
    workReason: string;
    spaceReason: string;
    routineReason: string;
  };
  neighborhood: string;
}


export function calculateMatchScore(profile: Record<string, string>, property: Property): number {
  if (!profile) return 0;

  let score = 0;
  const maxScore = 40; // 4 attributes * 10 points

  // 1. Income Check (Crucial)
  if (property.tags.incomeTier.includes(profile.income)) {
    score += 15; // Extra weight to income
  } else if (profile.income === "Acima de R$ 50.000" || profile.income === "R$ 25.000 - R$ 50.000") {
    score += 5; // High income can buy anything, partial points
  }

  // 2. Work Style
  if (property.tags.work.includes(profile.lifestyle)) score += 10;

  // 3. Family
  if (property.tags.family.includes(profile.family)) score += 10;

  // 4. Vibe
  if (property.tags.vibe.includes(profile.vibe)) score += 10;

  let percentage = Math.min(Math.round((score / maxScore) * 100), 99);

  // Base logic to return minimum 65% for lower matches to not look terrible, but sort order handles the best.
  if (percentage < 60) percentage = percentage + 20;
  return percentage;
}
