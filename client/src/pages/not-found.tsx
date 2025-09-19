import { Helmet } from "react-helmet-async";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { AlertCircle, Home, Search, Download } from "lucide-react";

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>404 - Page Not Found | YouTube Vanced</title>
        <meta name="description" content="The page you're looking for doesn't exist. Return to YouTube Vanced homepage or explore our guides and downloads." />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        
        <main className="flex-1 flex items-center justify-center px-4 py-20">
          <div className="text-center max-w-md mx-auto">
            <div className="w-24 h-24 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-8">
              <AlertCircle className="w-12 h-12 text-destructive" />
            </div>
            
            <h1 className="text-4xl font-bold text-foreground mb-4">404</h1>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Page Not Found</h2>
            
            <p className="text-muted-foreground mb-8 leading-relaxed">
              The page you're looking for doesn't exist or has been moved. 
              Let's get you back on track with YouTube Vanced.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild data-testid="button-404-home">
                <a href="/">
                  <Home className="mr-2 h-4 w-4" />
                  Go Home
                </a>
              </Button>
              
              <Button asChild variant="outline" data-testid="button-404-download">
                <a href="/download">
                  <Download className="mr-2 h-4 w-4" />
                  Download Vanced
                </a>
              </Button>
            </div>

            <div className="mt-12 pt-8 border-t border-border">
              <h3 className="text-lg font-semibold mb-4">Popular Pages</h3>
              <div className="space-y-2">
                <a 
                  href="/features" 
                  className="block text-primary hover:text-primary/80 transition-colors"
                  data-testid="link-404-features"
                >
                  Features & Benefits
                </a>
                <a 
                  href="/guides" 
                  className="block text-primary hover:text-primary/80 transition-colors"
                  data-testid="link-404-guides"
                >
                  Installation Guides
                </a>
                <a 
                  href="/comparison" 
                  className="block text-primary hover:text-primary/80 transition-colors"
                  data-testid="link-404-comparison"
                >
                  Vanced vs Premium
                </a>
                <a 
                  href="/blog" 
                  className="block text-primary hover:text-primary/80 transition-colors"
                  data-testid="link-404-blog"
                >
                  Latest News & Guides
                </a>
              </div>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}
