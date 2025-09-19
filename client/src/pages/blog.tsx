import { Helmet } from "react-helmet-async";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import BlogCard from "@/components/ui/blog-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Search, Filter, BookOpen, TrendingUp } from "lucide-react";

export default function BlogPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  
  const { data: articles } = useQuery({
    queryKey: ["/api/articles", "published=true"],
  });

  const { data: featuredArticles } = useQuery({
    queryKey: ["/api/articles", "featured=true"],
  });

  const categories = [...new Set(articles?.map(article => article.category) || [])];
  
  const filteredArticles = articles?.filter(article => {
    const matchesSearch = !searchTerm || 
      article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = !selectedCategory || article.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  }) || [];

  return (
    <>
      <Helmet>
        <title>YouTube Vanced Blog - Latest News, Guides & Updates</title>
        <meta name="description" content="Stay updated with the latest YouTube Vanced news, installation guides, troubleshooting tips, and comprehensive reviews. Expert insights and tutorials." />
        <meta name="keywords" content="youtube vanced blog, vanced news, youtube tutorials, installation guides, vanced updates, android guides" />
        <link rel="canonical" href="https://vanced.me/blog" />
        
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Blog",
            "name": "YouTube Vanced Blog",
            "description": "Latest news, guides, and updates about YouTube Vanced",
            "url": "https://vanced.me/blog",
            "publisher": {
              "@type": "Organization",
              "name": "YouTube Vanced Team"
            }
          })}
        </script>
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        
        {/* Blog Hero */}
        <section className="py-20 bg-gradient-to-br from-background via-muted/20 to-accent/10">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-accent text-accent-foreground mb-6">
                <BookOpen className="w-4 h-4 mr-2" />
                Expert Insights & Guides
              </div>
              
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
                YouTube Vanced <span className="gradient-text">Blog</span>
                <span className="block">News, Guides & Updates</span>
              </h1>
              
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed max-w-3xl mx-auto">
                Stay informed with the latest YouTube Vanced developments, comprehensive installation guides, 
                troubleshooting tips, and expert reviews from our team.
              </p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">{articles?.length || 0}+</div>
                  <div className="text-sm text-muted-foreground">Articles</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">5000+</div>
                  <div className="text-sm text-muted-foreground">Words Each</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">Weekly</div>
                  <div className="text-sm text-muted-foreground">Updates</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">Expert</div>
                  <div className="text-sm text-muted-foreground">Written</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Articles */}
        {featuredArticles && featuredArticles.length > 0 && (
          <section className="py-20">
            <div className="container mx-auto px-4">
              <div className="text-center mb-16">
                <Badge variant="secondary" className="mb-4">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Featured Articles
                </Badge>
                <h2 className="text-3xl lg:text-4xl font-bold mb-4">Must-Read Content</h2>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                  Our most comprehensive and popular articles covering everything about YouTube Vanced
                </p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8 mb-16">
                {featuredArticles.slice(0, 2).map((article) => (
                  <div key={article.id} className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                      <div className="text-center">
                        <BookOpen className="w-12 h-12 text-primary mb-2 mx-auto" />
                        <Badge variant="secondary">Featured</Badge>
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-3">
                        <Badge variant="outline">{article.category}</Badge>
                        <span>•</span>
                        <span>{article.readTime} min read</span>
                        <span>•</span>
                        <span>{new Date(article.createdAt).toLocaleDateString()}</span>
                      </div>
                      <h3 className="text-2xl font-bold mb-3 leading-tight">{article.title}</h3>
                      <p className="text-muted-foreground mb-4 line-clamp-3">{article.excerpt}</p>
                      <Button asChild data-testid={`button-read-featured-${article.slug}`}>
                        <a href={`/blog/${article.slug}`}>
                          Read Full Article
                        </a>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Search and Filter */}
        <section className="py-10 bg-muted/20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Search articles..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                    data-testid="input-search-articles"
                  />
                </div>
                
                <div className="flex gap-4">
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger className="w-[180px]" data-testid="select-category-filter">
                      <Filter className="w-4 h-4 mr-2" />
                      <SelectValue placeholder="All Categories" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">All Categories</SelectItem>
                      {categories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  
                  {(searchTerm || selectedCategory) && (
                    <Button
                      variant="outline"
                      onClick={() => {
                        setSearchTerm("");
                        setSelectedCategory("");
                      }}
                      data-testid="button-clear-filters"
                    >
                      Clear
                    </Button>
                  )}
                </div>
              </div>
              
              <div className="mt-4 text-sm text-muted-foreground">
                {filteredArticles.length === 0 ? (
                  "No articles found matching your criteria"
                ) : (
                  `Showing ${filteredArticles.length} article${filteredArticles.length !== 1 ? 's' : ''}`
                )}
              </div>
            </div>
          </div>
        </section>

        {/* All Articles */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">All Articles</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Comprehensive coverage of YouTube Vanced topics, from basic tutorials to advanced customization
              </p>
            </div>
            
            {filteredArticles.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredArticles.map((article) => (
                  <BlogCard
                    key={article.id}
                    title={article.title}
                    excerpt={article.excerpt}
                    slug={article.slug}
                    category={article.category}
                    readTime={article.readTime}
                    date={article.createdAt}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <BookOpen className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-2xl font-semibold mb-2">No Articles Found</h3>
                <p className="text-muted-foreground mb-6">
                  Try adjusting your search terms or browse all categories
                </p>
                <Button
                  onClick={() => {
                    setSearchTerm("");
                    setSelectedCategory("");
                  }}
                  data-testid="button-reset-search"
                >
                  Show All Articles
                </Button>
              </div>
            )}
          </div>
        </section>

        {/* Newsletter CTA */}
        <section className="py-20 bg-muted/20">
          <div className="container mx-auto px-4">
            <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-8 lg:p-12 text-center">
              <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Get the latest YouTube Vanced news, updates, and tutorials delivered directly to your inbox
              </p>
              
              <div className="max-w-md mx-auto flex gap-4">
                <Input 
                  placeholder="Enter your email" 
                  type="email" 
                  className="flex-1"
                  data-testid="input-newsletter-email"
                />
                <Button data-testid="button-subscribe-newsletter">
                  Subscribe
                </Button>
              </div>
              
              <p className="text-xs text-muted-foreground mt-4">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}
