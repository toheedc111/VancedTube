// SEO utilities and helpers

export interface SEOData {
  title: string;
  description: string;
  keywords: string[];
  canonical?: string;
  ogImage?: string;
  ogType?: string;
  noIndex?: boolean;
  schemaMarkup?: object;
}

export const generatePageTitle = (pageTitle: string, includeBase = true): string => {
  const baseTitle = "YouTube Vanced";
  
  if (!includeBase || pageTitle.includes(baseTitle)) {
    return pageTitle;
  }
  
  return `${pageTitle} | ${baseTitle}`;
};

export const generateBreadcrumbSchema = (breadcrumbs: Array<{name: string, url: string}>) => {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": breadcrumbs.map((crumb, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": crumb.name,
      "item": crumb.url
    }))
  };
};

export const generateFAQSchema = (faqs: Array<{question: string, answer: string}>) => {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };
};

export const generateSoftwareApplicationSchema = () => {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "YouTube Vanced",
    "applicationCategory": "VideoApplication",
    "operatingSystem": "Android",
    "description": "Modified YouTube app with ad-blocking, background play, and premium features",
    "downloadUrl": "https://vanced.me/download",
    "version": "20.13.41",
    "dateModified": "2025-01-22",
    "author": {
      "@type": "Organization",
      "name": "Vanced Team"
    },
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.8",
      "reviewCount": "50000"
    }
  };
};

export const generateHowToSchema = (title: string, steps: Array<{title: string, content: string}>) => {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": title,
    "step": steps.map((step, index) => ({
      "@type": "HowToStep",
      "position": index + 1,
      "name": step.title,
      "text": step.content
    }))
  };
};

export const generateOrganizationSchema = () => {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "YouTube Vanced Team",
    "url": "https://vanced.me",
    "logo": "https://vanced.me/logo.png",
    "sameAs": [
      "https://twitter.com/vancedapp",
      "https://github.com/vancedapp",
      "https://discord.gg/vanced"
    ]
  };
};

export const optimizeImageAlt = (filename: string, context: string): string => {
  const baseName = filename.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " ");
  return `${baseName} - ${context}`;
};

export const generateCanonicalUrl = (path: string): string => {
  const baseUrl = "https://vanced.me";
  return `${baseUrl}${path}`;
};

export const validateSEOData = (data: SEOData): string[] => {
  const errors: string[] = [];
  
  if (!data.title) {
    errors.push("Title is required");
  } else if (data.title.length > 60) {
    errors.push("Title should be under 60 characters");
  }
  
  if (!data.description) {
    errors.push("Description is required");
  } else if (data.description.length > 160) {
    errors.push("Description should be under 160 characters");
  }
  
  if (data.keywords.length === 0) {
    errors.push("At least one keyword is recommended");
  }
  
  return errors;
};

// Core Web Vitals optimization
export const preloadCriticalResources = () => {
  const criticalResources = [
    "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap",
    "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&display=swap"
  ];
  
  criticalResources.forEach(resource => {
    const link = document.createElement("link");
    link.rel = "preload";
    link.href = resource;
    link.as = "style";
    document.head.appendChild(link);
  });
};

export const optimizePageSpeed = () => {
  // Lazy load images
  const images = document.querySelectorAll('img[data-src]');
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target as HTMLImageElement;
        img.src = img.dataset.src || '';
        img.classList.remove('lazy');
        observer.unobserve(img);
      }
    });
  });
  
  images.forEach(img => imageObserver.observe(img));
};

// Structured data helpers
export const addStructuredData = (schema: object) => {
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(schema);
  document.head.appendChild(script);
};
