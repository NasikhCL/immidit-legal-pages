import type { ReactNode } from 'react';
import { content, footer, type Block, type Document, type Item, type Link, type Notice } from '@/lib/content';

const EMAIL = /[\w.+-]+@[\w-]+\.[\w.-]+/g;

/** The page's own text, with the links and email addresses the live pages make live.
 *  Everything else is rendered exactly as written. */
function Inline({ text, links }: { text: string; links?: Link[] }) {
    const hits: { at: number; end: number; node: ReactNode }[] = [];
    const take = (needle: string, node: ReactNode) => {
        const at = text.indexOf(needle);
        if (at >= 0 && !hits.some((h) => at < h.end && at + needle.length > h.at)) {
            hits.push({ at, end: at + needle.length, node });
        }
    };
    (links ?? []).forEach((l) => take(l.text, <a href={l.href}>{l.text}</a>));
    (text.match(EMAIL) ?? []).forEach((mail) => take(mail, <a href={`mailto:${mail}`}>{mail}</a>));
    hits.sort((a, b) => a.at - b.at);

    const out: ReactNode[] = [];
    let cursor = 0;
    hits.forEach((h, i) => {
        if (h.at > cursor) out.push(text.slice(cursor, h.at));
        out.push(<span key={i}>{h.node}</span>);
        cursor = h.end;
    });
    if (cursor < text.length) out.push(text.slice(cursor));
    return <>{out}</>;
}

function ItemText({ item }: { item: Item }) {
    if (typeof item === 'string') return <Inline text={item} />;
    if (item.lead) {
        const sep = [' ', '\u2014', '\u2013', '.', ',', ';', ':'].includes(item.text.slice(0, 1)) ? '' : ' ';
        return (
            <>
                <strong>{item.lead}</strong>
                {sep}
                <Inline text={item.text} links={item.links} />
            </>
        );
    }
    return <Inline text={item.text} links={item.links} />;
}

function Blocks({ blocks }: { blocks: Block[] }) {
    return (
        <>
            {blocks.map((b, i) => {
                if (b.type === 'p') {
                    return (
                        <p key={i}>
                            {b.lead ? <><strong>{b.lead}</strong>{' '}</> : null}
                            <Inline text={b.text} links={b.links} />
                        </p>
                    );
                }
                if (b.type === 'h3') return <h3 key={i}>{b.text}</h3>;
                if (b.type === 'ul' || b.type === 'plainul') {
                    return (
                        <ul className="list" key={i}>
                            {b.items.map((item, n) => (
                                <li key={n}><ItemText item={item} /></li>
                            ))}
                        </ul>
                    );
                }
                if (b.type === 'dl') {
                    return (
                        <dl className="facts" key={i}>
                            {b.items.map((row) => (
                                <div key={row.term}>
                                    <dt>{row.term}</dt>
                                    <dd><Inline text={row.desc} /></dd>
                                </div>
                            ))}
                        </dl>
                    );
                }
                if (b.type === 'address') {
                    return (
                        <div key={i}>
                            <address>
                                <span className="address-name">{b.lines[0]}</span>
                                {b.lines.slice(1).map((line) => (
                                    <span key={line}><Inline text={line} /></span>
                                ))}
                            </address>
                            {b.note ? <p className="note"><Inline text={b.note} /></p> : null}
                        </div>
                    );
                }
                return <p className="note" key={i}><Inline text={b.text} /></p>;
            })}
        </>
    );
}

function Notices({ notices }: { notices: Notice[] }) {
    return (
        <>
            {notices.map((n, i) => {
                if (n.type === 'p') {
                    return <p className="legal-intro" key={i}><Inline text={n.text} /></p>;
                }
                if (n.type === 'notice') {
                    return (
                        <div className="notice" key={i}>
                            <p className="notice-title"><Inline text={n.title} /></p>
                            <p><Inline text={n.text} /></p>
                        </div>
                    );
                }
                return (
                    <div className="rows" key={i}>
                        <p className="rows-label">{n.label}</p>
                        {n.rows.map((row) => (
                            <div className="row" key={row.title}>
                                <p className="row-title"><Inline text={row.title} /></p>
                                <p><Inline text={row.text} /></p>
                            </div>
                        ))}
                    </div>
                );
            })}
        </>
    );
}

function SiteHeader() {
    return (
        <header className="site-header">
            <div className="wrap header-inner">
                <a className="logo" href="/" aria-label="Immidit">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img className="logo-mark" src="/assets/logo.png" alt="" width={42} height={57} />
                    <span className="logo-text" aria-hidden="true">
                        <span className="logo-name">Immidit</span>
                        <span className="logo-tagline">Care. Immediately</span>
                    </span>
                </a>
                <a className="contact" href="tel:+918929089262">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img className="contact-icon" src="/assets/call.svg" alt="" width={23} height={23} />
                    <span className="contact-label">Contact Us</span>
                </a>
            </div>
        </header>
    );
}

function SiteFooter() {
    return (
        <footer className="site-footer">
            <div className="wrap footer-inner">
                <p><strong>{footer.brand}</strong> · {footer.line1}</p>
                <p>
                    <strong>{footer.callLabel}</strong>{' '}
                    <a href={footer.callHref}>{footer.callNumber}</a>, {footer.callTail}
                </p>
                <p><strong>{footer.privacyLabel}</strong> {footer.privacyText}</p>
                <p className="footer-links">
                    {footer.links.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
                </p>
                <p>{footer.emergency}</p>
            </div>
        </footer>
    );
}

export default function LegalPage({ doc }: { doc: Document }) {
    const entries = [
        ...doc.sections.map((s) => ({ n: s.n, id: s.id, title: s.title })),
        ...(doc.closing ? [{ n: '', id: doc.closing.id, title: doc.closing.title }] : []),
    ];

    return (
        <>
            <SiteHeader />
            <main className="wrap legal">
                <div className="legal-grid">
                    <nav className="rail" aria-label={content.contentsLabel}>
                        <p className="rail-label">{content.contentsLabel}</p>
                        <ol>
                            {entries.map((e) => (
                                <li key={e.id}>
                                    <a href={`#${e.id}`}><span className="n">{e.n}</span><span>{e.title}</span></a>
                                </li>
                            ))}
                        </ol>
                    </nav>

                    <header className="legal-head">
                        <h1 className="legal-title">{doc.title}</h1>
                        <p className="legal-meta">{content.updatedLabel} {doc.updated}</p>
                        <p className="legal-intro"><Inline text={doc.intro} /></p>
                    </header>

                    <article className="legal-body">
                        <div className="kp">
                            <p className="kp-label">{content.keyPointsLabel}</p>
                            <ul>
                                {doc.keyPoints.map((k) => <li key={k}><Inline text={k} /></li>)}
                            </ul>
                        </div>

                        <Notices notices={doc.notices} />

                        {doc.sections.map((s) => (
                            <section className="section" id={s.id} key={s.id}>
                                <h2><span className="n">{s.n}</span><span>{s.title}</span></h2>
                                <Blocks blocks={s.blocks} />
                            </section>
                        ))}

                        {doc.closing ? (
                            <section className="section" id={doc.closing.id}>
                                <h2><span>{doc.closing.title}</span></h2>
                                <Blocks blocks={doc.closing.blocks} />
                            </section>
                        ) : null}
                    </article>
                </div>
            </main>
            <SiteFooter />
        </>
    );
}
