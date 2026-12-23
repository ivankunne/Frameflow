/** Pages the way they read in a list of search results */
export default function SearchSnippets({ site, items, lang }: { site: string; items: { path: string; title: string; text: string }[]; lang?: string }) {
  return (
    <ul className="grid gap-4">
      {items.map((s) => (
        <li key={s.path} lang={lang} className="rise rounded-3xl bg-bg-2 p-6 md:p-8">
          <p className="text-base text-fg-muted">{site} › {s.path}</p>
          <p className="mt-1 text-xl font-semibold leading-snug text-flow md:text-2xl">{s.title}</p>
          <p className="mt-2 text-lg leading-snug">{s.text}</p>
        </li>
      ))}
    </ul>
  )
}
