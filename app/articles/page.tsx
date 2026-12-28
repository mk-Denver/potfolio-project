import type { Metadata } from 'next';
import Link from 'next/link';
import SectionLabel from '@/components/SectionLabel';
import { articles } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Articles',
  description:
    'Technical deep-dives on protocol design, service discovery, and escrow architecture, published with DEV Community and Open Bitcoin Africa.',
};

export default function ArticlesPage() {
  return (
    <>
      <section className="pageHeader">
        <div className="container">
          <p className="breadcrumb">
            <Link href="/">~/home</Link> / articles
          </p>
          <h1>Technical Writing</h1>
          <p className="pageLead">
            Technical deep-dives authored for{' '}
            <span className="accent">DEV Community</span> and{' '}
            <span className="accent">Open Bitcoin Africa</span>, covering protocol
            design, service discovery, and trust-minimized escrow architecture.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionLabel index="pubs">writing</SectionLabel>
          <div className="writingList writingListFull">
            {articles.map((article) => (
              <article className="writingItem" key={article.slug}>
                <div className="writingMeta">
                  <span>{article.date}</span>
                  <span>{article.publication}</span>
                  <span>{article.topic}</span>
                </div>
                <div>
                  <h2 className="writingTitle">{article.title}</h2>
                  <p>{article.summary}</p>
                  {article.url && (
                    <a
                      href={article.url}
                      target="_blank"
                      rel="noreferrer"
                      className="textLink"
                    >
                      Read article ↗
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
