import { useState, useCallback, useRef, useEffect } from "react";

// ============================================================
// DESIGN TOKENS & GLOBAL STYLES
// ============================================================
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=JetBrains+Mono:wght@300;400;500&family=Instrument+Serif:ital@0;1&display=swap');
    
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    
    :root {
      --bg-base: #0a0a0f;
      --bg-surface: #111118;
      --bg-elevated: #18181f;
      --bg-panel: #1e1e28;
      --bg-hover: #252530;
      --bg-active: #2d2d3a;
      --border: #2a2a38;
      --border-bright: #3d3d52;
      --accent: #6c63ff;
      --accent-glow: rgba(108,99,255,0.25);
      --accent-soft: rgba(108,99,255,0.12);
      --green: #3dffa0;
      --amber: #ffb547;
      --red: #ff5757;
      --text-primary: #f0f0fa;
      --text-secondary: #8888aa;
      --text-muted: #555570;
      --radius-sm: 6px;
      --radius-md: 10px;
      --radius-lg: 16px;
      --radius-xl: 24px;
      --shadow-sm: 0 1px 3px rgba(0,0,0,0.4);
      --shadow-md: 0 4px 16px rgba(0,0,0,0.5);
      --shadow-lg: 0 8px 40px rgba(0,0,0,0.7);
      --font-ui: 'Syne', sans-serif;
      --font-mono: 'JetBrains Mono', monospace;
      --font-display: 'Instrument Serif', serif;
    }

    body { font-family: var(--font-ui); background: var(--bg-base); color: var(--text-primary); overflow: hidden; }

    ::-webkit-scrollbar { width: 4px; height: 4px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: var(--border-bright); border-radius: 2px; }
    ::-webkit-scrollbar-thumb:hover { background: var(--accent); }

    .panel { background: var(--bg-surface); border: 1px solid var(--border); border-radius: var(--radius-lg); }
    
    .btn {
      display: inline-flex; align-items: center; gap: 6px;
      padding: 8px 16px; border-radius: var(--radius-sm);
      font-family: var(--font-ui); font-size: 13px; font-weight: 600;
      border: none; cursor: pointer; transition: all 0.15s ease;
      letter-spacing: 0.02em;
    }
    .btn-primary {
      background: var(--accent); color: white;
      box-shadow: 0 0 20px var(--accent-glow);
    }
    .btn-primary:hover { background: #7c73ff; transform: translateY(-1px); box-shadow: 0 0 30px var(--accent-glow); }
    .btn-ghost {
      background: transparent; color: var(--text-secondary);
      border: 1px solid var(--border);
    }
    .btn-ghost:hover { background: var(--bg-hover); color: var(--text-primary); border-color: var(--border-bright); }
    .btn-success { background: var(--green); color: #0a1a0f; }
    .btn-success:hover { background: #5dffb0; }
    .btn-danger { background: transparent; color: var(--red); border: 1px solid rgba(255,87,87,0.3); }
    .btn-danger:hover { background: rgba(255,87,87,0.1); }

    .tag {
      display: inline-flex; align-items: center; gap: 4px;
      padding: 3px 8px; border-radius: 4px;
      font-size: 11px; font-weight: 600; letter-spacing: 0.05em;
      font-family: var(--font-mono);
    }
    .tag-accent { background: var(--accent-soft); color: var(--accent); border: 1px solid rgba(108,99,255,0.3); }
    .tag-green { background: rgba(61,255,160,0.1); color: var(--green); border: 1px solid rgba(61,255,160,0.25); }
    .tag-amber { background: rgba(255,181,71,0.1); color: var(--amber); border: 1px solid rgba(255,181,71,0.25); }

    .section-card {
      background: var(--bg-elevated); border: 1px solid var(--border);
      border-radius: var(--radius-md); cursor: grab; transition: all 0.2s ease;
      position: relative; overflow: hidden;
    }
    .section-card:hover { border-color: var(--accent); box-shadow: 0 0 20px var(--accent-glow); }
    .section-card.selected { border-color: var(--accent); box-shadow: 0 0 0 1px var(--accent), 0 0 20px var(--accent-glow); }
    .section-card::before {
      content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 3px;
      background: transparent; transition: background 0.2s;
    }
    .section-card.selected::before { background: var(--accent); }

    .canvas-drop-zone {
      border: 2px dashed var(--border-bright); border-radius: var(--radius-md);
      padding: 24px; text-align: center; color: var(--text-muted);
      transition: all 0.2s ease;
    }
    .canvas-drop-zone.drag-over { border-color: var(--accent); background: var(--accent-soft); color: var(--accent); }

    .style-pill {
      padding: 6px 12px; border-radius: 20px; font-size: 12px; font-weight: 600;
      border: 1px solid var(--border); cursor: pointer; transition: all 0.15s;
      font-family: var(--font-mono); letter-spacing: 0.03em;
    }
    .style-pill:hover { border-color: var(--accent); color: var(--accent); }
    .style-pill.active { background: var(--accent); color: white; border-color: var(--accent); box-shadow: 0 0 12px var(--accent-glow); }

    .input {
      width: 100%; padding: 8px 12px; background: var(--bg-base);
      border: 1px solid var(--border); border-radius: var(--radius-sm);
      color: var(--text-primary); font-family: var(--font-ui); font-size: 13px;
      transition: border-color 0.15s; outline: none;
    }
    .input:focus { border-color: var(--accent); box-shadow: 0 0 0 3px var(--accent-soft); }
    .input::placeholder { color: var(--text-muted); }

    textarea.input { resize: vertical; min-height: 80px; font-family: var(--font-mono); font-size: 12px; }

    .label { font-size: 11px; font-weight: 600; color: var(--text-secondary); letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 6px; display: block; }

    .divider { height: 1px; background: var(--border); margin: 16px 0; }

    .icon-btn {
      width: 28px; height: 28px; display: inline-flex; align-items: center; justify-content: center;
      border-radius: 6px; border: none; cursor: pointer; transition: all 0.15s;
      background: transparent; color: var(--text-secondary); font-size: 14px;
    }
    .icon-btn:hover { background: var(--bg-hover); color: var(--text-primary); }

    .pulse { animation: pulse 2s ease infinite; }
    @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.5; } }

    .slide-in { animation: slideIn 0.2s ease; }
    @keyframes slideIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }

    .shine {
      position: relative; overflow: hidden;
    }
    .shine::after {
      content: ''; position: absolute; top: -50%; left: -100%; width: 60%; height: 200%;
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.04), transparent);
      animation: shine 3s ease infinite;
    }
    @keyframes shine { 0% { left: -100%; } 100% { left: 200%; } }

    .ai-thinking { animation: aiThink 1.5s ease infinite; }
    @keyframes aiThink {
      0% { box-shadow: 0 0 0 var(--accent-glow); }
      50% { box-shadow: 0 0 30px var(--accent-glow); }
      100% { box-shadow: 0 0 0 var(--accent-glow); }
    }

    .canvas-section-wrapper {
      position: relative;
      transition: transform 0.15s ease;
    }
    .canvas-section-wrapper:hover .section-controls { opacity: 1; }
    .section-controls {
      position: absolute; right: -40px; top: 50%; transform: translateY(-50%);
      display: flex; flex-direction: column; gap: 4px;
      opacity: 0; transition: opacity 0.15s;
    }

    .preview-frame {
      background: white; border-radius: var(--radius-md);
      overflow: hidden; position: relative;
      box-shadow: 0 20px 80px rgba(0,0,0,0.8);
    }

    .code-block {
      background: var(--bg-base); border: 1px solid var(--border);
      border-radius: var(--radius-md); padding: 16px;
      font-family: var(--font-mono); font-size: 11px;
      color: var(--text-secondary); overflow-x: auto;
      line-height: 1.7;
    }
    .code-block .kw { color: #c792ea; }
    .code-block .str { color: var(--green); }
    .code-block .num { color: var(--amber); }
    .code-block .key { color: #82aaff; }
    .code-block .comment { color: var(--text-muted); font-style: italic; }

    .notification {
      position: fixed; bottom: 24px; right: 24px; z-index: 9999;
      display: flex; align-items: center; gap: 10px;
      padding: 12px 20px; border-radius: var(--radius-md);
      font-size: 13px; font-weight: 500;
      box-shadow: var(--shadow-lg);
      animation: notifIn 0.3s ease;
    }
    @keyframes notifIn { from { opacity: 0; transform: translateX(20px); } to { opacity: 1; transform: translateX(0); } }
    .notification.success { background: #0d2e1a; border: 1px solid rgba(61,255,160,0.4); color: var(--green); }
    .notification.error { background: #2e0d0d; border: 1px solid rgba(255,87,87,0.4); color: var(--red); }
    .notification.info { background: var(--bg-panel); border: 1px solid var(--accent); color: var(--accent); }

    .tabs { display: flex; gap: 2px; background: var(--bg-base); border-radius: var(--radius-sm); padding: 3px; }
    .tab { padding: 6px 14px; border-radius: 4px; font-size: 12px; font-weight: 600; cursor: pointer; transition: all 0.15s; color: var(--text-secondary); border: none; background: transparent; font-family: var(--font-ui); }
    .tab.active { background: var(--bg-elevated); color: var(--text-primary); box-shadow: var(--shadow-sm); }
    .tab:hover:not(.active) { color: var(--text-primary); }
  `}</style>
);

// ============================================================
// COMPONENT LIBRARY DATA
// ============================================================
const COMPONENTS = {
  hero: {
    id: "hero", label: "Hero Section", icon: "⬛",
    category: "Marketing",
    description: "Full-width hero with heading, subheading, and CTA buttons",
    styles: ["minimal", "modern-dark", "luxury", "bold", "editorial"],
    defaultSettings: {
      heading: "Elevate Your Style",
      subheading: "Discover our curated collection of premium products",
      button_primary: "Shop Now",
      button_secondary: "Learn More",
      image_url: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=80",
      overlay_opacity: "0.4",
      text_align: "center",
      full_height: true
    },
    schema: {
      name: "Hero",
      settings: [
        { type: "text", id: "heading", label: "Heading", default: "Elevate Your Style" },
        { type: "textarea", id: "subheading", label: "Subheading" },
        { type: "text", id: "button_primary", label: "Primary Button" },
        { type: "text", id: "button_secondary", label: "Secondary Button" },
        { type: "image_picker", id: "image", label: "Background Image" },
        { type: "range", id: "overlay_opacity", min: 0, max: 1, step: 0.1, label: "Overlay Opacity" },
        { type: "select", id: "text_align", label: "Text Align", options: ["left","center","right"] },
        { type: "checkbox", id: "full_height", label: "Full Screen Height" }
      ]
    }
  },
  featured_collection: {
    id: "featured_collection", label: "Featured Collection", icon: "🗃️",
    category: "Products",
    description: "Showcase products from a specific collection",
    styles: ["grid", "masonry", "carousel", "minimal-list"],
    defaultSettings: {
      title: "Featured Products",
      collection: "frontpage",
      products_to_show: 4,
      columns_desktop: 4,
      columns_mobile: 2,
      show_vendor: false,
      enable_quick_add: true
    },
    schema: {
      name: "Featured collection",
      settings: [
        { type: "text", id: "title", label: "Section Title" },
        { type: "collection", id: "collection", label: "Collection" },
        { type: "range", id: "products_to_show", min: 2, max: 12, step: 1, label: "Products to Show" },
        { type: "range", id: "columns_desktop", min: 2, max: 5, step: 1, label: "Columns (Desktop)" },
        { type: "range", id: "columns_mobile", min: 1, max: 3, step: 1, label: "Columns (Mobile)" },
        { type: "checkbox", id: "show_vendor", label: "Show Vendor" },
        { type: "checkbox", id: "enable_quick_add", label: "Enable Quick Add" }
      ]
    }
  },
  rich_text: {
    id: "rich_text", label: "Rich Text", icon: "📝",
    category: "Content",
    description: "Formatted text content with optional heading and button",
    styles: ["centered", "left-aligned", "boxed", "editorial"],
    defaultSettings: {
      heading: "About Our Brand",
      content: "We believe in creating products that stand the test of time. Our commitment to quality craftsmanship and sustainable practices defines everything we do.",
      button_label: "Read More",
      button_link: "",
      heading_size: "h2"
    },
    schema: {
      name: "Rich text",
      settings: [
        { type: "text", id: "heading", label: "Heading" },
        { type: "richtext", id: "content", label: "Content" },
        { type: "text", id: "button_label", label: "Button Label" },
        { type: "url", id: "button_link", label: "Button Link" },
        { type: "select", id: "heading_size", label: "Heading Size", options: ["h1","h2","h3"] }
      ]
    }
  },
  announcement_bar: {
    id: "announcement_bar", label: "Announcement Bar", icon: "📢",
    category: "Navigation",
    description: "Top-of-page announcement with message and optional link",
    styles: ["solid", "gradient", "minimal", "bold"],
    defaultSettings: {
      text: "Free shipping on orders over $50",
      link_url: "/collections/all",
      link_label: "Shop Now",
      show_close: true,
      background_color: "#6c63ff"
    },
    schema: {
      name: "Announcement bar",
      settings: [
        { type: "text", id: "text", label: "Announcement Text" },
        { type: "url", id: "link_url", label: "Link URL" },
        { type: "text", id: "link_label", label: "Link Label" },
        { type: "checkbox", id: "show_close", label: "Show Close Button" },
        { type: "color", id: "background_color", label: "Background Color", default: "#6c63ff" }
      ]
    }
  },
  image_banner: {
    id: "image_banner", label: "Image Banner", icon: "🖼️",
    category: "Media",
    description: "Full-width image with optional text overlay",
    styles: ["parallax", "split", "centered", "edge-to-edge"],
    defaultSettings: {
      image_url: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1400&q=80",
      heading: "",
      subheading: "",
      height: "medium",
      adapt_image: false
    },
    schema: {
      name: "Image banner",
      settings: [
        { type: "image_picker", id: "image", label: "Image" },
        { type: "text", id: "heading", label: "Heading (optional)" },
        { type: "text", id: "subheading", label: "Subheading (optional)" },
        { type: "select", id: "height", label: "Banner Height", options: ["small","medium","large","full"] },
        { type: "checkbox", id: "adapt_image", label: "Adapt to First Image" }
      ]
    }
  },
  testimonials: {
    id: "testimonials", label: "Testimonials", icon: "💬",
    category: "Social Proof",
    description: "Customer testimonials with star ratings",
    styles: ["cards", "quote-wall", "slider", "minimal"],
    defaultSettings: {
      title: "What Our Customers Say",
      layout: "grid",
      columns: 3
    },
    schema: {
      name: "Testimonials",
      settings: [
        { type: "text", id: "title", label: "Section Title" },
        { type: "select", id: "layout", label: "Layout", options: ["grid","slider","masonry"] },
        { type: "range", id: "columns", min: 1, max: 4, step: 1, label: "Columns" }
      ],
      blocks: [
        { type: "testimonial", name: "Testimonial", settings: [
          { type: "text", id: "author", label: "Author Name" },
          { type: "text", id: "role", label: "Author Role/Company" },
          { type: "textarea", id: "text", label: "Testimonial Text" },
          { type: "range", id: "rating", min: 1, max: 5, step: 1, label: "Star Rating", default: 5 }
        ]}
      ]
    }
  },
  newsletter: {
    id: "newsletter", label: "Newsletter Signup", icon: "✉️",
    category: "Marketing",
    description: "Email capture section with customizable copy",
    styles: ["centered", "split", "banner", "minimal"],
    defaultSettings: {
      heading: "Join Our Community",
      subheading: "Subscribe for exclusive offers and early access to new collections.",
      placeholder: "Enter your email",
      button_label: "Subscribe",
      disclaimer: "By subscribing you agree to our Privacy Policy."
    },
    schema: {
      name: "Email signup",
      settings: [
        { type: "text", id: "heading", label: "Heading" },
        { type: "textarea", id: "subheading", label: "Subheading" },
        { type: "text", id: "placeholder", label: "Input Placeholder" },
        { type: "text", id: "button_label", label: "Button Label" },
        { type: "text", id: "disclaimer", label: "Disclaimer" }
      ]
    }
  },
  footer: {
    id: "footer", label: "Footer", icon: "⬇️",
    category: "Navigation",
    description: "Site footer with links, social icons, and copyright",
    styles: ["multi-column", "minimal", "editorial", "stacked"],
    defaultSettings: {
      show_social: true,
      show_payment_icons: true,
      copyright_text: "© 2024 Your Store. All rights reserved."
    },
    schema: {
      name: "Footer",
      settings: [
        { type: "checkbox", id: "show_social", label: "Show Social Icons" },
        { type: "checkbox", id: "show_payment_icons", label: "Show Payment Icons" },
        { type: "text", id: "copyright_text", label: "Copyright Text" }
      ]
    }
  }
};

const CATEGORIES = ["All", "Marketing", "Products", "Content", "Media", "Social Proof", "Navigation"];

// ============================================================
// STYLE VARIANTS DATA
// ============================================================
const STYLE_VARIANTS = {
  hero: {
    minimal: {
      label: "Minimal", preview: "#f5f5f5",
      css: `:root { --hero-bg: #ffffff; --hero-text: #111111; --hero-accent: #111111; --hero-btn-bg: #111111; --hero-btn-text: #ffffff; --hero-font-size: clamp(2.5rem, 5vw, 5rem); --hero-letter-spacing: -0.02em; }`,
      description: "Clean, white-space-forward design"
    },
    "modern-dark": {
      label: "Modern Dark", preview: "#1a1a2e",
      css: `:root { --hero-bg: #0d0d1a; --hero-text: #ffffff; --hero-accent: #6c63ff; --hero-btn-bg: #6c63ff; --hero-btn-text: #ffffff; --hero-font-size: clamp(3rem, 6vw, 6rem); --hero-letter-spacing: -0.03em; }`,
      description: "Dark, high-contrast, modern aesthetic"
    },
    luxury: {
      label: "Luxury", preview: "#1c1510",
      css: `:root { --hero-bg: #1c1510; --hero-text: #e8d5b0; --hero-accent: #c9a96e; --hero-btn-bg: transparent; --hero-btn-text: #c9a96e; --hero-font-size: clamp(2rem, 4vw, 4.5rem); --hero-letter-spacing: 0.1em; }`,
      description: "Premium, warm-toned luxury brand feel"
    },
    bold: {
      label: "Bold", preview: "#ff3c00",
      css: `:root { --hero-bg: #ff3c00; --hero-text: #ffffff; --hero-accent: #000000; --hero-btn-bg: #000000; --hero-btn-text: #ffffff; --hero-font-size: clamp(3.5rem, 7vw, 7rem); --hero-letter-spacing: -0.04em; }`,
      description: "High-energy, attention-grabbing design"
    },
    editorial: {
      label: "Editorial", preview: "#f0ebe3",
      css: `:root { --hero-bg: #f0ebe3; --hero-text: #2c2c2c; --hero-accent: #8b4513; --hero-btn-bg: transparent; --hero-btn-text: #2c2c2c; --hero-font-size: clamp(2rem, 4.5vw, 5rem); --hero-letter-spacing: 0.05em; }`,
      description: "Magazine-inspired, typographic focus"
    }
  },
  featured_collection: {
    grid: { label: "Grid", preview: "#ffffff", css: `:root { --fc-cols: 4; --fc-gap: 20px; --fc-card-radius: 8px; }`, description: "Clean product grid" },
    masonry: { label: "Masonry", preview: "#f9f9f9", css: `:root { --fc-cols: 3; --fc-gap: 16px; --fc-card-radius: 12px; }`, description: "Pinterest-style layout" },
    carousel: { label: "Carousel", preview: "#f5f5f5", css: `:root { --fc-cols: 4; --fc-gap: 24px; --fc-card-radius: 4px; }`, description: "Scrollable product row" },
    "minimal-list": { label: "Minimal List", preview: "#fafafa", css: `:root { --fc-cols: 2; --fc-gap: 32px; --fc-card-radius: 0; }`, description: "Editorial product list" }
  }
};

// ============================================================
// LIQUID TEMPLATES (Static, Reusable)
// ============================================================
const LIQUID_TEMPLATES = {
  "layout/theme.liquid": `<!doctype html>
<html class="no-js" lang="{{ request.locale.iso_code }}">
  <head>
    <meta charset="utf-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <meta name="theme-color" content="">
    <link rel="canonical" href="{{ canonical_url }}">
    <link rel="preconnect" href="https://cdn.shopify.com" crossorigin>
    {%- if settings.favicon != blank -%}
      <link rel="icon" type="image/png" href="{{ settings.favicon | image_url: width: 32, height: 32 }}">
    {%- endif -%}
    <title>{{ page_title }}{% if current_tags %} &ndash; tagged "{{ current_tags | join: ', ' }}"{% endif %}{% if current_page != 1 %} &ndash; Page {{ current_page }}{% endif %}{% unless page_title contains shop.name %} &ndash; {{ shop.name }}{% endunless %}</title>
    {% if page_description %}
      <meta name="description" content="{{ page_description | escape }}">
    {% endif %}
    {% render 'meta-tags' %}
    {{ content_for_header }}
    {{ 'base.css' | asset_url | stylesheet_tag }}
    {{ 'theme.css' | asset_url | stylesheet_tag }}
    <script>document.documentElement.className = document.documentElement.className.replace('no-js', 'js');</script>
  </head>
  <body class="gradient{% if settings.animations_reveal_on_scroll %} animate--page-load{% endif %}">
    <a class="skip-to-content-link button visually-hidden" href="#MainContent">Skip to content</a>
    {%- if settings.cart_type == 'notification' -%}
      {%- render 'cart-notification' -%}
    {%- endif -%}
    {% section 'announcement-bar' %}
    {% section 'header' %}
    <main id="MainContent" class="content-for-layout focus-none" role="main" tabindex="-1">
      {{ content_for_layout }}
    </main>
    {% section 'footer' %}
    <ul hidden id="a11y-refresh-page-message">
      <li>{{ 'accessibility.refresh_page' | t }}</li>
    </ul>
    <script src="{{ 'global.js' | asset_url }}" defer="defer"></script>
    {% if settings.predictive_search_enabled %}
      <script src="{{ 'predictive-search.js' | asset_url }}" defer="defer"></script>
    {% endif %}
  </body>
</html>`,

  "sections/hero.liquid": `{%- style -%}
  {{ section.settings.style_css }}
  .hero-{{ section.id }} {
    position: relative;
    {%- if section.settings.full_height -%}
      min-height: 100vh;
    {%- else -%}
      min-height: 60vh;
    {%- endif -%}
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: var(--hero-bg, #000);
    overflow: hidden;
  }
  .hero-{{ section.id }} .hero__media {
    position: absolute;
    inset: 0;
    z-index: 0;
  }
  .hero-{{ section.id }} .hero__media img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .hero-{{ section.id }} .hero__overlay {
    position: absolute;
    inset: 0;
    background: rgba(0,0,0,{{ section.settings.overlay_opacity | default: 0.4 }});
    z-index: 1;
  }
  .hero-{{ section.id }} .hero__content {
    position: relative;
    z-index: 2;
    text-align: {{ section.settings.text_align | default: 'center' }};
    padding: 40px 24px;
    max-width: 900px;
    margin: 0 auto;
  }
  .hero-{{ section.id }} .hero__heading {
    font-size: var(--hero-font-size, clamp(2.5rem, 5vw, 5rem));
    letter-spacing: var(--hero-letter-spacing, -0.02em);
    color: var(--hero-text, #fff);
    margin-bottom: 16px;
    line-height: 1.1;
    font-weight: 700;
  }
  .hero-{{ section.id }} .hero__subheading {
    font-size: clamp(1rem, 2vw, 1.25rem);
    color: var(--hero-text, #fff);
    opacity: 0.8;
    margin-bottom: 32px;
    max-width: 600px;
    margin-left: auto;
    margin-right: auto;
  }
  .hero-{{ section.id }} .hero__buttons {
    display: flex;
    gap: 16px;
    justify-content: {{ section.settings.text_align | default: 'center' }};
    flex-wrap: wrap;
  }
  .hero-{{ section.id }} .hero__btn-primary {
    padding: 14px 32px;
    background: var(--hero-btn-bg, #fff);
    color: var(--hero-btn-text, #000);
    border: 2px solid var(--hero-btn-bg, #fff);
    font-size: 14px;
    font-weight: 700;
    text-decoration: none;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    transition: all 0.2s ease;
  }
  .hero-{{ section.id }} .hero__btn-primary:hover {
    opacity: 0.85;
    transform: translateY(-2px);
  }
  .hero-{{ section.id }} .hero__btn-secondary {
    padding: 14px 32px;
    background: transparent;
    color: var(--hero-text, #fff);
    border: 2px solid var(--hero-text, #fff);
    font-size: 14px;
    font-weight: 700;
    text-decoration: none;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    transition: all 0.2s ease;
  }
  .hero-{{ section.id }} .hero__btn-secondary:hover {
    background: var(--hero-text, #fff);
    color: var(--hero-bg, #000);
  }
{%- endstyle -%}

<section class="hero-{{ section.id }}" id="Hero-{{ section.id }}">
  {%- if section.settings.image != blank -%}
    <div class="hero__media">
      {{- section.settings.image | image_url: width: 1920 | image_tag: loading: 'eager', fetchpriority: 'high', class: 'hero__image' -}}
    </div>
  {%- endif -%}
  <div class="hero__overlay"></div>
  <div class="hero__content">
    {%- if section.settings.heading != blank -%}
      <h1 class="hero__heading">{{ section.settings.heading }}</h1>
    {%- endif -%}
    {%- if section.settings.subheading != blank -%}
      <p class="hero__subheading">{{ section.settings.subheading }}</p>
    {%- endif -%}
    {%- if section.settings.button_primary != blank or section.settings.button_secondary != blank -%}
      <div class="hero__buttons">
        {%- if section.settings.button_primary != blank -%}
          <a href="{{ section.settings.button_primary_link | default: '/collections/all' }}" class="hero__btn-primary">
            {{ section.settings.button_primary }}
          </a>
        {%- endif -%}
        {%- if section.settings.button_secondary != blank -%}
          <a href="{{ section.settings.button_secondary_link | default: '/pages/about' }}" class="hero__btn-secondary">
            {{ section.settings.button_secondary }}
          </a>
        {%- endif -%}
      </div>
    {%- endif -%}
  </div>
</section>

{% schema %}
{
  "name": "Hero",
  "tag": "section",
  "class": "section",
  "disabled_on": { "groups": ["header", "footer"] },
  "settings": [
    { "type": "image_picker", "id": "image", "label": "Background Image" },
    { "type": "range", "id": "overlay_opacity", "min": 0, "max": 1, "step": 0.1, "label": "Image Overlay Opacity", "default": 0.4 },
    { "type": "text", "id": "heading", "default": "Welcome to our store", "label": "Heading" },
    { "type": "text", "id": "subheading", "label": "Subheading" },
    { "type": "text", "id": "button_primary", "label": "Primary Button Label", "default": "Shop now" },
    { "type": "url", "id": "button_primary_link", "label": "Primary Button Link" },
    { "type": "text", "id": "button_secondary", "label": "Secondary Button Label" },
    { "type": "url", "id": "button_secondary_link", "label": "Secondary Button Link" },
    { "type": "select", "id": "text_align", "options": [{"value":"left","label":"Left"},{"value":"center","label":"Center"},{"value":"right","label":"Right"}], "default": "center", "label": "Text Alignment" },
    { "type": "checkbox", "id": "full_height", "default": true, "label": "Full Screen Height" },
    { "type": "textarea", "id": "style_css", "label": "Style CSS (auto-generated)" }
  ],
  "presets": [{ "name": "Hero" }]
}
{% endschema %}`,

  "sections/featured-collection.liquid": `{%- style -%}
  .section-{{ section.id }}-padding {
    padding-top: {{ section.settings.padding_top }}px;
    padding-bottom: {{ section.settings.padding_bottom }}px;
  }
  @media screen and (max-width: 749px) {
    .section-{{ section.id }}-padding {
      padding-top: {{ section.settings.padding_top | times: 0.75 | round: 0 }}px;
      padding-bottom: {{ section.settings.padding_bottom | times: 0.75 | round: 0 }}px;
    }
  }
{%- endstyle -%}

{{ 'component-card.css' | asset_url | stylesheet_tag }}
{{ 'component-price.css' | asset_url | stylesheet_tag }}

{%- if section.settings.quick_add == 'bulk' -%}
  {{ 'quantity-popover.css' | asset_url | stylesheet_tag }}
  <script src="{{ 'quantity-popover.js' | asset_url }}" defer="defer"></script>
{%- endif -%}

{%- liquid
  assign products_to_display = section.settings.collection.all_products_count

  if section.settings.collection.all_products_count > section.settings.products_to_show
    assign products_to_display = section.settings.products_to_show
  endif

  assign columns_desktop_int = section.settings.columns_desktop | plus: 0
  assign show_mobile_slider = false
  if section.settings.swipe_on_mobile and products_to_display > 1
    assign show_mobile_slider = true
  endif
  assign show_desktop_slider = false
  if section.settings.enable_desktop_slider and columns_desktop_int < products_to_display
    assign show_desktop_slider = true
  endif
-%}

<div class="color-{{ section.settings.color_scheme }} isolate gradient">
  <div class="collection page-width section-{{ section.id }}-padding{% if section.settings.full_width %} collection--full-width{% endif %}">
    <div class="title-wrapper-with-link{% if show_mobile_slider %} title-wrapper--self-padded-tablet-down{% else %} page-width{% endif %}{% if section.settings.title == blank %} title-wrapper--no-heading{% endif %}">
      <h2 class="title inline-richtext {{ section.settings.heading_size }}{% if settings.animations_reveal_on_scroll %} scroll-trigger animate--slide-in{% endif %}">
        {{ section.settings.title }}
      </h2>
    </div>
    <slider-component class="slider-mobile-gutter{% if section.settings.full_width %} page-width{% endif %}">
      <ul class="grid product-grid contains-card contains-card--product{% if settings.card_style == 'standard' %} contains-card--standard{% endif %} grid--{{ section.settings.columns_desktop }}-col-desktop{% if section.settings.collection == blank %} grid--2-col-tablet-down{% else %}{% if products_to_display < 2 %} grid--1-col-tablet-down{% else %} grid--2-col-tablet-down{% endif %}{% endif %}{% if show_mobile_slider or show_desktop_slider %} slider{% if show_desktop_slider %} slider--desktop{% endif %}{% if show_mobile_slider %} slider--tablet grid--peek{% endif %}{% endif %}" id="Slider-{{ section.id }}" role="list">
        {%- if section.settings.collection == blank -%}
          {%- for i in (1..products_to_display) -%}
            <li class="grid__item{% if show_mobile_slider or show_desktop_slider %} slider__slide{% endif %}{% if settings.animations_reveal_on_scroll %} scroll-trigger animate--slide-in{% endif %}">
              {%- assign placeholder_image = 'product-apparel-' | append: forloop.rindex -%}
              {% render 'card-product', show_secondary_image: section.settings.show_secondary_image, show_vendor: section.settings.show_vendor, show_rating: section.settings.show_rating, lazy_load: false, placeholder_image: placeholder_image %}
            </li>
          {%- endfor -%}
        {%- else -%}
          {%- for product in section.settings.collection.products limit: products_to_display -%}
            <li class="grid__item{% if show_mobile_slider or show_desktop_slider %} slider__slide{% endif %}{% if settings.animations_reveal_on_scroll %} scroll-trigger animate--slide-in{% endif %}">
              {% render 'card-product', card_product: product, media_aspect_ratio: section.settings.image_ratio, show_secondary_image: section.settings.show_secondary_image, show_vendor: section.settings.show_vendor, show_rating: section.settings.show_rating, lazy_load: false, show_quick_add: section.settings.enable_quick_add, section_id: section.id %}
            </li>
          {%- endfor -%}
        {%- endif -%}
      </ul>
    </slider-component>
  </div>
</div>

{% schema %}
{
  "name": "Featured collection",
  "tag": "section",
  "class": "section",
  "settings": [
    { "type": "inline_richtext", "id": "title", "default": "Featured collection", "label": "Heading" },
    { "type": "select", "id": "heading_size", "options": [{"value":"h2","label":"Small"},{"value":"h1","label":"Medium"},{"value":"h0","label":"Large"}], "default": "h1", "label": "Heading size" },
    { "type": "collection", "id": "collection", "label": "Collection" },
    { "type": "range", "id": "products_to_show", "min": 2, "max": 25, "step": 1, "default": 4, "label": "Maximum products to show" },
    { "type": "range", "id": "columns_desktop", "min": 1, "max": 5, "step": 1, "default": 4, "label": "Number of columns on desktop" },
    { "type": "checkbox", "id": "full_width", "default": false, "label": "Make section full width" },
    { "type": "checkbox", "id": "show_secondary_image", "default": false, "label": "Show second image on hover" },
    { "type": "checkbox", "id": "show_vendor", "default": false, "label": "Show vendor" },
    { "type": "checkbox", "id": "enable_quick_add", "default": false, "label": "Enable quick add button" },
    { "type": "range", "id": "padding_top", "min": 0, "max": 100, "step": 4, "unit": "px", "label": "Top padding", "default": 36 },
    { "type": "range", "id": "padding_bottom", "min": 0, "max": 100, "step": 4, "unit": "px", "label": "Bottom padding", "default": 36 }
  ],
  "presets": [{ "name": "Featured collection" }]
}
{% endschema %}`
};

// ============================================================
// THEME ASSEMBLY ENGINE
// ============================================================
class ThemeAssembler {
  constructor(layoutJSON, themeName) {
    this.layout = layoutJSON;
    this.themeName = themeName;
    this.files = {};
  }

  buildIndexTemplate() {
    const sectionsObj = {};
    const order = [];
    this.layout.sections.forEach((section, i) => {
      const key = `${section.component}_${i}`;
      order.push(key);
      sectionsObj[key] = {
        type: section.component,
        settings: {
          ...section.settings,
          style_css: this.getStyleCSS(section.component, section.style)
        }
      };
    });
    return { sections: sectionsObj, order };
  }

  getStyleCSS(component, style) {
    const variants = STYLE_VARIANTS[component];
    if (variants && variants[style]) return variants[style].css;
    return "";
  }

  buildSettingsSchema() {
    return [
      { name: "theme_info", theme_name: this.themeName, theme_version: "1.0.0", theme_author: "Shopify Theme Builder", theme_documentation_url: "https://help.shopify.com", theme_support_url: "https://help.shopify.com" },
      { name: "Colors", settings: [
        { type: "color", id: "color_primary", label: "Primary Color", default: "#6c63ff" },
        { type: "color", id: "color_secondary", label: "Secondary Color", default: "#111111" },
        { type: "color", id: "color_background", label: "Background Color", default: "#ffffff" },
        { type: "color", id: "color_text", label: "Body Text Color", default: "#333333" }
      ]},
      { name: "Typography", settings: [
        { type: "font_picker", id: "font_heading", label: "Headings Font", default: "helvetica_n4" },
        { type: "font_picker", id: "font_body", label: "Body Font", default: "helvetica_n4" }
      ]},
      { name: "Layout", settings: [
        { type: "select", id: "page_width", label: "Page Width", default: "1200px", options: [{ value: "1000px", label: "Narrow (1000px)" }, { value: "1200px", label: "Default (1200px)" }, { value: "1400px", label: "Wide (1400px)" }] },
        { type: "range", id: "spacing_sections", min: 0, max: 100, step: 4, unit: "px", label: "Vertical Space Between Sections", default: 0 }
      ]},
      { name: "Favicon", settings: [{ type: "image_picker", id: "favicon", label: "Favicon Image" }] }
    ];
  }

  buildSettingsData() {
    return {
      current: {
        color_primary: "#6c63ff",
        color_secondary: "#111111",
        color_background: "#ffffff",
        color_text: "#333333",
        font_heading: "helvetica_n4",
        font_body: "helvetica_n4",
        page_width: "1200px",
        spacing_sections: 0
      }
    };
  }

  buildBaseCSS() {
    return `/* Theme: ${this.themeName} */
/* Generated by Shopify Theme Builder */

*, *::before, *::after { box-sizing: border-box; }

:root {
  --page-width: {{ settings.page_width | default: '1200px' }};
  --color-primary: {{ settings.color_primary | default: '#6c63ff' }};
  --color-secondary: {{ settings.color_secondary | default: '#111' }};
  --color-bg: {{ settings.color_background | default: '#fff' }};
  --color-text: {{ settings.color_text | default: '#333' }};
  --spacing-sections: {{ settings.spacing_sections | default: 0 }}px;
}

html { scroll-behavior: smooth; }
body { font-family: var(--font-body-family); background: var(--color-bg); color: var(--color-text); margin: 0; }
.page-width { max-width: var(--page-width); margin: 0 auto; padding: 0 24px; }
img { max-width: 100%; height: auto; display: block; }
a { color: inherit; text-decoration: none; }
`;
  }

  assemble() {
    // Layout / theme skeleton
    this.files["layout/theme.liquid"] = LIQUID_TEMPLATES["layout/theme.liquid"];

    // Section Liquid files
    this.layout.sections.forEach(section => {
      const key = `sections/${section.component}.liquid`;
      if (LIQUID_TEMPLATES[`sections/${section.component}.liquid`]) {
        this.files[key] = LIQUID_TEMPLATES[`sections/${section.component}.liquid`];
      } else {
        this.files[key] = this.generateGenericSection(section);
      }
    });

    // Templates
    this.files["templates/index.json"] = JSON.stringify(this.buildIndexTemplate(), null, 2);
    this.files["templates/collection.json"] = JSON.stringify({ sections: { main: { type: "main-collection-product-grid", settings: { products_per_page: 12 } } }, order: ["main"] }, null, 2);
    this.files["templates/product.json"] = JSON.stringify({ sections: { main: { type: "main-product", settings: {} } }, order: ["main"] }, null, 2);
    this.files["templates/cart.json"] = JSON.stringify({ sections: { main: { type: "main-cart-items", settings: {} } }, order: ["main"] }, null, 2);
    this.files["templates/page.json"] = JSON.stringify({ sections: { main: { type: "main-page", settings: {} } }, order: ["main"] }, null, 2);
    this.files["templates/404.json"] = JSON.stringify({ sections: { main: { type: "main-404", settings: {} } }, order: ["main"] }, null, 2);
    this.files["templates/search.json"] = JSON.stringify({ sections: { main: { type: "main-search", settings: {} } }, order: ["main"] }, null, 2);
    this.files["templates/blog.json"] = JSON.stringify({ sections: { main: { type: "main-blog", settings: {} } }, order: ["main"] }, null, 2);
    this.files["templates/article.json"] = JSON.stringify({ sections: { main: { type: "main-article", settings: {} } }, order: ["main"] }, null, 2);
    this.files["templates/password.json"] = JSON.stringify({ sections: { main: { type: "main-password-header", settings: {} } }, order: ["main"] }, null, 2);

    // Config
    this.files["config/settings_schema.json"] = JSON.stringify(this.buildSettingsSchema(), null, 2);
    this.files["config/settings_data.json"] = JSON.stringify(this.buildSettingsData(), null, 2);

    // Assets
    this.files["assets/theme.css"] = this.buildBaseCSS();
    this.files["assets/base.css"] = `/* Base reset & utilities - Generated */\n* { margin: 0; padding: 0; box-sizing: border-box; }\n`;
    this.files["assets/global.js"] = `// Theme global JS\ndocument.documentElement.className = document.documentElement.className.replace('no-js', 'js');\n`;

    // Locales
    this.files["locales/en.default.json"] = JSON.stringify({
      general: { accessibility: { skip_to_text_link: "Skip to content", close: "Close", refresh_page: "Page updated. To see your changes, click here." } },
      products: { product: { add_to_cart: "Add to cart", sold_out: "Sold out", unavailable: "Unavailable" } },
      cart: { general: { title: "Your cart", empty: "Your cart is currently empty.", checkout: "Proceed to checkout" } }
    }, null, 2);

    // Snippets
    this.files["snippets/meta-tags.liquid"] = `{%- comment -%}Meta tags snippet{%- endcomment -%}\n<meta name="robots" content="index, follow">\n`;

    return this.files;
  }

  generateGenericSection(section) {
    const comp = COMPONENTS[section.component];
    if (!comp) return `{%- comment -%}Section: ${section.component}{%- endcomment -%}\n<section class="section-${section.component}">\n  <div class="page-width">\n    <p>{{ section.settings.heading }}</p>\n  </div>\n</section>\n{% schema %}\n{"name":"${comp?.label || section.component}","settings":[{"type":"text","id":"heading","label":"Heading","default":"Section"}],"presets":[{"name":"${comp?.label || section.component}"}]}\n{% endschema %}`;
    return `{%- comment -%}\n  Section: ${comp.label}\n  Description: ${comp.description}\n{%- endcomment -%}

<section class="section-${section.component} section-{{ section.id }}">
  <div class="page-width">
    {%- if section.settings.heading != blank -%}
      <h2 class="section__heading">{{ section.settings.heading }}</h2>
    {%- endif -%}
    {%- if section.settings.subheading != blank -%}
      <p class="section__subheading">{{ section.settings.subheading }}</p>
    {%- endif -%}
  </div>
</section>

{% schema %}
${JSON.stringify({ name: comp.label, tag: "section", class: "section", settings: comp.schema.settings, presets: [{ name: comp.label }] }, null, 2)}
{% endschema %}`;
  }
}

// ============================================================
// INITIAL STATE
// ============================================================
const INITIAL_LAYOUT = {
  page: "index",
  themeName: "My Shopify Theme",
  sections: [
    {
      id: "s1",
      component: "announcement_bar",
      style: "solid",
      settings: { ...COMPONENTS.announcement_bar.defaultSettings }
    },
    {
      id: "s2",
      component: "hero",
      style: "modern-dark",
      settings: { ...COMPONENTS.hero.defaultSettings }
    },
    {
      id: "s3",
      component: "featured_collection",
      style: "grid",
      settings: { ...COMPONENTS.featured_collection.defaultSettings }
    },
    {
      id: "s4",
      component: "rich_text",
      style: "centered",
      settings: { ...COMPONENTS.rich_text.defaultSettings }
    }
  ]
};

// ============================================================
// CANVAS PREVIEW RENDERERS
// ============================================================
const PreviewRenderers = {
  announcement_bar: (section) => `
    <div style="background:${section.settings.background_color || '#6c63ff'};color:white;text-align:center;padding:10px 20px;font-size:13px;font-weight:500;display:flex;align-items:center;justify-content:center;gap:12px;">
      <span>${section.settings.text || 'Announcement text'}</span>
      ${section.settings.link_label ? `<a href="#" style="color:white;font-weight:700;text-decoration:underline;">${section.settings.link_label} →</a>` : ''}
    </div>`,

  hero: (section) => {
    const styleData = STYLE_VARIANTS.hero?.[section.style] || {};
    const bg = section.style === "minimal" ? "#f5f5f5" : section.style === "luxury" ? "#1c1510" : section.style === "bold" ? "#ff3c00" : section.style === "editorial" ? "#f0ebe3" : "#0d0d1a";
    const tc = section.style === "minimal" ? "#111" : section.style === "editorial" ? "#2c2c2c" : "#ffffff";
    const ac = section.style === "luxury" ? "#c9a96e" : section.style === "bold" ? "#000" : "#6c63ff";
    const btnBg = section.style === "minimal" ? "#111" : section.style === "luxury" ? "transparent" : section.style === "editorial" ? "transparent" : section.style === "bold" ? "#000" : "#6c63ff";
    const btnBorder = section.style === "luxury" ? "#c9a96e" : section.style === "editorial" ? "#2c2c2c" : btnBg;
    const btnColor = section.style === "luxury" ? "#c9a96e" : section.style === "editorial" ? "#2c2c2c" : "#fff";
    return `
    <div style="min-height:340px;background:${bg};display:flex;align-items:center;justify-content:center;text-align:${section.settings.text_align || 'center'};padding:60px 40px;position:relative;overflow:hidden;">
      ${section.settings.image_url ? `<div style="position:absolute;inset:0;background:url(${section.settings.image_url}) center/cover;opacity:0.35;"></div>` : ''}
      <div style="position:relative;z-index:1;max-width:700px;">
        <h1 style="color:${tc};font-size:clamp(2rem,5vw,3.5rem);font-weight:800;margin-bottom:16px;line-height:1.1;letter-spacing:-0.02em;">${section.settings.heading || 'Hero Heading'}</h1>
        <p style="color:${tc};opacity:0.75;font-size:1.1rem;margin-bottom:32px;max-width:500px;margin-left:auto;margin-right:auto;">${section.settings.subheading || ''}</p>
        <div style="display:flex;gap:14px;justify-content:center;flex-wrap:wrap;">
          ${section.settings.button_primary ? `<a style="padding:14px 32px;background:${btnBg};color:${btnColor};border:2px solid ${btnBorder};font-size:12px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;text-decoration:none;">${section.settings.button_primary}</a>` : ''}
          ${section.settings.button_secondary ? `<a style="padding:14px 32px;background:transparent;color:${tc};border:2px solid ${tc};opacity:0.8;font-size:12px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;text-decoration:none;">${section.settings.button_secondary}</a>` : ''}
        </div>
      </div>
    </div>`;
  },

  featured_collection: (section) => `
    <div style="padding:48px 32px;background:#fafafa;">
      <h2 style="text-align:center;margin-bottom:32px;font-size:1.75rem;font-weight:700;color:#111;">${section.settings.title || 'Featured Products'}</h2>
      <div style="display:grid;grid-template-columns:repeat(${section.settings.columns_desktop || 4},1fr);gap:20px;">
        ${[1,2,3,4].map(i => `
          <div style="background:white;border-radius:8px;overflow:hidden;box-shadow:0 2px 12px rgba(0,0,0,0.08);">
            <div style="height:200px;background:linear-gradient(135deg,#e0e0e0,#c8c8c8);display:flex;align-items:center;justify-content:center;font-size:2rem;">🛍️</div>
            <div style="padding:16px;">
              <div style="height:12px;background:#e5e5e5;border-radius:4px;margin-bottom:8px;"></div>
              <div style="height:10px;background:#f0f0f0;border-radius:4px;width:60%;margin-bottom:12px;"></div>
              <div style="font-weight:700;color:#111;">$49.00</div>
            </div>
          </div>`).join('')}
      </div>
    </div>`,

  rich_text: (section) => `
    <div style="padding:64px 32px;max-width:700px;margin:0 auto;text-align:center;">
      <h2 style="font-size:1.875rem;font-weight:700;color:#111;margin-bottom:20px;">${section.settings.heading || 'Rich Text Heading'}</h2>
      <p style="color:#555;line-height:1.8;font-size:1rem;margin-bottom:28px;">${section.settings.content || 'Your content goes here.'}</p>
      ${section.settings.button_label ? `<a href="#" style="display:inline-block;padding:12px 28px;background:#111;color:white;font-size:13px;font-weight:700;letter-spacing:0.05em;text-transform:uppercase;text-decoration:none;">${section.settings.button_label}</a>` : ''}
    </div>`,

  image_banner: (section) => `
    <div style="height:320px;background:url(${section.settings.image_url || 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800'}) center/cover;display:flex;align-items:center;justify-content:center;">
      ${section.settings.heading ? `<div style="background:rgba(0,0,0,0.5);color:white;padding:20px 40px;text-align:center;"><h2 style="margin:0;font-size:1.5rem;">${section.settings.heading}</h2></div>` : ''}
    </div>`,

  testimonials: (section) => `
    <div style="padding:48px 32px;background:#f8f8f8;">
      <h2 style="text-align:center;margin-bottom:32px;font-size:1.75rem;font-weight:700;">${section.settings.title || 'Testimonials'}</h2>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:20px;">
        ${["Great product!", "Absolutely love it", "Fast shipping, perfect quality"].map((t, i) => `
          <div style="background:white;border-radius:12px;padding:24px;box-shadow:0 2px 12px rgba(0,0,0,0.06);">
            <div style="color:#f59e0b;margin-bottom:12px;font-size:1.1rem;">★★★★★</div>
            <p style="color:#333;font-size:0.9rem;line-height:1.7;margin-bottom:16px;">"${t} — worth every penny."</p>
            <div style="font-weight:600;font-size:0.85rem;">Customer ${i + 1}</div>
          </div>`).join('')}
      </div>
    </div>`,

  newsletter: (section) => `
    <div style="padding:64px 32px;text-align:center;background:linear-gradient(135deg,#667eea,#764ba2);color:white;">
      <h2 style="font-size:2rem;font-weight:700;margin-bottom:12px;">${section.settings.heading || 'Join Our List'}</h2>
      <p style="opacity:0.85;margin-bottom:28px;">${section.settings.subheading || ''}</p>
      <div style="display:flex;gap:12px;max-width:420px;margin:0 auto;">
        <input style="flex:1;padding:12px 16px;border:none;border-radius:6px;font-size:14px;" placeholder="${section.settings.placeholder || 'Your email'}" />
        <button style="padding:12px 24px;background:white;color:#764ba2;border:none;border-radius:6px;font-weight:700;cursor:pointer;">${section.settings.button_label || 'Subscribe'}</button>
      </div>
    </div>`,

  footer: (section) => `
    <div style="background:#111;color:#aaa;padding:48px 32px;margin-top:20px;">
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:32px;margin-bottom:40px;">
        <div>
          <div style="color:white;font-weight:700;margin-bottom:16px;font-size:1rem;">Shop</div>
          ${["All Products","New Arrivals","Best Sellers","Sale"].map(l => `<div style="margin-bottom:8px;font-size:13px;">${l}</div>`).join('')}
        </div>
        <div>
          <div style="color:white;font-weight:700;margin-bottom:16px;font-size:1rem;">About</div>
          ${["Our Story","Sustainability","Press","Careers"].map(l => `<div style="margin-bottom:8px;font-size:13px;">${l}</div>`).join('')}
        </div>
        <div>
          <div style="color:white;font-weight:700;margin-bottom:16px;font-size:1rem;">Support</div>
          ${["FAQ","Shipping","Returns","Contact"].map(l => `<div style="margin-bottom:8px;font-size:13px;">${l}</div>`).join('')}
        </div>
        <div>
          <div style="color:white;font-weight:700;margin-bottom:16px;font-size:1rem;">Connect</div>
          <div style="display:flex;gap:12px;font-size:1.25rem;">📱 📸 🐦 📌</div>
        </div>
      </div>
      <div style="border-top:1px solid #333;padding-top:24px;text-align:center;font-size:12px;">${section.settings.copyright_text || '© 2024 Your Store'}</div>
    </div>`
};

// ============================================================
// ZIP GENERATOR (using JSZip via CDN simulation)
// ============================================================
async function generateThemeZip(layout) {
  const assembler = new ThemeAssembler(layout, layout.themeName || "My Theme");
  const files = assembler.assemble();

  // Build a blob with a simple ZIP-like structure
  // We'll create a proper downloadable text representation
  const manifest = Object.keys(files).map(path => ({ path, size: files[path].length }));

  // Since we can't use JSZip in this env, we create a JSON manifest + individual file viewer
  return { files, manifest };
}

// ============================================================
// AI GENERATION ENGINE
// ============================================================
async function generateWithAI(prompt, currentLayout) {
  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1000,
        system: `You are a Shopify theme layout architect. You generate layout JSON for Shopify themes.
Available components: ${Object.keys(COMPONENTS).join(', ')}.
Available styles per component:
${Object.entries(COMPONENTS).map(([k, v]) => `- ${k}: ${v.styles.join(', ')}`).join('\n')}

ALWAYS respond with ONLY valid JSON in this exact format (no other text, no markdown):
{
  "sections": [
    {
      "id": "unique_id",
      "component": "component_name",
      "style": "style_name",
      "settings": { key: value pairs based on component defaults }
    }
  ],
  "explanation": "brief description of what was generated"
}`,
        messages: [{
          role: "user",
          content: `Current layout has ${currentLayout.sections.length} sections. User request: "${prompt}". Generate appropriate sections to add or suggest a full page layout.`
        }]
      })
    });
    const data = await response.json();
    const text = data.content?.map(b => b.text || "").join("") || "";
    const clean = text.replace(/```json|```/g, "").trim();
    try {
      return JSON.parse(clean);
    } catch { return null; }
  } catch (err) {
    console.error("AI error:", err);
    return null;
  }
}

