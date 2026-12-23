'use client'

import React from 'react'
import { Link } from '@/i18n/navigation'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'
import type { BlogPost } from '@/lib/data'

function renderInline(text: string): React.ReactNode {
  // Matches **bold** (which may contain links) or [label](href)
  const tokenRegex = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)]+)\)/g
  const parts: React.ReactNode[] = []
  let last = 0
  let m: RegExpExecArray | null
  while ((m = tokenRegex.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index))
    parts.push(
      m[1] !== undefined ? (
        <strong key={m.index} className="font-semibold text-fg">{renderInline(m[1])}</strong>
      ) : (
        <Link key={m.index} href={m[3] as any} className="text-accent hover:underline font-medium">
          {m[2]}
        </Link>
      )
    )
    last = m.index + m[0].length
  }
  if (last < text.length) parts.push(text.slice(last))
  return <>{parts}</>
}

type LineKind = 'h2' | 'h3' | 'ul' | 'ol' | 'table' | 'p'
type Block = { kind: LineKind; lines: string[] }

function lineKind(line: string): LineKind {
  if (line.startsWith('## ')) return 'h2'
  if (line.startsWith('### ')) return 'h3'
  if (line.startsWith('- ')) return 'ul'
  if (/^\d+\. /.test(line)) return 'ol'
  if (line.startsWith('|')) return 'table'
  return 'p'
}

// Groups consecutive lines of the same kind, so a heading or list never swallows its neighbours.
function parseBlocks(content: string): Block[] {
  const blocks: Block[] = []
  for (const chunk of content.split('\n\n')) {
    let current: Block | null = null
    for (const line of chunk.split('\n').map((l) => l.trim()).filter(Boolean)) {
      const kind = lineKind(line)
      if (current && current.kind === kind && kind !== 'h2' && kind !== 'h3') {
        current.lines.push(line)
      } else {
        current = { kind, lines: [line] }
        blocks.push(current)
      }
    }
  }
  return blocks
}

const tableCells = (row: string) => row.replace(/^\||\|$/g, '').split('|').map((c) => c.trim())

