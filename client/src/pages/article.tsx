import { Helmet } from "react-helmet-async";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useQuery } from "@tanstack/react-query";
import { useRoute } from "wouter";
import { trackEvent } from "@/lib/analytics";
import { 
  Calendar,
  Clock,
  Share2,
  Facebook,
  Twitter,
  Linkedin,
  Copy,
  ArrowLeft,
  BookOpen,
  TrendingUp
} from "lucide-react";

export default function ArticlePage() {
  const [match, params] = useRoute("/blog/:slug");
  
  const { data: article, isLoading } = useQuery({
    queryKey: ["/api/articles", params?.slug],
    enabled: !!params?.slug,
  });

  const { data: relatedArticles } = useQuery({
    queryKey: ["/api/articles", `category=${article?.category}`],
    enabled: !!article?.category,
  });

  const handleShare = (platform: string) => {
    trackEvent('share_click', 'article', platform);
    
    const url = window.location.href;
    const title = article?.title || '';
    
    let shareUrl = '';
    switch (platform) {
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
        break;
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`;
        break;
      case 'linkedin':
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
        break;
      case 'copy':
        navigator.clipboard.writeText(url);
        return;
    }
    
    if (shareUrl) {
      window.open(shareUrl, '_blank', 'width=600,height=400');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto">
            <div className="animate-pulse space-y-6">
              <div className="h-8 bg-muted rounded w-3/4"></div>
              <div className="h-4 bg-muted rounded w-1/2"></div>
              <div className="h-64 bg-muted rounded"></div>
              <div className="space-y-3">
                <div className="h-4 bg-muted rounded"></div>
                <div className="h-4 bg-muted rounded"></div>
                <div className="h-4 bg-muted rounded w-5/6"></div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!article) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto text-center">
            <BookOpen className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h1 className="text-3xl font-bold mb-4">Article Not Found</h1>
            <p className="text-muted-foreground mb-8">
              The article you're looking for doesn't exist or has been moved.
            </p>
            <Button asChild data-testid="button-back-to-blog">
              <a href="/blog">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Blog
              </a>
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const filteredRelatedArticles = relatedArticles
    ?.filter(related => related.id !== article.id)
    ?.slice(0, 3) || [];

  return (
    <>
      <Helmet>
        <title>{article.metaTitle || article.title}</title>
        <meta name="description" content={article.metaDescription || article.excerpt} />
        <meta name="keywords" content={article.keywords?.join(', ') || ''} />
        <link rel="canonical" href={`https://vanced.me/blog/${article.slug}`} />
        
        {/* Open Graph Tags */}
        <meta property="og:title" content={article.title} />
        <meta property="og:description" content={article.excerpt} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={`https://vanced.me/blog/${article.slug}`} />
        
        {/* Twitter Card Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={article.title} />
        <meta name="twitter:description" content={article.excerpt} />
        
        {/* Article Schema */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": article.title,
            "description": article.excerpt,
            "author": {
              "@type": "Organization",
              "name": "YouTube Vanced Team"
            },
            "publisher": {
              "@type": "Organization",
              "name": "YouTube Vanced Team"
            },
            "datePublished": article.createdAt,
            "dateModified": article.updatedAt,
            "wordCount": article.content.split(' ').length,
            "articleSection": article.category,
            "keywords": article.keywords,
            "url": `https://vanced.me/blog/${article.slug}`
          })}
        </script>
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        
        <article className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              {/* Breadcrumb */}
              <div className="mb-8">
                <nav className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <a href="/blog" className="hover:text-primary transition-colors">Blog</a>
                  <span>/</span>
                  <Badge variant="outline">{article.category}</Badge>
                  <span>/</span>
                  <span className="text-foreground">{article.title}</span>
                </nav>
              </div>

              {/* Article Header */}
              <div className="mb-12">
                <div className="flex items-center gap-2 mb-6">
                  <Badge variant="secondary">{article.category}</Badge>
                  {article.featured && (
                    <Badge className="bg-primary text-primary-foreground">
                      <TrendingUp className="w-3 h-3 mr-1" />
                      Featured
                    </Badge>
                  )}
                </div>
                
                <h1 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
                  {article.title}
                </h1>
                
                <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                  {article.excerpt}
                </p>
                
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-2" />
                      <span>{new Date(article.createdAt).toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}</span>
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-2" />
                      <span>{article.readTime} min read</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-muted-foreground mr-2">Share:</span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleShare('facebook')}
                      data-testid="button-share-facebook"
                    >
                      <Facebook className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleShare('twitter')}
                      data-testid="button-share-twitter"
                    >
                      <Twitter className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleShare('linkedin')}
                      data-testid="button-share-linkedin"
                    >
                      <Linkedin className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleShare('copy')}
                      data-testid="button-copy-link"
                    >
                      <Copy className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Article Content */}
              <div className="prose prose-lg max-w-none mb-12">
                <div 
                  dangerouslySetInnerHTML={{ 
                    __html: article.content.replace(/\n/g, '<br>').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') 
                  }} 
                />
              </div>

              {/* Article Footer */}
              <div className="border-t border-border pt-8">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Tags:</p>
                    <div className="flex flex-wrap gap-2">
                      {article.keywords?.map((keyword) => (
                        <Badge key={keyword} variant="outline" className="text-xs">
                          {keyword}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Share2 className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Share this article</span>
                  </div>
                </div>
              </div>

              <Separator className="my-12" />

              {/* Navigation */}
              <div className="flex justify-between items-center mb-12">
                <Button asChild variant="outline" data-testid="button-back-to-blog">
                  <a href="/blog">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Blog
                  </a>
                </Button>
                <Button asChild data-testid="button-download-vanced">
                  <a href="/download">
                    Download YouTube Vanced
                  </a>
                </Button>
              </div>

              {/* Related Articles */}
              {filteredRelatedArticles.length > 0 && (
                <div>
                  <h2 className="text-3xl font-bold mb-8">Related Articles</h2>
                  <div className="grid md:grid-cols-3 gap-6">
                    {filteredRelatedArticles.map((relatedArticle) => (
                      <div key={relatedArticle.id} className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-shadow">
                        <div className="mb-4">
                          <Badge variant="outline" className="mb-2">{relatedArticle.category}</Badge>
                          <h3 className="text-lg font-semibold mb-2 line-clamp-2">
                            {relatedArticle.title}
                          </h3>
                          <p className="text-sm text-muted-foreground line-clamp-3">
                            {relatedArticle.excerpt}
                          </p>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="text-xs text-muted-foreground">
                            {relatedArticle.readTime} min read
                          </div>
                          <Button asChild variant="ghost" size="sm" data-testid={`button-read-related-${relatedArticle.slug}`}>
                            <a href={`/blog/${relatedArticle.slug}`}>
                              Read More
                            </a>
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </article>

        <Footer />
      </div>
    </>
  );
}
