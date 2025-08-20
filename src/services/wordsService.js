// Simple service to fetch words from local JSON (public/words.json)
export async function fetchWords() {
  try {
    const res = await fetch('/words.json');
    if (!res.ok) throw new Error('Failed to fetch words.json');
    const data = await res.json();
    return data;
  } catch (e) {
    console.error(e);
    // Fallback list
    return [
      { id: 1, wordValue: 'REACT' },
      { id: 2, wordValue: 'JAVASCRIPT' },
      { id: 3, wordValue: 'STATE MANAGEMENT' },
    ];
  }
}

export function randomWordFrom(list) {
  if (!list || list.length === 0) return 'HANGMAN';
  const idx = Math.floor(Math.random() * list.length);
  return list[idx].wordValue;
}