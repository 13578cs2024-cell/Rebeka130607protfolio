import { ShoppingCart, Cpu, Scissors, Sparkles, ShoppingBag, Search } from 'lucide-react';

export default function ProjectVisual({ visualType, title }) {
  if (visualType === 'ecommerce') {
    return (
      <div className="project-visual project-visual-purple" aria-label={title}>
        <div className="pv-topbar">
          <span className="pv-dot" />
          <span className="pv-dot" />
          <span className="pv-dot" />
          <span className="pv-url">electroworld.store</span>
        </div>
        <div className="pv-body">
          <div className="pv-search-bar">
            <Search size={13} />
            <span>Search laptops, audio, gadgets...</span>
          </div>
          <div className="pv-mini-grid">
            <div className="pv-mini-card">
              <Cpu size={18} />
              <span>Smart Tech</span>
            </div>
            <div className="pv-mini-card">
              <ShoppingCart size={18} />
              <span>Cart (3)</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (visualType === 'fashion') {
    return (
      <div className="project-visual project-visual-pink" aria-label={title}>
        <div className="pv-topbar">
          <span className="pv-dot" />
          <span className="pv-dot" />
          <span className="pv-dot" />
          <span className="pv-url">smart-tailoring.studio</span>
        </div>
        <div className="pv-body">
          <div className="pv-fashion-banner">
            <Sparkles size={16} />
            <span>Virtual Tailoring Studio</span>
          </div>
          <div className="pv-mini-grid">
            <div className="pv-mini-card">
              <Scissors size={18} />
              <span>Stitching Steps</span>
            </div>
            <div className="pv-mini-card">
              <span>34 / 28 / 36</span>
              <span>Measurements</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="project-visual project-visual-lavender" aria-label={title}>
      <div className="pv-topbar">
        <span className="pv-dot" />
        <span className="pv-dot" />
        <span className="pv-dot" />
        <span className="pv-url">shopping-cart.html</span>
      </div>
      <div className="pv-body">
        <div className="pv-fashion-banner">
          <ShoppingBag size={16} />
          <span>Internship Storefront</span>
        </div>
        <div className="pv-mini-grid">
          <div className="pv-mini-card">
            <span>HTML5</span>
            <span>Structure</span>
          </div>
          <div className="pv-mini-card">
            <span>CSS3</span>
            <span>Layout &amp; Cart</span>
          </div>
        </div>
      </div>
    </div>
  );
}
