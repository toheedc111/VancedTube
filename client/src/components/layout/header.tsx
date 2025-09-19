import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { trackEvent } from "@/lib/analytics";
import { Menu, Youtube, Download, X } from "lucide-react";

export default function Header() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigation = [
    { name: "Features", href: "/features" },
    { name: "Download", href: "/download" },
    { name: "Guides", href: "/guides" },
    { name: "Comparison", href: "/comparison" },
    { name: "Blog", href: "/blog" },
  ];

  const handleDownloadClick = () => {
    trackEvent('download_click', 'header', 'main_cta');
  };

  const handleMobileMenuToggle = () => {
    setMobileMenuOpen(!mobileMenuOpen);
    trackEvent('menu_toggle', 'mobile', mobileMenuOpen ? 'close' : 'open');
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/">
            <a className="flex items-center space-x-2 hover:opacity-80 transition-opacity" data-testid="link-home-logo">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Youtube className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold hidden sm:block">YouTube Vanced</span>
            </a>
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
            {navigation.map((item) => (
              <Link key={item.name} href={item.href}>
                <a 
                  className={`transition-colors hover:text-foreground/80 ${
                    location === item.href ? 'text-foreground' : 'text-muted-foreground'
                  }`}
                  data-testid={`nav-link-${item.name.toLowerCase()}`}
                >
                  {item.name}
                </a>
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <Button 
              asChild 
              onClick={handleDownloadClick}
              data-testid="button-header-download"
            >
              <Link href="/download">
                <a>
                  <Download className="mr-2 h-4 w-4" />
                  Download Now
                </a>
              </Link>
            </Button>
          </div>

          {/* Mobile Menu */}
          <div className="md:hidden">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={handleMobileMenuToggle}
                  data-testid="button-mobile-menu-trigger"
                >
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <div className="flex flex-col h-full">
                  {/* Mobile Header */}
                  <div className="flex items-center justify-between pb-4 border-b border-border">
                    <Link href="/">
                      <a className="flex items-center space-x-2" onClick={() => setMobileMenuOpen(false)}>
                        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                          <Youtube className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-lg font-bold">YouTube Vanced</span>
                      </a>
                    </Link>
                  </div>
                  
                  {/* Mobile Navigation */}
                  <nav className="flex-1 py-6">
                    <div className="space-y-4">
                      {navigation.map((item) => (
                        <Link key={item.name} href={item.href}>
                          <a 
                            className={`block py-2 px-3 rounded-lg text-lg transition-colors ${
                              location === item.href 
                                ? 'bg-accent text-accent-foreground' 
                                : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'
                            }`}
                            onClick={() => setMobileMenuOpen(false)}
                            data-testid={`mobile-nav-link-${item.name.toLowerCase()}`}
                          >
                            {item.name}
                          </a>
                        </Link>
                      ))}
                    </div>
                  </nav>
                  
                  {/* Mobile CTA */}
                  <div className="border-t border-border pt-6">
                    <Button 
                      asChild 
                      className="w-full" 
                      size="lg"
                      onClick={() => {
                        handleDownloadClick();
                        setMobileMenuOpen(false);
                      }}
                      data-testid="button-mobile-download"
                    >
                      <Link href="/download">
                        <a>
                          <Download className="mr-2 h-5 w-5" />
                          Download YouTube Vanced
                        </a>
                      </Link>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
