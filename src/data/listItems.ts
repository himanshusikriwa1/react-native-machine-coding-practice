export interface ListItem {
  id: string;
  name: string;
}

const ADJECTIVES = ['Red', 'Fast', 'Quiet', 'Bright', 'Tiny', 'Brave', 'Calm', 'Wild'];
const NOUNS = ['Falcon', 'River', 'Maple', 'Comet', 'Otter', 'Canyon', 'Pixel', 'Harbor'];

/** 1,000 items: enough that unnecessary re-renders matter. */
export const MEMO_LIST_ITEMS: ListItem[] = Array.from({ length: 1000 }, (_, index) => ({
  id: `i${index + 1}`,
  name: `${ADJECTIVES[index % ADJECTIVES.length]} ${NOUNS[Math.floor(index / ADJECTIVES.length) % NOUNS.length]} ${index + 1}`,
}));
