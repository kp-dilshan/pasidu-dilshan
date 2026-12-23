export type Command = { label: string; keywords?: string; href?: string; action?: 'theme' | 'language' };

export function searchCommands(items: readonly Command[], query: string, translate: (text:string)=>string = (text)=>text) {
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  return items.filter(({ label, keywords }) => {
    const text = `${label} ${translate(label)} ${keywords ?? ''}`.toLowerCase();
    return terms.every((term) => text.includes(term));
  });
}
