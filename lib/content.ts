import raw from './content.json';

/** One block of document copy. Nothing here is new text: every string is the wording
 *  published on www.immidit.com on 12 November 2026. */
export type Block =
    | { type: 'p'; text: string; lead?: string; links?: Link[] }
    | { type: 'h3'; text: string }
    | { type: 'ul'; items: Item[] }
    | { type: 'plainul'; items: (string | Item)[] }
    | { type: 'dl'; items: { term: string; desc: string }[] }
    | { type: 'address'; lines: string[]; note?: string }
    | { type: 'note'; text: string };

export type Link = { text: string; href: string };
export type NavLink = { label: string; href: string };
export type Item = string | { text: string; lead?: string; links?: Link[] };

export type Section = { n: string; id: string; title: string; blocks: Block[] };

export type Notice =
    | { type: 'p'; text: string }
    | { type: 'notice'; title: string; text: string }
    | { type: 'rows'; label: string; rows: { title: string; text: string }[] };

export type Document = {
    slug: string;
    title: string;
    titleTag: string;
    updated: string;
    intro: string;
    keyPoints: string[];
    notices: Notice[];
    sections: Section[];
    closing?: { id: string; title: string; blocks: Block[] };
};

export type Footer = {
    brand: string;
    line1: string;
    callLabel: string;
    callNumber: string;
    callHref: string;
    callTail: string;
    privacyLabel: string;
    privacyText: string;
    links: NavLink[];
    emergency: string;
};

type Content = {
    contentsLabel: string;
    keyPointsLabel: string;
    updatedLabel: string;
    documents: Record<'privacy' | 'terms' | 'refund', Document>;
    footer: Footer;
};

export const content = raw as unknown as Content;
export const privacy = content.documents.privacy;
export const terms = content.documents.terms;
export const refund = content.documents.refund;
export const footer = content.footer;
