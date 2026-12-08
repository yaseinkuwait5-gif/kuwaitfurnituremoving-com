import { Link } from "@tanstack/react-router";
import { Fragment } from "react";
import type { Editorial, InternalLink } from "@/lib/content";

function PageLink({ link }: { link: InternalLink }) {
  return link.path ? <Link to="/$" params={{ _splat: link.path }}>{link.label}</Link> : <Link to="/">{link.label}</Link>;
}

export function InternalLinksParagraph({ links }: { links: InternalLink[] }) {
  if (links.length === 0) return null;
  return <p className="internal-links">لمعلومات مكملة قبل نقلتك، اطّلع على {links.map((link, index) => <Fragment key={link.path}>{index > 0 && (index === links.length - 1 ? " و" : "، ")}<PageLink link={link} /></Fragment>)}.</p>;
}

export function EditorialBlock({ editorial, links }: { editorial?: Editorial | undefined; links: InternalLink[] }) {
  return <div className="original-content">
    {editorial && <p>{editorial.intro}</p>}
    <InternalLinksParagraph links={links} />
    {editorial && <><h2>{editorial.heading}</h2><ul>{editorial.points.map(point => <li key={point}>{point}</li>)}</ul></>}
  </div>;
}

export function FaqSection({ faq }: { faq?: Editorial["faq"] }) {
  if (!faq?.length) return null;
  return <section className="original-content faq-list" aria-labelledby="page-faq"><h2 id="page-faq">أسئلة شائعة</h2>{faq.map(item => <details key={item.q}><summary>{item.q}</summary><p>{item.a}</p></details>)}</section>;
}
