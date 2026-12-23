export type Command = { label: string; keywords?: string; href?: string; action?: 'theme' };

export function searchCommands(items: readonly Command[], query: string) {
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  return items.filter(({ label, keywords }) => {
    const text = `${label} ${keywords ?? ''}`.toLowerCase();
    return terms.every((term) => text.includes(term));
  });
}
