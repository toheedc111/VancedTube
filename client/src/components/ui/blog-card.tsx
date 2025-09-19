import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, ArrowRight } from "lucide-react";

interface BlogCardProps {
  title: string;
  excerpt: string;
  slug: string;
  category: string;
  readTime: number;
  date: string | Date;
  featured?: boolean;
}

export default function BlogCard({
  title,
  excerpt,
  slug,
  category,
  readTime,
  date,
  featured = false
}: BlogCardProps) {
  const formattedDate = new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <article className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-shadow group">
      {/* Article Image/Header */}
      <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center relative">
        <div className="text-center">
          {/* Category Icon based on category */}
          {category === "Downloads" && (
            <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mb-2">
              <svg className="w-6 h-6 text-primary" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
            </div>
          )}
          {category === "Guides" && (
            <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mb-2">
              <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
              </svg>
            </div>
          )}
          {category === "Comparisons" && (
            <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center mb-2">
              <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 11H7v6h2v-6zm4 0h-2v6h2v-6zm4 0h-2v6h2v-6zm2.5 5.5v1h-15v-1h15zM12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/>
              </svg>
            </div>
          )}
          
          {featured && (
            <div className="absolute top-3 right-3">
              <Badge className="bg-primary text-primary-foreground text-xs">
                Featured
              </Badge>
            </div>
          )}
        </div>
      </div>
      
      <div className="p-6">
        {/* Meta Information */}
        <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-3">
          <Badge variant="outline">{category}</Badge>
          <span>•</span>
          <div className="flex items-center">
            <Clock className="w-3 h-3 mr-1" />
            <span>{readTime} min read</span>
          </div>
          <span>•</span>
          <div className="flex items-center">
            <Calendar className="w-3 h-3 mr-1" />
            <span>{formattedDate}</span>
          </div>
        </div>
        
        {/* Title */}
        <h3 className="text-xl font-semibold mb-3 leading-tight line-clamp-2 group-hover:text-primary transition-colors">
          {title}
        </h3>
        
        {/* Excerpt */}
        <p className="text-muted-foreground mb-4 line-clamp-3 leading-relaxed">
          {excerpt}
        </p>
        
        {/* Read More Button */}
        <Button asChild variant="ghost" className="group/button p-0 h-auto font-medium" data-testid={`button-read-article-${slug}`}>
          <a href={`/blog/${slug}`} className="flex items-center">
            Read More
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/button:translate-x-1" />
          </a>
        </Button>
      </div>
    </article>
  );
}