// ============================================================
// NOTIFICATION COMPONENT
// ============================================================
function Notification({ message, type, onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3500);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className={`notification ${type}`}>
      <span>{type === "success" ? "✓" : type === "error" ? "✕" : "ℹ"}</span>
      {message}
    </div>
  );
}

// ============================================================
// LEFT PANEL: Component Library
// ============================================================
function ComponentLibrary({ onAddComponent }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [dragging, setDragging] = useState(null);

  const filtered = Object.values(COMPONENTS).filter(c => {
    const matchSearch = c.label.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === "All" || c.category === category;
    return matchSearch && matchCat;
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", gap: 0 }}>
      {/* Header */}
      <div style={{ padding: "16px 16px 12px", borderBottom: "1px solid var(--border)" }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: "var(--text-secondary)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 10 }}>Components</div>
        <input
          className="input"
          placeholder="Search components..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ fontSize: 12 }}
        />
      </div>

      {/* Categories */}
      <div style={{ padding: "10px 12px", borderBottom: "1px solid var(--border)", display: "flex", flexWrap: "wrap", gap: 4 }}>
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            style={{
              padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600,
              cursor: "pointer", transition: "all 0.15s", fontFamily: "var(--font-ui)",
              background: category === cat ? "var(--accent)" : "transparent",
              color: category === cat ? "white" : "var(--text-secondary)",
              border: `1px solid ${category === cat ? "var(--accent)" : "var(--border)"}`,
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Component List */}
      <div style={{ flex: 1, overflowY: "auto", padding: 12, display: "flex", flexDirection: "column", gap: 8 }}>
        {filtered.map(comp => (
          <div
            key={comp.id}
            draggable
            onDragStart={() => setDragging(comp.id)}
            onDragEnd={() => setDragging(null)}
            style={{
              padding: "12px 14px", borderRadius: "var(--radius-md)",
              background: dragging === comp.id ? "var(--accent-soft)" : "var(--bg-elevated)",
              border: `1px solid ${dragging === comp.id ? "var(--accent)" : "var(--border)"}`,
              cursor: "grab", transition: "all 0.15s",
            }}
            onMouseEnter={e => { if (dragging !== comp.id) { e.currentTarget.style.borderColor = "var(--accent)"; e.currentTarget.style.transform = "translateY(-1px)"; } }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.transform = "translateY(0)"; }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 16 }}>{comp.icon}</span>
                <span style={{ fontSize: 13, fontWeight: 700, color: "var(--text-primary)" }}>{comp.label}</span>
              </div>
              <button
                onClick={() => onAddComponent(comp.id)}
                style={{ width: 22, height: 22, borderRadius: 4, background: "var(--accent-soft)", border: "1px solid rgba(108,99,255,0.3)", color: "var(--accent)", cursor: "pointer", fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}
              >+</button>
            </div>
            <div style={{ fontSize: 11, color: "var(--text-muted)", lineHeight: 1.4 }}>{comp.description}</div>
            <div style={{ display: "flex", gap: 4, marginTop: 8, flexWrap: "wrap" }}>
              <span className="tag tag-amber">{comp.category}</span>
              <span className="tag" style={{ background: "transparent", color: "var(--text-muted)", border: "1px solid var(--border)", fontSize: 10 }}>{comp.styles.length} styles</span>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: 32, color: "var(--text-muted)", fontSize: 13 }}>No components found</div>
        )}
      </div>
    </div>
  );
}

// ============================================================
// RIGHT PANEL: Settings Editor
// ============================================================
function SettingsPanel({ section, onUpdate, onDelete, onDuplicate }) {
  const comp = COMPONENTS[section?.component];
  if (!section || !comp) return (
    <div style={{ padding: 24, textAlign: "center", color: "var(--text-muted)" }}>
      <div style={{ fontSize: 32, marginBottom: 12 }}>👆</div>
      <div style={{ fontSize: 13 }}>Select a section to edit its settings</div>
    </div>
  );

  const [activeTab, setActiveTab] = useState("settings");

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      {/* Header */}
      <div style={{ padding: "14px 16px", borderBottom: "1px solid var(--border)" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 16 }}>{comp.icon}</span>
              <span style={{ fontSize: 14, fontWeight: 700 }}>{comp.label}</span>
            </div>
            <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>{section.id}</div>
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            <button className="icon-btn" onClick={onDuplicate} title="Duplicate" style={{ fontSize: 12 }}>⧉</button>
            <button className="icon-btn" onClick={onDelete} title="Delete" style={{ color: "var(--red)" }}>✕</button>
          </div>
        </div>
        <div className="tabs">
          {["settings", "style", "schema"].map(t => (
            <button key={t} className={`tab ${activeTab === t ? "active" : ""}`} onClick={() => setActiveTab(t)}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: 14 }}>
        {activeTab === "settings" && (
          <div className="slide-in" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {comp.schema.settings.map(setting => (
              <SettingField
                key={setting.id}
                setting={setting}
                value={section.settings[setting.id]}
                onChange={val => onUpdate({ settings: { ...section.settings, [setting.id]: val } })}
              />
            ))}
          </div>
        )}

        {activeTab === "style" && (
          <div className="slide-in">
            <div style={{ marginBottom: 14 }}>
              <span className="label">Style Variant</span>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {comp.styles.map(s => (
                  <button
                    key={s}
                    className={`style-pill ${section.style === s ? "active" : ""}`}
                    onClick={() => onUpdate({ style: s })}
                  >{s}</button>
                ))}
              </div>
            </div>

            {STYLE_VARIANTS[section.component]?.[section.style] && (
              <div style={{ marginTop: 16 }}>
                <span className="label">Active Style Details</span>
                <div style={{ background: "var(--bg-base)", borderRadius: "var(--radius-md)", padding: 12, border: "1px solid var(--border)", marginBottom: 12 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                    <div style={{ width: 36, height: 36, borderRadius: 6, background: STYLE_VARIANTS[section.component][section.style].preview, border: "2px solid var(--border-bright)", flexShrink: 0 }}></div>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 700 }}>{STYLE_VARIANTS[section.component][section.style].label}</div>
                      <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{STYLE_VARIANTS[section.component][section.style].description}</div>
                    </div>
                  </div>
                </div>
                <span className="label">Generated CSS Variables</span>
                <div className="code-block" style={{ fontSize: 10 }}>
                  {STYLE_VARIANTS[section.component][section.style].css.split(';').filter(Boolean).map((line, i) => (
                    <div key={i} style={{ color: "var(--text-secondary)" }}>
                      {line.trim().includes('--') ? (
                        <span>
                          <span style={{ color: "#82aaff" }}>{line.split(':')[0].trim()}</span>
                          <span>: </span>
                          <span style={{ color: "var(--green)" }}>{line.split(':').slice(1).join(':').trim()}</span>
                          <span>;</span>
                        </span>
                      ) : line.trim()}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === "schema" && (
          <div className="slide-in">
            <span className="label">Shopify Section Schema</span>
            <div className="code-block">
              <pre style={{ whiteSpace: "pre-wrap", fontSize: 10 }}>
                {JSON.stringify(comp.schema, null, 2)}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function SettingField({ setting, value, onChange }) {
  const v = value !== undefined ? value : setting.default;

  if (setting.type === "text" || setting.type === "url") return (
    <div>
      <span className="label">{setting.label}</span>
      <input className="input" value={v || ""} onChange={e => onChange(e.target.value)} placeholder={`Enter ${setting.label.toLowerCase()}...`} />
    </div>
  );

  if (setting.type === "textarea" || setting.type === "richtext") return (
    <div>
      <span className="label">{setting.label}</span>
      <textarea className="input" value={v || ""} onChange={e => onChange(e.target.value)} rows={3} />
    </div>
  );

  if (setting.type === "checkbox") return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <span style={{ fontSize: 13, color: "var(--text-secondary)" }}>{setting.label}</span>
      <div
        onClick={() => onChange(!v)}
        style={{
          width: 36, height: 20, borderRadius: 10, cursor: "pointer", transition: "all 0.2s",
          background: v ? "var(--accent)" : "var(--bg-active)",
          position: "relative", border: "1px solid var(--border-bright)"
        }}
      >
        <div style={{
          width: 14, height: 14, borderRadius: "50%", background: "white", position: "absolute",
          top: 2, left: v ? 18 : 2, transition: "left 0.2s",
          boxShadow: "0 1px 3px rgba(0,0,0,0.3)"
        }}></div>
      </div>
    </div>
  );

  if (setting.type === "range") return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
        <span className="label" style={{ margin: 0 }}>{setting.label}</span>
        <span style={{ fontSize: 12, fontFamily: "var(--font-mono)", color: "var(--accent)", background: "var(--accent-soft)", padding: "2px 8px", borderRadius: 4 }}>{v}</span>
      </div>
      <input
        type="range" min={setting.min} max={setting.max} step={setting.step}
        value={v || setting.default || setting.min}
        onChange={e => onChange(parseFloat(e.target.value))}
        style={{ width: "100%", accentColor: "var(--accent)" }}
      />
    </div>
  );

  if (setting.type === "select") return (
    <div>
      <span className="label">{setting.label}</span>
      <select
        className="input"
        value={v || setting.default || (setting.options?.[0]?.value || setting.options?.[0])}
        onChange={e => onChange(e.target.value)}
        style={{ cursor: "pointer" }}
      >
        {(setting.options || []).map(opt => {
          const val = typeof opt === "string" ? opt : opt.value;
          const label = typeof opt === "string" ? opt : opt.label;
          return <option key={val} value={val}>{label}</option>;
        })}
      </select>
    </div>
  );

  if (setting.type === "color") return (
    <div>
      <span className="label">{setting.label}</span>
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <input type="color" value={v || setting.default || "#000000"} onChange={e => onChange(e.target.value)}
          style={{ width: 40, height: 36, borderRadius: 6, border: "1px solid var(--border)", cursor: "pointer", padding: 2, background: "var(--bg-base)" }} />
        <input className="input" value={v || setting.default || "#000000"} onChange={e => onChange(e.target.value)}
          style={{ fontFamily: "var(--font-mono)", fontSize: 12 }} />
      </div>
    </div>
  );

  if (setting.type === "image_picker") return (
    <div>
      <span className="label">{setting.label}</span>
      <input className="input" value={v || ""} onChange={e => onChange(e.target.value)} placeholder="Image URL or Shopify media picker..." style={{ fontSize: 11 }} />
      {v && <div style={{ marginTop: 8, borderRadius: 6, overflow: "hidden", height: 80 }}><img src={v} style={{ width: "100%", height: "100%", objectFit: "cover" }} alt="" /></div>}
    </div>
  );

  return (
    <div>
      <span className="label">{setting.label}</span>
      <input className="input" value={v || ""} onChange={e => onChange(e.target.value)} />
    </div>
  );
}

// ============================================================
// AI PANEL
// ============================================================
function AIPanel({ layout, onApply, onNotify }) {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const suggestions = [
    "Add a luxury fashion landing page layout",
    "Create a minimal homepage for a tech product",
    "Build a bold streetwear brand homepage",
    "Generate a wellness/beauty store layout",
    "Add testimonials and newsletter to bottom"
  ];

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setResult(null);
    try {
      const res = await generateWithAI(prompt, layout);
      if (res) {
        setResult(res);
        onNotify("AI generated layout ready for review", "success");
      } else {
        onNotify("AI generation failed — try rephrasing", "error");
      }
    } catch (e) {
      onNotify("AI error: " + e.message, "error");
    }
    setLoading(false);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", gap: 0 }}>
      <div style={{ padding: "16px", borderBottom: "1px solid var(--border)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
          <div style={{ width: 24, height: 24, borderRadius: 6, background: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12 }}>✦</div>
          <span style={{ fontSize: 14, fontWeight: 700 }}>AI Layout Generator</span>
          <span className="tag tag-accent" style={{ marginLeft: "auto" }}>Claude</span>
        </div>
        <div style={{ fontSize: 11, color: "var(--text-muted)" }}>Describe what you want to build</div>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: 14 }}>
        <div style={{ marginBottom: 14 }}>
          <span className="label">Suggestions</span>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {suggestions.map((s, i) => (
              <button key={i} onClick={() => setPrompt(s)}
                style={{ textAlign: "left", padding: "8px 12px", background: "var(--bg-elevated)", border: "1px solid var(--border)", borderRadius: "var(--radius-sm)", color: "var(--text-secondary)", fontSize: 12, cursor: "pointer", transition: "all 0.15s", fontFamily: "var(--font-ui)" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--accent)"; e.currentTarget.style.color = "var(--text-primary)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--text-secondary)"; }}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: 14 }}>
          <span className="label">Your Prompt</span>
          <textarea
            className="input"
            value={prompt}
            onChange={e => setPrompt(e.target.value)}
            placeholder="Describe the layout, style, or content you want..."
            rows={4}
            onKeyDown={e => { if (e.key === "Enter" && e.metaKey) handleGenerate(); }}
          />
          <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 4 }}>⌘+Enter to generate</div>
        </div>

        <button
          className={`btn btn-primary ${loading ? "ai-thinking" : ""}`}
          onClick={handleGenerate}
          disabled={loading || !prompt.trim()}
          style={{ width: "100%", justifyContent: "center", opacity: !prompt.trim() ? 0.5 : 1 }}
        >
          {loading ? (
            <><span className="pulse">●</span> Generating...</>
          ) : (
            <><span>✦</span> Generate Layout</>
          )}
        </button>

        {result && (
          <div className="slide-in" style={{ marginTop: 16 }}>
            <div className="divider" />
            <span className="label">Generated Result</span>
            {result.explanation && (
              <div style={{ background: "var(--accent-soft)", border: "1px solid rgba(108,99,255,0.3)", borderRadius: "var(--radius-sm)", padding: "10px 12px", fontSize: 12, color: "var(--accent)", marginBottom: 12, lineHeight: 1.5 }}>
                ✦ {result.explanation}
              </div>
            )}
            <div style={{ marginBottom: 12 }}>
              {(result.sections || []).map((s, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 0", borderBottom: "1px solid var(--border)" }}>
                  <span style={{ fontSize: 14 }}>{COMPONENTS[s.component]?.icon || "□"}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 12, fontWeight: 600 }}>{COMPONENTS[s.component]?.label || s.component}</div>
                    <div style={{ fontSize: 11, color: "var(--text-muted)" }}>Style: {s.style}</div>
                  </div>
                  <span className="tag tag-green">new</span>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button className="btn btn-primary" style={{ flex: 1, justifyContent: "center", fontSize: 12 }} onClick={() => { onApply(result.sections); setResult(null); }}>
                Apply to Canvas
              </button>
              <button className="btn btn-ghost" style={{ fontSize: 12 }} onClick={() => setResult(null)}>Discard</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================
// EXPORT PANEL
// ============================================================
function ExportPanel({ layout, onNotify }) {
  const [exporting, setExporting] = useState(false);
  const [exportResult, setExportResult] = useState(null);
  const [activeFile, setActiveFile] = useState(null);
  const [themeName, setThemeName] = useState(layout.themeName || "My Shopify Theme");

  const handleExport = async () => {
    setExporting(true);
    await new Promise(r => setTimeout(r, 1200));
    const result = await generateThemeZip({ ...layout, themeName });
    setExportResult(result);
    setActiveFile(Object.keys(result.files)[0]);
    setExporting(false);
    onNotify(`Theme assembled — ${result.manifest.length} files generated`, "success");
  };

  const handleDownload = () => {
    if (!exportResult) return;
    // Create a JSON manifest download
    const manifestContent = JSON.stringify({
      theme: themeName,
      generated: new Date().toISOString(),
      files: exportResult.manifest,
      note: "Upload the following files to your Shopify theme. In production, this would be a complete .zip file."
    }, null, 2);
    const blob = new Blob([manifestContent], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${themeName.replace(/\s+/g, "-").toLowerCase()}-manifest.json`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify("Theme manifest downloaded!", "success");
  };

  const handleDownloadFile = (path, content) => {
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = path.split("/").pop();
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <div style={{ padding: "16px", borderBottom: "1px solid var(--border)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
          <span style={{ fontSize: 16 }}>📦</span>
          <span style={{ fontSize: 14, fontWeight: 700 }}>Export Theme</span>
          <span className="tag tag-green" style={{ marginLeft: "auto" }}>OS 2.0</span>
        </div>
        <div style={{ marginBottom: 10 }}>
          <span className="label">Theme Name</span>
          <input className="input" value={themeName} onChange={e => setThemeName(e.target.value)} />
        </div>
        <button
          className={`btn btn-success ${exporting ? "pulse" : ""}`}
          onClick={handleExport}
          disabled={exporting}
          style={{ width: "100%", justifyContent: "center" }}
        >
          {exporting ? "Assembling Theme..." : "⬇ Export Theme ZIP"}
        </button>
      </div>

      {exportResult && (
        <div style={{ flex: 1, overflowY: "auto", padding: 14 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
            <span className="label" style={{ margin: 0 }}>Generated Files</span>
            <span className="tag tag-green">{exportResult.manifest.length} files</span>
          </div>

          {/* File tree */}
          <div style={{ marginBottom: 16 }}>
            {["layout", "templates", "sections", "snippets", "assets", "config", "locales"].map(folder => {
              const folderFiles = exportResult.manifest.filter(f => f.path.startsWith(folder + "/"));
              if (folderFiles.length === 0) return null;
              return (
                <div key={folder} style={{ marginBottom: 4 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: "var(--accent)", fontFamily: "var(--font-mono)", padding: "4px 0", letterSpacing: "0.05em" }}>
                    📁 {folder}/
                  </div>
                  {folderFiles.map(f => (
                    <div
                      key={f.path}
                      onClick={() => setActiveFile(f.path)}
                      style={{
                        display: "flex", alignItems: "center", justifyContent: "space-between",
                        padding: "5px 8px 5px 16px", borderRadius: 4, cursor: "pointer",
                        background: activeFile === f.path ? "var(--accent-soft)" : "transparent",
                        transition: "background 0.1s",
                      }}
                      onMouseEnter={e => { if (activeFile !== f.path) e.currentTarget.style.background = "var(--bg-hover)"; }}
                      onMouseLeave={e => { if (activeFile !== f.path) e.currentTarget.style.background = "transparent"; }}
                    >
                      <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: activeFile === f.path ? "var(--accent)" : "var(--text-secondary)" }}>
                        {f.path.split("/").pop()}
                      </span>
                      <span style={{ fontSize: 10, color: "var(--text-muted)" }}>{(f.size / 1024).toFixed(1)}kb</span>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>

          {activeFile && exportResult.files[activeFile] && (
            <div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-secondary)" }}>{activeFile}</span>
                <button className="btn btn-ghost" style={{ fontSize: 11, padding: "4px 10px" }} onClick={() => handleDownloadFile(activeFile, exportResult.files[activeFile])}>
                  ⬇ Download
                </button>
              </div>
              <div className="code-block" style={{ maxHeight: 240, overflow: "auto" }}>
                <pre style={{ fontSize: 10, whiteSpace: "pre-wrap" }}>{exportResult.files[activeFile]}</pre>
              </div>
            </div>
          )}

          <div className="divider" />
          <button className="btn btn-ghost" onClick={handleDownload} style={{ width: "100%", justifyContent: "center", fontSize: 12 }}>
            ⬇ Download File Manifest
          </button>
          <div style={{ marginTop: 12, padding: 12, background: "var(--accent-soft)", borderRadius: "var(--radius-sm)", border: "1px solid rgba(108,99,255,0.2)" }}>
            <div style={{ fontSize: 11, color: "var(--accent)", fontWeight: 600, marginBottom: 6 }}>✓ Shopify OS 2.0 Compatible</div>
            <div style={{ fontSize: 11, color: "var(--text-muted)", lineHeight: 1.6 }}>
              This theme uses JSON templates, section schemas, and follows Shopify's Online Store 2.0 architecture. Upload the ZIP to Themes → Add Theme in your Shopify admin.
            </div>
          </div>
        </div>
      )}

      {!exportResult && (
        <div style={{ flex: 1, padding: 16 }}>
          <span className="label">Theme Structure</span>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {[
              { path: "layout/theme.liquid", desc: "Main theme wrapper" },
              { path: "templates/index.json", desc: "Homepage JSON template" },
              { path: `sections/ (${layout.sections.length})`, desc: "Active section Liquid files" },
              { path: "config/settings_schema.json", desc: "Theme customizer schema" },
              { path: "assets/theme.css", desc: "Generated CSS with tokens" },
              { path: "locales/en.default.json", desc: "Translation strings" }
            ].map(item => (
              <div key={item.path} style={{ display: "flex", alignItems: "flex-start", gap: 10, padding: "8px 0", borderBottom: "1px solid var(--border)" }}>
                <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--accent)", flexShrink: 0, paddingTop: 1 }}>{item.path}</span>
                <span style={{ fontSize: 11, color: "var(--text-muted)" }}>{item.desc}</span>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 16 }}>
            <span className="label">Layout JSON Preview</span>
            <div className="code-block" style={{ maxHeight: 200, overflow: "auto", fontSize: 10 }}>
              <pre style={{ whiteSpace: "pre-wrap" }}>{JSON.stringify({
                page: layout.page,
                sections: layout.sections.map(s => ({
                  id: s.id,
                  component: s.component,
                  style: s.style,
                  settings: "{ ... }"
                }))
              }, null, 2)}</pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================
// CANVAS
// ============================================================
function Canvas({ layout, selectedId, onSelect, onReorder, onDropNew, previewMode }) {
  const [dragOver, setDragOver] = useState(false);
  const [dragOverIndex, setDragOverIndex] = useState(null);
  const [draggingIndex, setDraggingIndex] = useState(null);
  const dragItem = useRef(null);

  const widths = { desktop: "100%", tablet: "768px", mobile: "390px" };

  const handleDragStart = (index) => {
    dragItem.current = index;
    setDraggingIndex(index);
  };

  const handleDragOver = (e, index) => {
    e.preventDefault();
    setDragOver(true);
    setDragOverIndex(index);
  };

  const handleDrop = (e, targetIndex) => {
    e.preventDefault();
    setDragOver(false);
    setDragOverIndex(null);
    if (dragItem.current !== null && dragItem.current !== targetIndex) {
      onReorder(dragItem.current, targetIndex);
    } else if (dragItem.current === null) {
      // Drop from component library
      const compId = e.dataTransfer?.getData("component");
      if (compId) onDropNew(compId, targetIndex);
    }
    dragItem.current = null;
    setDraggingIndex(null);
  };

  const handleCanvasDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    // New component added at end
    onDropNew(null, layout.sections.length);
  };

  return (
    <div style={{ flex: 1, overflowY: "auto", background: "var(--bg-base)", padding: previewMode === "desktop" ? "24px" : "24px 0", display: "flex", flexDirection: "column", alignItems: "center" }}>
      {/* Device frame */}
      <div
        style={{
          width: widths[previewMode] || "100%",
          maxWidth: "100%",
          transition: "width 0.3s ease",
          position: "relative",
          minHeight: 400,
        }}
        onDragOver={e => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleCanvasDrop}
      >
        <div style={{ background: "white", borderRadius: previewMode === "desktop" ? "var(--radius-lg)" : "var(--radius-xl)", overflow: "hidden", boxShadow: "0 24px 80px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.05)", minHeight: 500 }}>
          {layout.sections.length === 0 ? (
            <div style={{ minHeight: 500, display: "flex", alignItems: "center", justifyContent: "center", background: "#fafafa" }}>
              <div className={`canvas-drop-zone ${dragOver ? "drag-over" : ""}`} style={{ padding: 48, maxWidth: 300, margin: 24 }}>
                <div style={{ fontSize: 32, marginBottom: 12 }}>⬛</div>
                <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 8 }}>Drop components here</div>
                <div style={{ fontSize: 12 }}>Or click + next to any component in the library</div>
              </div>
            </div>
          ) : (
            layout.sections.map((section, index) => {
              const renderer = PreviewRenderers[section.component];
              const rendered = renderer ? renderer(section) : `<div style="padding:24px;text-align:center;color:#666;background:#f5f5f5;">Section: ${section.component}</div>`;
              return (
                <div
                  key={section.id}
                  style={{
                    position: "relative",
                    outline: selectedId === section.id ? "2px solid #6c63ff" : dragOverIndex === index ? "2px dashed #6c63ff" : "none",
                    outlineOffset: -2,
                    opacity: draggingIndex === index ? 0.4 : 1,
                    transition: "opacity 0.15s, outline 0.1s",
                    cursor: "pointer",
                  }}
                  draggable
                  onDragStart={() => handleDragStart(index)}
                  onDragOver={e => handleDragOver(e, index)}
                  onDrop={e => handleDrop(e, index)}
                  onDragEnd={() => { setDraggingIndex(null); setDragOverIndex(null); }}
                  onClick={() => onSelect(section.id)}
                >
                  {/* Section label overlay */}
                  {selectedId === section.id && (
                    <div style={{
                      position: "absolute", top: 0, left: 0, zIndex: 10,
                      background: "#6c63ff", color: "white", fontSize: 10, fontWeight: 700,
                      padding: "3px 8px", fontFamily: "var(--font-mono)", letterSpacing: "0.05em",
                      borderBottomRightRadius: 6,
                    }}>
                      {COMPONENTS[section.component]?.label || section.component} · {section.style}
                    </div>
                  )}
                  <div dangerouslySetInnerHTML={{ __html: rendered }} />
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// SECTION LIST (Left panel bottom)
// ============================================================
function SectionList({ sections, selectedId, onSelect, onDelete, onMoveUp, onMoveDown }) {
  return (
    <div style={{ borderTop: "1px solid var(--border)", padding: "12px" }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: "var(--text-secondary)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 10, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span>Page Sections</span>
        <span style={{ color: "var(--accent)", fontFamily: "var(--font-mono)" }}>{sections.length}</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        {sections.map((section, index) => {
          const comp = COMPONENTS[section.component];
          return (
            <div
              key={section.id}
              onClick={() => onSelect(section.id)}
              style={{
                display: "flex", alignItems: "center", gap: 8,
                padding: "7px 10px", borderRadius: "var(--radius-sm)",
                background: selectedId === section.id ? "var(--accent-soft)" : "transparent",
                border: `1px solid ${selectedId === section.id ? "rgba(108,99,255,0.3)" : "transparent"}`,
                cursor: "pointer", transition: "all 0.15s",
              }}
              onMouseEnter={e => { if (selectedId !== section.id) e.currentTarget.style.background = "var(--bg-hover)"; }}
              onMouseLeave={e => { if (selectedId !== section.id) e.currentTarget.style.background = "transparent"; }}
            >
              <span style={{ fontSize: 13, flexShrink: 0 }}>{comp?.icon || "□"}</span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: selectedId === section.id ? "var(--accent)" : "var(--text-primary)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {comp?.label || section.component}
                </div>
                <div style={{ fontSize: 10, color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>{section.style}</div>
              </div>
              <div style={{ display: "flex", gap: 2, flexShrink: 0, opacity: 0.5 }}>
                <button className="icon-btn" style={{ width: 20, height: 20, fontSize: 11 }} onClick={e => { e.stopPropagation(); onMoveUp(index); }}>↑</button>
                <button className="icon-btn" style={{ width: 20, height: 20, fontSize: 11 }} onClick={e => { e.stopPropagation(); onMoveDown(index); }}>↓</button>
                <button className="icon-btn" style={{ width: 20, height: 20, fontSize: 11, color: "var(--red)" }} onClick={e => { e.stopPropagation(); onDelete(section.id); }}>×</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================
// MAIN APP
// ============================================================
export default function App() {
  const [layout, setLayout] = useState(INITIAL_LAYOUT);
  const [selectedId, setSelectedId] = useState("s2");
  const [previewMode, setPreviewMode] = useState("desktop");
  const [rightPanel, setRightPanel] = useState("settings"); // settings | ai | export
  const [notification, setNotification] = useState(null);

  const notify = (message, type = "info") => setNotification({ message, type, key: Date.now() });

  const selectedSection = layout.sections.find(s => s.id === selectedId);

  const addComponent = (compId, atIndex = null) => {
    const comp = COMPONENTS[compId];
    if (!comp) return;
    const newSection = {
      id: `s${Date.now()}`,
      component: compId,
      style: comp.styles[0],
      settings: { ...comp.defaultSettings }
    };
    setLayout(prev => {
      const sections = [...prev.sections];
      if (atIndex !== null) {
        sections.splice(atIndex, 0, newSection);
      } else {
        sections.push(newSection);
      }
      return { ...prev, sections };
    });
    setSelectedId(newSection.id);
    notify(`${comp.label} added`, "success");
  };

  const updateSection = (id, updates) => {
    setLayout(prev => ({
      ...prev,
      sections: prev.sections.map(s => s.id === id ? { ...s, ...updates } : s)
    }));
  };

  const deleteSection = (id) => {
    setLayout(prev => ({ ...prev, sections: prev.sections.filter(s => s.id !== id) }));
    setSelectedId(null);
    notify("Section removed", "info");
  };

  const duplicateSection = (id) => {
    const section = layout.sections.find(s => s.id === id);
    if (!section) return;
    const newSection = { ...section, id: `s${Date.now()}`, settings: { ...section.settings } };
    setLayout(prev => {
      const idx = prev.sections.findIndex(s => s.id === id);
      const sections = [...prev.sections];
      sections.splice(idx + 1, 0, newSection);
      return { ...prev, sections };
    });
    setSelectedId(newSection.id);
    notify("Section duplicated", "success");
  };

  const reorderSections = (fromIndex, toIndex) => {
    setLayout(prev => {
      const sections = [...prev.sections];
      const [moved] = sections.splice(fromIndex, 1);
      sections.splice(toIndex, 0, moved);
      return { ...prev, sections };
    });
  };

  const moveUp = (index) => { if (index > 0) reorderSections(index, index - 1); };
  const moveDown = (index) => { if (index < layout.sections.length - 1) reorderSections(index, index + 1); };

  const applyAILayout = (newSections) => {
    const validated = (newSections || [])
      .filter(s => COMPONENTS[s.component])
      .map(s => ({
        id: `s${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        component: s.component,
        style: s.style || COMPONENTS[s.component].styles[0],
        settings: { ...COMPONENTS[s.component].defaultSettings, ...s.settings }
      }));
    if (validated.length > 0) {
      setLayout(prev => ({ ...prev, sections: [...prev.sections, ...validated] }));
      notify(`${validated.length} sections added from AI`, "success");
    }
  };

  return (
    <>
      <GlobalStyles />
      <div style={{ display: "flex", flexDirection: "column", height: "100vh", overflow: "hidden" }}>
        {/* TOP BAR */}
        <div style={{
          height: 52, background: "var(--bg-surface)", borderBottom: "1px solid var(--border)",
          display: "flex", alignItems: "center", padding: "0 16px", gap: 16, flexShrink: 0, zIndex: 100
        }}>
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginRight: 8 }}>
            <div style={{ width: 28, height: 28, borderRadius: 8, background: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, boxShadow: "0 0 16px var(--accent-glow)" }}>
              ⬛
            </div>
            <span style={{ fontSize: 14, fontWeight: 800, letterSpacing: "-0.02em" }}>ThemeForge</span>
            <span className="tag tag-accent" style={{ fontSize: 9 }}>OS 2.0</span>
          </div>

          <div style={{ width: 1, height: 24, background: "var(--border)" }} />

          {/* Theme name */}
          <input
            value={layout.themeName}
            onChange={e => setLayout(prev => ({ ...prev, themeName: e.target.value }))}
            style={{ background: "transparent", border: "none", color: "var(--text-primary)", fontSize: 13, fontWeight: 600, fontFamily: "var(--font-ui)", outline: "none", width: 180 }}
          />

          <div style={{ flex: 1 }} />

          {/* Preview mode */}
          <div className="tabs" style={{ marginRight: 8 }}>
            {[["desktop", "🖥"], ["tablet", "📱"], ["mobile", "📲"]].map(([mode, icon]) => (
              <button key={mode} className={`tab ${previewMode === mode ? "active" : ""}`} onClick={() => setPreviewMode(mode)}>
                {icon} {mode}
              </button>
            ))}
          </div>

          {/* Right panel tabs */}
          <div style={{ display: "flex", gap: 6 }}>
            {[
              { id: "settings", label: "⚙ Settings" },
              { id: "ai", label: "✦ AI" },
              { id: "export", label: "📦 Export" }
            ].map(p => (
              <button
                key={p.id}
                className={`btn ${rightPanel === p.id ? "btn-primary" : "btn-ghost"}`}
                onClick={() => setRightPanel(p.id)}
                style={{ fontSize: 12, padding: "6px 14px" }}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* MAIN LAYOUT */}
        <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
          {/* LEFT PANEL */}
          <div style={{ width: 240, flexShrink: 0, background: "var(--bg-surface)", borderRight: "1px solid var(--border)", display: "flex", flexDirection: "column", overflow: "hidden" }}>
            <div style={{ flex: 1, overflowY: "auto" }}>
              <ComponentLibrary onAddComponent={addComponent} />
            </div>
            <SectionList
              sections={layout.sections}
              selectedId={selectedId}
              onSelect={setSelectedId}
              onDelete={deleteSection}
              onMoveUp={moveUp}
              onMoveDown={moveDown}
            />
          </div>

          {/* CANVAS */}
          <Canvas
            layout={layout}
            selectedId={selectedId}
            onSelect={setSelectedId}
            onReorder={reorderSections}
            onDropNew={(compId, idx) => compId && addComponent(compId, idx)}
            previewMode={previewMode}
          />

          {/* RIGHT PANEL */}
          <div style={{ width: 280, flexShrink: 0, background: "var(--bg-surface)", borderLeft: "1px solid var(--border)", display: "flex", flexDirection: "column", overflow: "hidden" }}>
            {rightPanel === "settings" && (
              <SettingsPanel
                section={selectedSection}
                onUpdate={updates => selectedId && updateSection(selectedId, updates)}
                onDelete={() => selectedId && deleteSection(selectedId)}
                onDuplicate={() => selectedId && duplicateSection(selectedId)}
              />
            )}
            {rightPanel === "ai" && (
              <AIPanel layout={layout} onApply={applyAILayout} onNotify={notify} />
            )}
            {rightPanel === "export" && (
              <ExportPanel layout={layout} onNotify={notify} />
            )}
          </div>
        </div>

        {/* STATUS BAR */}
        <div style={{
          height: 28, background: "var(--bg-base)", borderTop: "1px solid var(--border)",
          display: "flex", alignItems: "center", padding: "0 16px", gap: 16, flexShrink: 0
        }}>
          <span className="tag tag-green" style={{ fontSize: 9, padding: "2px 6px" }}>● LIVE</span>
          <span style={{ fontSize: 11, color: "var(--text-muted)" }}>{layout.sections.length} sections · {layout.page} template</span>
          <div style={{ flex: 1 }} />
          <span style={{ fontSize: 11, color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
            {selectedSection ? `${COMPONENTS[selectedSection.component]?.label} / ${selectedSection.style}` : "No selection"}
          </span>
          <div style={{ display: "flex", gap: 12 }}>
            <span className="tag tag-accent" style={{ fontSize: 9 }}>Shopify OS 2.0</span>
            <span className="tag" style={{ fontSize: 9, background: "transparent", color: "var(--text-muted)", border: "1px solid var(--border)" }}>ThemeForge v1.0</span>
          </div>
        </div>
      </div>

      {/* NOTIFICATION */}
      {notification && (
        <Notification
          key={notification.key}
          message={notification.message}
          type={notification.type}
          onClose={() => setNotification(null)}
        />
      )}
    </>
  );
}
