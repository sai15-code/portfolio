import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowUpRight, Menu, Search, X } from "lucide-react";
import { getProductLink, techCategories, techPicks } from "./data/techPicks.js";
import { getCommonAmazonLink, getTemporaryProductLink } from "./data/amazonConfig.js";
import { amazonLinkAttributes } from "./data/amazonLinks.js";
import "./tech-picks.css";

const products = techPicks.filter((product) => product.active);

function ProductCard({ product }) {
  const link = getProductLink(product);
  return <article className="tp-card">
    <div className="tp-card-body">
      <p className="tp-card-meta">{product.brand}<span>·</span>{product.category}</p>
      <h3>{product.name}</h3>
      <p className="tp-card-description">{product.description}</p>
      <div className="tp-card-action">
        <a href={link.href} {...amazonLinkAttributes(link.affiliate)} aria-label={link.generalDestination ? `Browse Amazon India for ${product.brand} ${product.name} (paid link)` : `View ${product.brand} ${product.name} on Amazon India${link.affiliate ? " (paid link)" : ""}`}>
          {link.generalDestination ? "Browse Amazon" : "View on Amazon"}{link.affiliate && <span>(paid link)</span>} <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </div>
  </article>;
}

export default function TechPicks() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All categories");
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [sortBy, setSortBy] = useState("recommended");
  const [menuOpen, setMenuOpen] = useState(false);
  const commonLink = getCommonAmazonLink();
  const temporaryProductLink = getTemporaryProductLink();
  const hasAffiliateLinks = Boolean(commonLink?.affiliate) || products.some((product) => getProductLink(product).affiliate);
  useEffect(() => {
    const previousTitle = document.title;
    const description = document.querySelector('meta[name="description"]');
    const previousDescription = description?.content;
    document.title = "Tech Picks for Students & Developers | Sai Kumar";
    if (description) description.content = "A focused collection of useful tech for students and developers, with product details, official sources and individual Amazon India links.";
    const metas = [["property", "og:title", document.title], ["property", "og:description", "Useful technology, thoughtfully selected for work and study."], ["property", "og:type", "website"], ["name", "robots", "noindex, nofollow"]].map(([attribute, name, content]) => {
      const meta = document.createElement("meta"); meta.setAttribute(attribute, name); meta.content = content; document.head.appendChild(meta); return meta;
    });
    return () => { document.title = previousTitle; if (description) description.content = previousDescription; metas.forEach((meta) => meta.remove()); };
  }, []);
  const filtered = useMemo(() => {
    const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const matches = products.filter((product) => {
      const text = [product.name, product.brand, product.category, product.description, product.bestFor, ...product.features].join(" ").toLowerCase();
      return (category === "All categories" || category === product.category) && (!featuredOnly || product.featured) && words.every((word) => text.includes(word));
    });
    if (sortBy === "name") matches.sort((a, b) => a.name.localeCompare(b.name));
    if (sortBy === "category") matches.sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name));
    if (sortBy === "featured") matches.sort((a, b) => Number(b.featured) - Number(a.featured));
    return matches;
  }, [query, category, featuredOnly, sortBy]);
  const reset = () => { setQuery(""); setCategory("All categories"); setFeaturedOnly(false); setSortBy("recommended"); };
  const closeMenu = () => setMenuOpen(false);
  const hasFilters = query || category !== "All categories" || featuredOnly || sortBy !== "recommended";
  return <div className="tech-picks-page">
    <a className="tp-skip" href="#tp-main">Skip to content</a>
    <header className="tp-header"><div className="tp-container tp-header-inner">
      <a className="tp-brand" href="/" aria-label="Sai Kumar portfolio home"><img src="/images/logo.png" alt="" width="42" height="42" /><span>Sai Kumar<span className="tp-brand-divider">/</span><strong>Tech Picks</strong></span></a>
      <button className="tp-menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="tp-navigation" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
      <nav className={`tp-nav ${menuOpen ? "is-open" : ""}`} id="tp-navigation" aria-label="Tech Picks navigation"><a href="#all-products" onClick={closeMenu}>The collection</a><a href="#about-picks" onClick={closeMenu}>Our approach</a><a className="tp-back-link" href="/"><ArrowLeft size={14} aria-hidden="true" />Back to Portfolio</a></nav>
    </div></header>
    <main id="tp-main">
      <section className="tp-container tp-hero" aria-labelledby="tp-title"><p className="tp-eyebrow">A considered collection</p><h1 id="tp-title">Discover Tech<br /><em>That Matters.</em></h1><p className="tp-hero-description">Smarter gadgets, better workspaces, and everyday essentials for students and developers.</p><div className="tp-hero-note"><span>{products.length} useful picks</span><span>Selected for work &amp; study</span></div></section>
      {hasAffiliateLinks && <aside className="tp-container tp-affiliate-notice" aria-label="Amazon Associate disclosure"><p>As an Amazon Associate I earn from qualifying purchases.</p><span>Links marked “paid link” may earn me a commission. <a href="#tp-privacy">Privacy &amp; affiliate information</a></span>{temporaryProductLink && <p className="tp-temporary-note">Product buttons temporarily open Amazon India’s homepage, where you can search for the listed products.</p>}</aside>}
      <section className="tp-container tp-catalog" id="all-products" aria-labelledby="tp-collection-title">
        <div className="tp-collection-heading"><div><p className="tp-eyebrow">The shortlist</p><h2 id="tp-collection-title">Small upgrades. Better everyday.</h2></div><p role="status">{filtered.length} of {products.length} products</p></div>
        <div className="tp-toolbar">
          <div className="tp-search"><Search size={17} aria-hidden="true" /><label className="tp-visually-hidden" htmlFor="tp-search">Search products</label><input id="tp-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the collection" /></div>
          <label className="tp-select"><span className="tp-visually-hidden">Category</span><select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Category">{["All categories", ...techCategories].map((item) => <option key={item}>{item}</option>)}</select></label>
          <label className="tp-select"><span className="tp-visually-hidden">Sort products</span><select value={sortBy} onChange={(event) => setSortBy(event.target.value)} aria-label="Sort products"><option value="recommended">Recommended</option><option value="name">Name A–Z</option><option value="category">Category A–Z</option><option value="featured">Featured first</option></select></label>
          <label className="tp-featured-check"><input type="checkbox" checked={featuredOnly} onChange={(event) => setFeaturedOnly(event.target.checked)} />Featured only</label>
        </div>
        {hasFilters && <button className="tp-clear" type="button" onClick={reset}>Clear filters <X size={13} aria-hidden="true" /></button>}
        {filtered.length ? <div className="tp-product-grid">{filtered.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <div className="tp-empty"><Search size={26} aria-hidden="true" /><h3>No matching picks</h3><p>Try another search or reset the collection.</p><button type="button" onClick={reset}>Show all {products.length} products</button></div>}
      </section>
      <section className="tp-container tp-about" id="about-picks" aria-labelledby="tp-about-title"><div><p className="tp-eyebrow">Our approach</p><h2 id="tp-about-title">Useful comes first.</h2></div><p>A focused selection for real routines. Specifications are checked against published product and manufacturer sources. Recommendations are independent editorial judgments, not claims of hands-on testing or Amazon endorsement. Check compatibility, price and current availability on Amazon before buying.</p></section>
      {commonLink && <div className="tp-container tp-explore"><div><strong>More to explore.</strong><p>Browse Amazon India for your next useful find.</p></div><div className="tp-explore-action">{commonLink.affiliate && <p className="tp-paid-link">Paid link — I may earn a commission from qualifying purchases.</p>}<a href={commonLink.href} {...amazonLinkAttributes(commonLink.affiliate)}>Explore More on Amazon{commonLink.affiliate && <span className="tp-paid-badge">(paid link)</span>} <ArrowUpRight size={16} aria-hidden="true" /></a></div></div>}
      <section className="tp-container tp-privacy" id="tp-privacy" aria-labelledby="tp-privacy-title"><details><summary id="tp-privacy-title">Privacy &amp; affiliate information</summary><div>
        <p>Tech Picks is an independent collection by Sai Kumar. Links marked “paid link” are affiliate links. Amazon handles purchases, payments, delivery and customer service on its own website.</p>
        <p>This page uses Google Analytics 4 to measure page views and clicks on paid Amazon links. Google may use cookies and receive information such as your device, browser and page URL. Searches and filters run in your browser and are not saved by this page. See the <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a> for details.</p>
        <p>Visiting the site sends technical information, such as your IP address and browser details, to the website host. Hosting providers may keep security and access logs.</p>
        <p>When you click an Amazon link, you leave this site. Amazon may use cookies and collect information to attribute qualifying purchases and operate its services. Its handling of that information is described in the <a href="https://www.amazon.in/gp/help/customer/display.html?nodeId=200534380" target="_blank" rel="noopener noreferrer">Amazon India Privacy Notice</a>. You can manage cookies through your browser settings.</p>
        <p>Questions about this page: <a href="mailto:saikumarar3ww@gmail.com">saikumarar3ww@gmail.com</a>.</p>
      </div></details></section>
    </main>
    <footer className="tp-footer"><div className="tp-container"><span>© {new Date().getFullYear()} Sai Kumar</span><a href="#tp-privacy">Privacy &amp; affiliate information</a><a href="/">Back to Portfolio <ArrowUpRight size={13} aria-hidden="true" /></a></div></footer>
  </div>;
}
