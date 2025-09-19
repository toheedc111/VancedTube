import { Helmet } from "react-helmet-async";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import HeroSection from "@/components/ui/hero-section";
import FeatureCard from "@/components/ui/feature-card";
import DownloadCard from "@/components/ui/download-card";
import FAQItem from "@/components/ui/faq-item";
import BlogCard from "@/components/ui/blog-card";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { trackEvent } from "@/lib/analytics";
import { 
  Shield, 
  Headphones, 
  ExternalLink, 
  FastForward, 
  ThumbsDown, 
  Moon,
  Download,
  Info,
  CheckCircle,
  Star,
  Signal,
  Wifi,
  Battery
} from "lucide-react";

export default function Home() {
  const { data: featuredArticles } = useQuery({
    queryKey: ["/api/articles", "featured=true"],
  });

  const { data: featuredDownloads } = useQuery({
    queryKey: ["/api/downloads", "featured=true"],
  });

  const { data: faqs } = useQuery({
    queryKey: ["/api/faqs"],
  });

  const features = [
    {
      icon: Shield,
      title: "Complete Ad Blocking",
      description: "Block all video ads, banner ads, and sponsored content. Watch videos uninterrupted with zero advertisements.",
    },
    {
      icon: Headphones,
      title: "Background Playback",
      description: "Listen to videos with screen off or while using other apps. Perfect for music and podcasts.",
    },
    {
      icon: ExternalLink,
      title: "Picture-in-Picture",
      description: "Watch videos in a floating window while multitasking. Supports Android 8.0 and above.",
    },
    {
      icon: FastForward,
      title: "SponsorBlock Integration",
      description: "Automatically skip sponsored segments, intros, outros, and self-promotion in videos.",
    },
    {
      icon: ThumbsDown,
      title: "Return Dislike Counter",
      description: "See dislike counts that YouTube removed. Make informed decisions about video quality.",
    },
    {
      icon: Moon,
      title: "True AMOLED Dark",
      description: "Pure black theme that saves battery on OLED screens and reduces eye strain.",
    },
  ];

  const handleDownloadClick = (type: string) => {
    trackEvent('download_click', 'engagement', type);
  };

  return (
    <>
      <Helmet>
        <title>YouTube Vanced APK Download 2025 - Official Ad-Free YouTube App | Vanced.me</title>
        <meta name="description" content="Download YouTube Vanced APK 2025 - Official ad-free YouTube app with background play, sponsor block, and premium features. Latest version 20.13.41 for Android devices." />
        <meta name="keywords" content="youtube vanced apk, youtube vanced download, youtube vanced 2025, ad free youtube, youtube premium free, background play youtube" />
        <link rel="canonical" href="https://vanced.me/" />
        
        <script type="application/ld+json">
          {JSON.stringify({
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
          })}
        </script>
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        
        {/* Hero Section */}
        <HeroSection />

        {/* Key Features Overview */}
        <section id="features" className="py-20 bg-muted/20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Why Choose YouTube Vanced?</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Discover the premium YouTube experience with advanced features that transform how you watch videos
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <FeatureCard
                  key={index}
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Download Section */}
        <section id="download" className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Download YouTube Vanced APK</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Get the latest version with all premium features unlocked. Updated September 2025.
              </p>
            </div>
            
            <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {/* Main Vanced Download */}
              <div className="lg:col-span-2">
                <DownloadCard
                  title="YouTube Vanced"
                  description="Latest version with all premium features"
                  version="20.13.41"
                  features={[
                    "Ad-free experience",
                    "Background playback",
                    "PiP mode support",
                    "SponsorBlock integration"
                  ]}
                  primaryButton={{
                    text: "Download APK (32MB)",
                    onClick: () => handleDownloadClick('vanced_main')
                  }}
                  secondaryButton={{
                    text: "Vanced Manager",
                    onClick: () => handleDownloadClick('vanced_manager')
                  }}
                  warning="Important: You must also install MicroG for Google account login functionality."
                />
              </div>
              
              {/* MicroG Download */}
              <div className="bg-card border border-border rounded-xl p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center">
                    <i className="fas fa-google text-primary"></i>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold">MicroG</h4>
                    <p className="text-sm text-muted-foreground">Required for login</p>
                  </div>
                </div>
                
                <p className="text-sm text-muted-foreground mb-4">
                  Install this first to enable Google account sign-in with YouTube Vanced.
                </p>
                
                <Button 
                  className="w-full" 
                  variant="secondary"
                  onClick={() => handleDownloadClick('microg')}
                  data-testid="button-download-microg"
                >
                  <Download className="mr-2 h-4 w-4" />
                  Download MicroG
                </Button>
                
                <div className="mt-4 text-xs text-muted-foreground">
                  Version: 0.3.1.4.240913<br/>
                  Size: 12MB
                </div>
              </div>
            </div>
            
            {/* Installation Steps */}
            <div className="mt-16 bg-muted/30 rounded-xl p-8">
              <h3 className="text-xl font-bold mb-6 text-center">Quick Installation Guide</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">1</div>
                  <h4 className="font-semibold mb-2">Download APKs</h4>
                  <p className="text-sm text-muted-foreground">Download both YouTube Vanced and MicroG APK files</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">2</div>
                  <h4 className="font-semibold mb-2">Enable Unknown Sources</h4>
                  <p className="text-sm text-muted-foreground">Allow installation from unknown sources in Android settings</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">3</div>
                  <h4 className="font-semibold mb-2">Install & Login</h4>
                  <p className="text-sm text-muted-foreground">Install MicroG first, then Vanced, and sign in with Google</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Comparison Table */}
        <section id="comparison" className="py-20 bg-muted/20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">YouTube Vanced vs Alternatives</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                See how YouTube Vanced compares to other YouTube enhancement solutions
              </p>
            </div>
            
            <div className="bg-card border border-border rounded-xl overflow-hidden shadow-lg">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border bg-muted/50">
                      <th className="text-left py-4 px-6 font-semibold">Features</th>
                      <th className="text-center py-4 px-6 font-semibold text-primary">YouTube Vanced</th>
                      <th className="text-center py-4 px-6 font-semibold">YouTube Premium</th>
                      <th className="text-center py-4 px-6 font-semibold">ReVanced</th>
                      <th className="text-center py-4 px-6 font-semibold">NewPipe</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-border">
                      <td className="py-4 px-6 font-medium">Ad Blocking</td>
                      <td className="py-4 px-6 text-center"><CheckCircle className="w-6 h-6 text-green-500 mx-auto" /></td>
                      <td className="py-4 px-6 text-center"><CheckCircle className="w-6 h-6 text-green-500 mx-auto" /></td>
                      <td className="py-4 px-6 text-center"><CheckCircle className="w-6 h-6 text-green-500 mx-auto" /></td>
                      <td className="py-4 px-6 text-center"><CheckCircle className="w-6 h-6 text-green-500 mx-auto" /></td>
                    </tr>
                    <tr className="border-b border-border bg-muted/20">
                      <td className="py-4 px-6 font-medium">Background Playback</td>
                      <td className="py-4 px-6 text-center"><CheckCircle className="w-6 h-6 text-green-500 mx-auto" /></td>
                      <td className="py-4 px-6 text-center"><CheckCircle className="w-6 h-6 text-green-500 mx-auto" /></td>
                      <td className="py-4 px-6 text-center"><CheckCircle className="w-6 h-6 text-green-500 mx-auto" /></td>
                      <td className="py-4 px-6 text-center"><CheckCircle className="w-6 h-6 text-green-500 mx-auto" /></td>
                    </tr>
                    <tr className="border-b border-border">
                      <td className="py-4 px-6 font-medium">Cost</td>
                      <td className="py-4 px-6 text-center text-green-600 font-medium">Free</td>
                      <td className="py-4 px-6 text-center text-red-600 font-medium">$11.99/mo</td>
                      <td className="py-4 px-6 text-center text-green-600 font-medium">Free</td>
                      <td className="py-4 px-6 text-center text-green-600 font-medium">Free</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Get answers to the most common questions about YouTube Vanced
              </p>
            </div>
            
            <div className="max-w-4xl mx-auto">
              <div className="space-y-4">
                {faqs?.slice(0, 6).map((faq) => (
                  <FAQItem
                    key={faq.id}
                    question={faq.question}
                    answer={faq.answer}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Blog Section */}
        <section id="blog" className="py-20 bg-muted/20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Latest News & Guides</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Stay updated with the latest YouTube Vanced news, updates, and comprehensive guides
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredArticles?.slice(0, 3).map((article) => (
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
            
            <div className="text-center mt-12">
              <Button asChild size="lg" data-testid="button-view-all-articles">
                <a href="/blog">
                  View All Articles
                  <i className="fas fa-arrow-right ml-2"></i>
                </a>
              </Button>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}
