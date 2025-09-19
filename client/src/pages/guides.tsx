import { Helmet } from "react-helmet-async";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { useRoute } from "wouter";
import { 
  Smartphone, 
  Shield, 
  Tv, 
  AlertTriangle, 
  CheckCircle, 
  Download, 
  Clock,
  ArrowRight,
  Settings
} from "lucide-react";

export default function GuidesPage() {
  const [match, params] = useRoute("/guides/:slug");
  const { data: guides } = useQuery({
    queryKey: ["/api/guides", "published=true"],
  });

  const { data: guide } = useQuery({
    queryKey: ["/api/guides", params?.slug],
    enabled: !!params?.slug,
  });

  // If viewing a specific guide
  if (match && guide) {
    return (
      <>
        <Helmet>
          <title>{guide.title} - YouTube Vanced Installation Guide</title>
          <meta name="description" content={guide.excerpt} />
          <meta name="keywords" content={`youtube vanced installation, ${guide.androidVersion}, ${guide.difficulty} guide`} />
          <link rel="canonical" href={`https://vanced.me/guides/${guide.slug}`} />
        </Helmet>

        <div className="min-h-screen bg-background">
          <Header />
          
          <article className="py-20">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                {/* Guide Header */}
                <div className="mb-12">
                  <div className="flex items-center gap-2 mb-4">
                    <Badge variant="secondary">{guide.androidVersion}</Badge>
                    <Badge variant={guide.difficulty === 'beginner' ? 'default' : guide.difficulty === 'intermediate' ? 'secondary' : 'destructive'}>
                      {guide.difficulty}
                    </Badge>
                  </div>
                  
                  <h1 className="text-4xl lg:text-5xl font-bold mb-6">{guide.title}</h1>
                  <p className="text-xl text-muted-foreground leading-relaxed">{guide.excerpt}</p>
                </div>

                {/* Guide Steps */}
                <div className="space-y-8">
                  {guide.steps.map((step, index) => (
                    <div key={index} className="bg-card border border-border rounded-xl p-8">
                      <div className="flex items-start space-x-4">
                        <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0">
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                          <div className="prose prose-lg max-w-none text-muted-foreground">
                            <p>{step.content}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Guide Content */}
                <div className="mt-12 prose prose-lg max-w-none">
                  <div dangerouslySetInnerHTML={{ __html: guide.content.replace(/\n/g, '<br>') }} />
                </div>

                {/* Navigation */}
                <div className="mt-12 flex justify-between items-center">
                  <Button asChild variant="outline" data-testid="button-back-to-guides">
                    <a href="/guides">
                      ← Back to Guides
                    </a>
                  </Button>
                  <Button asChild data-testid="button-download-now">
                    <a href="/download">
                      <Download className="mr-2 h-4 w-4" />
                      Download Now
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </article>

          <Footer />
        </div>
      </>
    );
  }

  // Guides listing page
  const guideCategories = [
    {
      icon: Smartphone,
      title: "Android Versions",
      description: "Installation guides for different Android versions",
      guides: guides?.filter(g => g.androidVersion.includes('Android')) || [],
    },
    {
      icon: Shield,
      title: "Advanced Installation",
      description: "Root, Magisk, and advanced setup methods",
      guides: guides?.filter(g => g.difficulty === 'advanced') || [],
    },
    {
      icon: Tv,
      title: "Special Devices",
      description: "Android TV, tablets, and other devices",
      guides: guides?.filter(g => g.androidVersion.includes('TV')) || [],
    },
    {
      icon: AlertTriangle,
      title: "Troubleshooting",
      description: "Fix common problems and issues",
      guides: guides?.filter(g => g.title.toLowerCase().includes('troubleshoot')) || [],
    },
  ];

  return (
    <>
      <Helmet>
        <title>YouTube Vanced Installation Guides - Step-by-Step Instructions</title>
        <meta name="description" content="Complete installation guides for YouTube Vanced on all Android versions. Step-by-step instructions with screenshots and troubleshooting tips." />
        <meta name="keywords" content="youtube vanced installation guide, how to install youtube vanced, android installation, vanced setup" />
        <link rel="canonical" href="https://vanced.me/guides" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        
        {/* Guides Hero */}
        <section className="py-20 bg-gradient-to-br from-background via-muted/20 to-accent/10">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-accent text-accent-foreground mb-6">
                <Settings className="w-4 h-4 mr-2" />
                Installation Made Easy
              </div>
              
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
                Installation <span className="gradient-text">Guides</span>
                <span className="block">Step-by-Step Instructions</span>
              </h1>
              
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed max-w-3xl mx-auto">
                Comprehensive installation guides for YouTube Vanced on all Android versions and devices. 
                From basic setup to advanced configurations, we've got you covered.
              </p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">15+</div>
                  <div className="text-sm text-muted-foreground">Android Versions</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">50+</div>
                  <div className="text-sm text-muted-foreground">Step-by-Step Guides</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">1000+</div>
                  <div className="text-sm text-muted-foreground">Screenshots</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">24/7</div>
                  <div className="text-sm text-muted-foreground">Support</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Start Guide */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Quick Start Guide</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Get YouTube Vanced up and running in just a few simple steps
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold">
                  1
                </div>
                <h3 className="text-xl font-semibold mb-3">Download Files</h3>
                <p className="text-muted-foreground mb-4">
                  Download YouTube Vanced APK and MicroG from our secure servers
                </p>
                <Button asChild variant="outline" size="sm" data-testid="button-download-files">
                  <a href="/download">
                    <Download className="mr-2 h-4 w-4" />
                    Download
                  </a>
                </Button>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold">
                  2
                </div>
                <h3 className="text-xl font-semibold mb-3">Enable Installation</h3>
                <p className="text-muted-foreground mb-4">
                  Allow installation from unknown sources in your Android settings
                </p>
                <Button variant="outline" size="sm" disabled>
                  <Settings className="mr-2 h-4 w-4" />
                  Settings
                </Button>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold">
                  3
                </div>
                <h3 className="text-xl font-semibold mb-3">Install & Enjoy</h3>
                <p className="text-muted-foreground mb-4">
                  Install MicroG first, then YouTube Vanced, and start enjoying ad-free videos
                </p>
                <Button variant="outline" size="sm" disabled>
                  <CheckCircle className="mr-2 h-4 w-4" />
                  Complete
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Guide Categories */}
        <section className="py-20 bg-muted/20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Installation Guides by Category</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Choose the guide that matches your device and experience level
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {guideCategories.map((category, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                      <category.icon className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{category.title}</CardTitle>
                    <CardDescription>{category.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {category.guides.slice(0, 3).map((guide, guideIndex) => (
                        <div key={guideIndex}>
                          <a 
                            href={`/guides/${guide.slug}`}
                            className="block text-sm hover:text-primary transition-colors"
                            data-testid={`link-guide-${guide.slug}`}
                          >
                            {guide.title}
                          </a>
                        </div>
                      ))}
                      {category.guides.length > 3 && (
                        <div className="text-xs text-muted-foreground">
                          +{category.guides.length - 3} more guides
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* All Guides */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">All Installation Guides</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Browse our complete collection of detailed installation guides
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {guides?.map((guide) => (
                <Card key={guide.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="secondary">{guide.androidVersion}</Badge>
                      <Badge variant={
                        guide.difficulty === 'beginner' ? 'default' : 
                        guide.difficulty === 'intermediate' ? 'secondary' : 
                        'destructive'
                      }>
                        {guide.difficulty}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg leading-tight">{guide.title}</CardTitle>
                    <CardDescription className="line-clamp-2">{guide.excerpt}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Clock className="w-4 h-4 mr-1" />
                        {guide.steps.length} steps
                      </div>
                      <Button asChild variant="ghost" size="sm" data-testid={`button-view-guide-${guide.slug}`}>
                        <a href={`/guides/${guide.slug}`}>
                          View Guide
                          <ArrowRight className="ml-1 h-4 w-4" />
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Support CTA */}
        <section className="py-20 bg-muted/20">
          <div className="container mx-auto px-4">
            <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-8 lg:p-12 text-center">
              <h2 className="text-3xl font-bold mb-4">Need Help with Installation?</h2>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Still having trouble? Check our troubleshooting guides or contact our support team for assistance.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" data-testid="button-troubleshooting">
                  <a href="/guides?category=troubleshooting">
                    <AlertTriangle className="mr-2 h-5 w-5" />
                    Troubleshooting
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg" data-testid="button-contact-support">
                  <a href="/contact">
                    Contact Support
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}
