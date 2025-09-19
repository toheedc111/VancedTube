import { Helmet } from "react-helmet-async";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { trackEvent } from "@/lib/analytics";
import { 
  CheckCircle, 
  X, 
  Download, 
  DollarSign,
  Star,
  Users,
  Shield,
  Smartphone,
  Tv,
  Music,
  Crown
} from "lucide-react";

export default function ComparisonPage() {
  const handleDownloadClick = (source: string) => {
    trackEvent('download_click', 'comparison_page', source);
  };

  const features = [
    {
      category: "Ad Blocking",
      items: [
        {
          feature: "Video Ad Blocking",
          vanced: true,
          premium: true,
          revanced: true,
          newpipe: true,
        },
        {
          feature: "Banner Ad Blocking",
          vanced: true,
          premium: true,
          revanced: true,
          newpipe: true,
        },
        {
          feature: "Sponsored Content Blocking",
          vanced: false,
          premium: false,
          revanced: false,
          newpipe: false,
        }
      ]
    },
    {
      category: "Playback Features",
      items: [
        {
          feature: "Background Playback",
          vanced: true,
          premium: true,
          revanced: true,
          newpipe: true,
        },
        {
          feature: "Picture-in-Picture",
          vanced: true,
          premium: true,
          revanced: true,
          newpipe: false,
        },
        {
          feature: "Offline Downloads",
          vanced: false,
          premium: true,
          revanced: false,
          newpipe: true,
        }
      ]
    },
    {
      category: "Advanced Features",
      items: [
        {
          feature: "SponsorBlock Integration",
          vanced: true,
          premium: false,
          revanced: true,
          newpipe: false,
        },
        {
          feature: "Return YouTube Dislike",
          vanced: true,
          premium: false,
          revanced: true,
          newpipe: false,
        },
        {
          feature: "Custom Themes",
          vanced: true,
          premium: false,
          revanced: true,
          newpipe: true,
        }
      ]
    },
    {
      category: "Content & Access",
      items: [
        {
          feature: "YouTube Originals",
          vanced: false,
          premium: true,
          revanced: false,
          newpipe: false,
        },
        {
          feature: "YouTube Music Access",
          vanced: false,
          premium: true,
          revanced: false,
          newpipe: false,
        },
        {
          feature: "Google Account Login",
          vanced: true,
          premium: true,
          revanced: true,
          newpipe: false,
        }
      ]
    }
  ];

  const platforms = [
    {
      name: "YouTube Vanced",
      description: "Modified YouTube app with premium features",
      price: "Free",
      priceNote: "One-time download",
      rating: 4.8,
      users: "50M+",
      pros: [
        "Complete ad blocking",
        "SponsorBlock integration",
        "Return YouTube dislike",
        "AMOLED dark theme",
        "Background playback",
        "Picture-in-Picture mode"
      ],
      cons: [
        "Android only",
        "Requires sideloading",
        "No official updates",
        "Potential ToS violation"
      ],
      bestFor: "Users who want premium features for free and don't mind sideloading",
      downloadUrl: "/download",
      featured: true
    },
    {
      name: "YouTube Premium",
      description: "Official YouTube subscription service",
      price: "$11.99",
      priceNote: "per month",
      rating: 4.5,
      users: "100M+",
      pros: [
        "Official Google support",
        "YouTube Music included",
        "Offline downloads",
        "YouTube Originals",
        "Cross-platform sync",
        "Family plan available"
      ],
      cons: [
        "Monthly subscription cost",
        "No SponsorBlock",
        "No dislike counter",
        "Limited customization"
      ],
      bestFor: "Users who want official support and YouTube Music",
      downloadUrl: "https://youtube.com/premium"
    },
    {
      name: "ReVanced",
      description: "Open-source successor to YouTube Vanced",
      price: "Free",
      priceNote: "Open source",
      rating: 4.6,
      users: "10M+",
      pros: [
        "Open source development",
        "Regular updates",
        "SponsorBlock support",
        "Customizable patches",
        "Community-driven",
        "Similar to Vanced"
      ],
      cons: [
        "Complex setup process",
        "Requires building APK",
        "Less user-friendly",
        "Beta stability issues"
      ],
      bestFor: "Tech-savvy users who want continued Vanced-like experience",
      downloadUrl: "https://revanced.app"
    },
    {
      name: "NewPipe",
      description: "Privacy-focused YouTube client",
      price: "Free",
      priceNote: "FOSS",
      rating: 4.4,
      users: "5M+",
      pros: [
        "Complete privacy",
        "No Google services",
        "Download support",
        "Background playback",
        "Lightweight app",
        "F-Droid available"
      ],
      cons: [
        "No account login",
        "No personalization",
        "Different interface",
        "No casting support"
      ],
      bestFor: "Privacy-conscious users who don't need Google account features",
      downloadUrl: "https://newpipe.net"
    }
  ];

  return (
    <>
      <Helmet>
        <title>YouTube Vanced vs Premium vs ReVanced vs NewPipe - Complete Comparison 2025</title>
        <meta name="description" content="Compare YouTube Vanced, YouTube Premium, ReVanced, and NewPipe. Features, pricing, pros and cons to help you choose the best YouTube enhancement solution." />
        <meta name="keywords" content="youtube vanced vs premium, revanced vs vanced, newpipe vs youtube, youtube alternatives comparison, best youtube app" />
        <link rel="canonical" href="https://vanced.me/comparison" />
        
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ComparisonTable",
            "name": "YouTube Enhancement Apps Comparison",
            "description": "Detailed comparison of YouTube Vanced, YouTube Premium, ReVanced, and NewPipe",
            "comparableProduct": [
              {
                "@type": "SoftwareApplication",
                "name": "YouTube Vanced",
                "operatingSystem": "Android",
                "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" }
              },
              {
                "@type": "SoftwareApplication", 
                "name": "YouTube Premium",
                "operatingSystem": "Android, iOS",
                "offers": { "@type": "Offer", "price": "11.99", "priceCurrency": "USD" }
              }
            ]
          })}
        </script>
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        
        {/* Comparison Hero */}
        <section className="py-20 bg-gradient-to-br from-background via-muted/20 to-accent/10">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-accent text-accent-foreground mb-6">
                <Shield className="w-4 h-4 mr-2" />
                Unbiased Comparison
              </div>
              
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
                YouTube <span className="gradient-text">Enhancement</span>
                <span className="block">Apps Comparison</span>
              </h1>
              
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed max-w-3xl mx-auto">
                Compare YouTube Vanced, YouTube Premium, ReVanced, and NewPipe to find the perfect 
                YouTube enhancement solution for your needs and preferences.
              </p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">4</div>
                  <div className="text-sm text-muted-foreground">Solutions</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">30+</div>
                  <div className="text-sm text-muted-foreground">Features</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">165M+</div>
                  <div className="text-sm text-muted-foreground">Total Users</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">100%</div>
                  <div className="text-sm text-muted-foreground">Unbiased</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Platform Overview Cards */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Platform Overview</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Get to know each platform before diving into the detailed comparison
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              {platforms.map((platform, index) => (
                <Card key={index} className={`relative ${platform.featured ? 'ring-2 ring-primary' : ''}`}>
                  {platform.featured && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <Badge className="bg-primary text-primary-foreground">
                        <Crown className="w-3 h-3 mr-1" />
                        Recommended
                      </Badge>
                    </div>
                  )}
                  
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <CardTitle className="text-2xl">{platform.name}</CardTitle>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-primary">{platform.price}</div>
                        <div className="text-xs text-muted-foreground">{platform.priceNote}</div>
                      </div>
                    </div>
                    <CardDescription className="text-base">{platform.description}</CardDescription>
                    
                    <div className="flex items-center space-x-4 pt-2">
                      <div className="flex items-center">
                        <Star className="w-4 h-4 text-yellow-500 mr-1" />
                        <span className="font-medium">{platform.rating}</span>
                      </div>
                      <div className="flex items-center text-muted-foreground">
                        <Users className="w-4 h-4 mr-1" />
                        <span className="text-sm">{platform.users} users</span>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-6">
                    <div>
                      <h4 className="font-semibold mb-3 text-green-600">Pros</h4>
                      <ul className="space-y-1">
                        {platform.pros.map((pro, proIndex) => (
                          <li key={proIndex} className="flex items-start text-sm">
                            <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                            {pro}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold mb-3 text-red-600">Cons</h4>
                      <ul className="space-y-1">
                        {platform.cons.map((con, conIndex) => (
                          <li key={conIndex} className="flex items-start text-sm">
                            <X className="w-4 h-4 text-red-500 mr-2 mt-0.5 flex-shrink-0" />
                            {con}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold mb-2">Best For</h4>
                      <p className="text-sm text-muted-foreground">{platform.bestFor}</p>
                    </div>
                    
                    <Button 
                      asChild 
                      className="w-full" 
                      variant={platform.featured ? "default" : "outline"}
                      onClick={() => handleDownloadClick(platform.name)}
                      data-testid={`button-get-${platform.name.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      <a href={platform.downloadUrl} target={platform.downloadUrl.startsWith('http') ? '_blank' : '_self'} rel={platform.downloadUrl.startsWith('http') ? 'noopener noreferrer' : ''}>
                        <Download className="mr-2 h-4 w-4" />
                        Get {platform.name}
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Feature Comparison Table */}
        <section className="py-20 bg-muted/20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Detailed Feature Comparison</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Compare features side-by-side to make an informed decision
              </p>
            </div>
            
            <div className="bg-card border border-border rounded-xl overflow-hidden shadow-lg">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border bg-muted/50">
                      <th className="text-left py-4 px-6 font-semibold sticky left-0 bg-muted/50">Feature</th>
                      <th className="text-center py-4 px-6 font-semibold text-primary min-w-[120px]">
                        <div className="flex flex-col items-center">
                          <span>YouTube</span>
                          <span>Vanced</span>
                        </div>
                      </th>
                      <th className="text-center py-4 px-6 font-semibold min-w-[120px]">
                        <div className="flex flex-col items-center">
                          <span>YouTube</span>
                          <span>Premium</span>
                        </div>
                      </th>
                      <th className="text-center py-4 px-6 font-semibold min-w-[120px]">ReVanced</th>
                      <th className="text-center py-4 px-6 font-semibold min-w-[120px]">NewPipe</th>
                    </tr>
                  </thead>
                  <tbody>
                    {features.map((category, categoryIndex) => (
                      <>
                        <tr key={`category-${categoryIndex}`} className="bg-muted/30">
                          <td colSpan={5} className="py-3 px-6 font-semibold text-sm uppercase tracking-wide">
                            {category.category}
                          </td>
                        </tr>
                        {category.items.map((item, itemIndex) => (
                          <tr key={`${categoryIndex}-${itemIndex}`} className={`border-b border-border ${itemIndex % 2 === 0 ? 'bg-muted/10' : ''}`}>
                            <td className="py-4 px-6 font-medium sticky left-0 bg-inherit">{item.feature}</td>
                            <td className="py-4 px-6 text-center">
                              {item.vanced ? (
                                <CheckCircle className="w-6 h-6 text-green-500 mx-auto" />
                              ) : (
                                <X className="w-6 h-6 text-red-500 mx-auto" />
                              )}
                            </td>
                            <td className="py-4 px-6 text-center">
                              {item.premium ? (
                                <CheckCircle className="w-6 h-6 text-green-500 mx-auto" />
                              ) : (
                                <X className="w-6 h-6 text-red-500 mx-auto" />
                              )}
                            </td>
                            <td className="py-4 px-6 text-center">
                              {item.revanced ? (
                                <CheckCircle className="w-6 h-6 text-green-500 mx-auto" />
                              ) : (
                                <X className="w-6 h-6 text-red-500 mx-auto" />
                              )}
                            </td>
                            <td className="py-4 px-6 text-center">
                              {item.newpipe ? (
                                <CheckCircle className="w-6 h-6 text-green-500 mx-auto" />
                              ) : (
                                <X className="w-6 h-6 text-red-500 mx-auto" />
                              )}
                            </td>
                          </tr>
                        ))}
                      </>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Comparison */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Cost Analysis</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Compare the financial impact of each solution over time
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="text-center">
                <CardHeader>
                  <CardTitle className="text-primary">YouTube Vanced</CardTitle>
                  <div className="text-3xl font-bold">$0</div>
                  <CardDescription>Forever</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div>1 Year: <strong>$0</strong></div>
                    <div>3 Years: <strong>$0</strong></div>
                    <div>5 Years: <strong>$0</strong></div>
                  </div>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <CardTitle>YouTube Premium</CardTitle>
                  <div className="text-3xl font-bold">$11.99</div>
                  <CardDescription>per month</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div>1 Year: <strong>$143.88</strong></div>
                    <div>3 Years: <strong>$431.64</strong></div>
                    <div>5 Years: <strong>$719.40</strong></div>
                  </div>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <CardTitle className="text-green-600">ReVanced</CardTitle>
                  <div className="text-3xl font-bold">$0</div>
                  <CardDescription>Open Source</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div>1 Year: <strong>$0</strong></div>
                    <div>3 Years: <strong>$0</strong></div>
                    <div>5 Years: <strong>$0</strong></div>
                  </div>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <CardTitle className="text-blue-600">NewPipe</CardTitle>
                  <div className="text-3xl font-bold">$0</div>
                  <CardDescription>FOSS</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div>1 Year: <strong>$0</strong></div>
                    <div>3 Years: <strong>$0</strong></div>
                    <div>5 Years: <strong>$0</strong></div>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <div className="mt-12 text-center">
              <div className="inline-flex items-center px-6 py-3 bg-green-100 text-green-800 rounded-lg">
                <DollarSign className="w-5 h-5 mr-2" />
                <span className="font-medium">
                  YouTube Vanced saves you <strong>$719.40</strong> over 5 years compared to YouTube Premium
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Final Recommendation */}
        <section className="py-20 bg-muted/20">
          <div className="container mx-auto px-4">
            <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-8 lg:p-12">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-4">Our Recommendation</h2>
                <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                  Based on features, cost, and user experience, here's what we recommend for different user types
                </p>
              </div>
              
              <div className="grid md:grid-cols-3 gap-8">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Smartphone className="w-5 h-5 mr-2" />
                      Casual Users
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-4">
                      <div className="text-2xl font-bold text-primary mb-2">YouTube Vanced</div>
                      <p className="text-sm text-muted-foreground">
                        Perfect balance of features and simplicity. Easy to install and use with all essential ad-blocking features.
                      </p>
                    </div>
                    <Button asChild className="w-full" data-testid="button-casual-recommendation">
                      <a href="/download">
                        <Download className="mr-2 h-4 w-4" />
                        Get YouTube Vanced
                      </a>
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Shield className="w-5 h-5 mr-2" />
                      Privacy Focused
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-4">
                      <div className="text-2xl font-bold text-blue-600 mb-2">NewPipe</div>
                      <p className="text-sm text-muted-foreground">
                        No tracking, no Google services, complete privacy. Perfect for users who prioritize data protection.
                      </p>
                    </div>
                    <Button asChild variant="outline" className="w-full" data-testid="button-privacy-recommendation">
                      <a href="https://newpipe.net" target="_blank" rel="noopener noreferrer">
                        <Download className="mr-2 h-4 w-4" />
                        Get NewPipe
                      </a>
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Music className="w-5 h-5 mr-2" />
                      Music Lovers
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-4">
                      <div className="text-2xl font-bold text-red-600 mb-2">YouTube Premium</div>
                      <p className="text-sm text-muted-foreground">
                        Includes YouTube Music, offline downloads, and official support. Best value for music streaming.
                      </p>
                    </div>
                    <Button asChild variant="outline" className="w-full" data-testid="button-music-recommendation">
                      <a href="https://youtube.com/premium" target="_blank" rel="noopener noreferrer">
                        <Download className="mr-2 h-4 w-4" />
                        Get YouTube Premium
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}