export default function BlogPostClient({
  post,
  relatedPosts,
}: {
  post: BlogPost
  relatedPosts: BlogPost[]
}) {
  const heroRef = useRef(null)
  const heroInView = useInView(heroRef, { once: true })
  const contentRef = useRef(null)
  const contentInView = useInView(contentRef, { once: true })

  const blocks = parseBlocks(post.content)

  return (
    <>
      {/* Hero */}
      <section ref={heroRef} className="pt-32 pb-16 px-6 lg:px-8 bg-white border-b border-border">
        <div className="max-w-3xl mx-auto">
          {/* Breadcrumb */}
          <motion.nav
            initial={{ opacity: 0 }}
            animate={heroInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.4 }}
            aria-label="Brødsmuler"
            className="flex items-center gap-2 label-text text-xs text-fg-muted mb-8"
          >
            <Link href="/" className="hover:text-fg transition-colors">Hjem</Link>
            <span>/</span>
            <Link href="/blogg" className="hover:text-fg transition-colors">Blogg</Link>
            <span>/</span>
            <span className="text-fg truncate max-w-[200px]">{post.title}</span>
          </motion.nav>

          <motion.div
            initial={{ opacity: 0 }}
            animate={heroInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="label-text text-xs text-accent">{post.category}</span>
            <span className="label-text text-xs text-fg-muted">·</span>
            <span className="label-text text-xs text-fg-muted">{post.readTime} lesing</span>
            <span className="label-text text-xs text-fg-muted">·</span>
            <span className="label-text text-xs text-fg-muted">{post.date}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="display-text text-4xl lg:text-6xl text-fg mb-8"
          >
            {post.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="text-fg-muted text-xl leading-relaxed"
          >
            {post.excerpt}
          </motion.p>

          {/* Author */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="flex items-center gap-4 mt-10 pt-8 border-t border-border"
          >
            <div className="w-10 h-10 rounded-full overflow-hidden border border-accent/20 shrink-0 relative">
              <Image src="/avatar.png" alt="Ivan Kunne, daglig leder i Frameflow" fill sizes="40px" className="object-cover" />
            </div>
            <div>
              <p className="font-sans font-medium text-fg text-sm">Ivan Kunne</p>
              <p className="label-text text-xs text-fg-muted">Daglig leder, Frameflow Bergen</p>
            </div>
          </motion.div>

          {post.image && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="aspect-video relative rounded-2xl overflow-hidden border border-border shadow-card-hover mt-10"
            >
              <Image
                src={post.image.src}
                alt={post.image.alt}
                fill
                sizes="(min-width: 1024px) 768px, 100vw"
                className="object-cover"
                priority
              />
            </motion.div>
          )}
        </div>
      </section>

      {/* Content */}
      <section ref={contentRef} className="py-16 px-6 lg:px-8 bg-white">
        <div className="max-w-3xl mx-auto">
          <motion.article
            initial={{ opacity: 0 }}
            animate={contentInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="prose-custom"
          >
            {blocks.map(({ kind, lines }, i) => {
              if (kind === 'h2') {
                return (
                  <h2 key={i} className="display-text text-2xl lg:text-3xl text-fg mt-12 mb-4 first:mt-0">
                    {lines[0].slice(3)}
                  </h2>
                )
              }
              if (kind === 'h3') {
                return (
                  <h3 key={i} className="font-sans font-semibold text-fg text-xl mt-8 mb-3">
                    {lines[0].slice(4)}
                  </h3>
                )
              }
              if (kind === 'ul') {
                return (
                  <ul key={i} className="flex flex-col gap-2 my-6 ml-4">
                    {lines.map((item, j) => (
                      <li key={j} className="flex items-start gap-3 text-fg-muted">
                        <span className="w-1 h-1 rounded-full bg-accent mt-2.5 shrink-0" />
                        <span>{renderInline(item.slice(2))}</span>
                      </li>
                    ))}
                  </ul>
                )
              }
              if (kind === 'ol') {
                return (
                  <ol
                    key={i}
                    start={parseInt(lines[0], 10)}
                    className="list-decimal flex flex-col gap-3 my-6 pl-6 text-fg-muted leading-relaxed marker:text-accent marker:font-semibold"
                  >
                    {lines.map((item, j) => (
                      <li key={j} className="pl-2">{renderInline(item.replace(/^\d+\. /, ''))}</li>
                    ))}
                  </ol>
                )
              }
              if (kind === 'table') {
                const [head, ...body] = lines.filter((l) => !/^\|[\s:|-]+\|$/.test(l)).map(tableCells)
                return (
                  <div key={i} className="my-8 overflow-x-auto" tabIndex={0} role="region" aria-label="Tabell">
                    <table className="w-full text-left text-sm border-collapse">
                      <thead>
                        <tr className="border-b-2 border-fg">
                          {head.map((c, j) => (
                            <th key={j} scope="col" className="py-3 pr-6 font-semibold text-fg align-bottom">{renderInline(c)}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {body.map((row, r) => (
                          <tr key={r} className="border-b border-border">
                            {row.map((c, j) => (
                              <td key={j} className={`py-3 pr-6 align-top ${j === 0 ? 'text-fg font-medium' : 'text-fg-muted'}`}>{renderInline(c)}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )
              }
              return (
                <p key={i} className="text-fg-muted leading-relaxed my-5">
                  {lines.map((line, j) => (
                    <React.Fragment key={j}>
                      {j > 0 && <br />}
                      {renderInline(line)}
                    </React.Fragment>
                  ))}
                </p>
              )
            })}
          </motion.article>

          {/* Related service — internal link for SEO */}
          {post.relatedService && (
            <div className="mt-12 flex items-center justify-between bg-bg-2 border border-border rounded-xl px-6 py-4">
              <div>
                <p className="text-xs font-semibold text-fg-muted uppercase tracking-widest mb-1">Relatert tjeneste</p>
                <p className="text-sm font-semibold text-fg">{post.relatedService.title}</p>
              </div>
              <Link
                href={post.relatedService.href as any}
                className="text-sm font-semibold text-accent hover:text-accent-hover flex items-center gap-1.5 transition-colors shrink-0"
              >
                Les mer →
              </Link>
            </div>
          )}

          {/* CTA in post */}
          <div className="mt-8 p-8 bg-accent-light border border-accent/20 rounded-2xl">
            <span className="inline-flex items-center gap-2 text-accent-hover text-xs font-semibold uppercase tracking-widest mb-4">
              <span className="w-4 h-px bg-accent" /> Trenger du hjelp?
            </span>
            <h3 className="display-text text-2xl text-fg mb-3">La Frameflow ta seg av det.</h3>
            <p className="text-fg-muted text-sm mb-6 leading-relaxed">
              Kontakt oss for en gratis konsultasjon og finn ut hvordan vi kan hjelpe din bedrift i Bergen.
            </p>
            <div className="flex gap-3">
              <Link
                href="/tilbud"
                className="text-sm font-semibold bg-accent hover:bg-accent-hover text-white px-6 py-3 rounded-lg transition-colors min-h-[44px] inline-flex items-center shadow-blue-sm"
              >
                Be om tilbud
              </Link>
              <Link
                href="/kontakt"
                className="text-sm font-semibold text-fg border border-border hover:border-accent hover:text-accent px-6 py-3 rounded-lg transition-all duration-200 min-h-[44px] inline-flex items-center bg-white shadow-card"
              >
                Ta kontakt
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Author bio */}
      <section className="py-10 px-6 lg:px-8 bg-bg border-t border-border">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-start gap-5 p-6 bg-bg-2 border border-border rounded-2xl shadow-card">
            <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-accent/20 shrink-0 relative">
              <Image src="/avatar.png" alt="Ivan Kunne, daglig leder i Frameflow" fill sizes="56px" className="object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <p className="font-semibold text-fg text-sm">Ivan Kunne</p>
                <span className="text-fg-muted text-xs">·</span>
                <span className="text-xs font-semibold text-accent">Daglig leder, Frameflow</span>
              </div>
              <p className="text-fg-muted text-sm leading-relaxed mb-3">
                Grunnlegger av Frameflow Bergen. Hjelper norske og internasjonale bedrifter med webdesign, branding, foto/video og sosiale medier som gir målbare resultater.
              </p>
              <a
                href="/om-oss"
                className="text-xs font-semibold text-accent hover:text-accent-hover transition-colors"
              >
                Les mer om Ivan →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      {relatedPosts.length > 0 && (
        <section className="py-16 px-6 lg:px-8 bg-bg-2 border-t border-border">
          <div className="max-w-7xl mx-auto">
            <p className="label-text text-xs text-fg-muted mb-8">Relaterte artikler</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {relatedPosts.map((p) => (
                <Link
                  key={p.slug}
                  href={`/blogg/${p.slug}` as any}
                  className="group block bg-white border border-border rounded-xl overflow-hidden hover:border-accent hover:shadow-blue-sm transition-all duration-200 shadow-card"
                >
                  {p.image && (
                    <div className="aspect-video relative overflow-hidden">
                      <Image
                        src={p.image.src}
                        alt={p.image.alt}
                        fill
                        sizes="(min-width: 768px) 33vw, 100vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <p className="text-xs font-semibold text-accent mb-3">{p.category}</p>
                    <h4 className="font-semibold text-fg text-sm leading-snug mb-3 group-hover:text-accent transition-colors duration-200">
                      {p.title}
                    </h4>
                    <p className="text-xs text-fg-muted">{p.date}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
