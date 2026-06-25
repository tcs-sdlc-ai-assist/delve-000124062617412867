export interface PRNG {
  next(): number;
  nextInt(min: number, max: number): number;
  shuffle<T>(arr: T[]): T[];
}

function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i);
    hash = ((hash << 5) - hash + ch) | 0;
  }
  return hash >>> 0;
}

function mulberry32(seed: number): () => number {
  let state = seed | 0;
  return (): number => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function seedPRNG(seed: string): PRNG {
  const numericSeed = hashString(seed);
  const rng = mulberry32(numericSeed);

  return {
    next(): number {
      return rng();
    },

    nextInt(min: number, max: number): number {
      const range = max - min + 1;
      return min + Math.floor(rng() * range);
    },

    shuffle<T>(arr: T[]): T[] {
      const result = arr.slice();
      for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        const temp = result[i];
        result[i] = result[j];
        result[j] = temp;
      }
      return result;
    },
  };
}
