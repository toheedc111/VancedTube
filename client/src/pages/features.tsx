import { Helmet } from "react-helmet-async";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import FeatureCard from "@/components/ui/feature-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Shield, 
  Headphones, 
  ExternalLink, 
  FastForward, 
  ThumbsDown, 
  Moon,
  Smartphone,
  Settings,
  Eye,
  Volume2,
  PlayCircle,
  Download
} from "lucide-react";

export default function FeaturesPage() {
  const coreFeatures = [
    {
      icon: Shield,
      title: "Complete Ad Blocking",
      description: "Experience YouTube without any interruptions from video ads, banner advertisements, or sponsored content. YouTube Vanced automatically blocks all forms of advertising, allowing for seamless video consumption.",
      benefits: [
        "Blocks all video ads (pre-roll, mid-roll, post-roll)",
        "Removes banner and overlay advertisements",
        "Eliminates sponsored content cards",
        "No more interruptions during viewing"
      ]
    },
    {
      icon: Headphones,
      title: "Background Playback",
      description: "Listen to videos with your screen off or while using other applications. This feature is particularly valuable for music lovers and podcast enthusiasts who want to multitask.",
      benefits: [
        "Play videos with screen turned off",
        "Continue playback while using other apps",
        "Perfect for music and podcasts",
        "Supports all video content types"
      ]
    },
    {
      icon: ExternalLink,
      title: "Picture-in-Picture Mode",
      description: "Watch videos in a floating window while using other apps. This feature supports Android 8.0 and above, providing true multitasking capabilities.",
      benefits: [
        "Floating video window",
        "Resizable player interface",
        "Supports Android 8.0+",
        "True multitasking experience"
      ]
    },
    {
      icon: FastForward,
      title: "SponsorBlock Integration",
      description: "Automatically skip sponsored segments, introductions, outros, and self-promotion sections within videos. This community-driven feature saves time and enhances viewing experience.",
      benefits: [
        "Skip sponsored segments automatically",
        "Remove intro/outro sections",
        "Community-driven segment detection",
        "Customizable skip categories"
      ]
    },
    {
      icon: ThumbsDown,
      title: "Return YouTube Dislike",
      description: "See the dislike count that YouTube removed in 2021. This feature helps users make informed decisions about video quality and content value.",
      benefits: [
        "View hidden dislike counts",
        "Make informed viewing decisions",
        "Community-sourced dislike data",
        "Better content quality assessment"
      ]
    },
    {
      icon: Moon,
      title: "True AMOLED Dark Theme",
      description: "Enjoy a pure black theme that saves battery life on OLED displays and reduces eye strain during extended viewing sessions.",
      benefits: [
        "Pure black AMOLED optimization",
        "Significant battery savings",
        "Reduced eye strain",
        "Enhanced night viewing"
      ]
    }
  ];

  const advancedFeatures = [
    {
      icon: Settings,
      title: "Advanced Customization",
      description: "Extensive customization options including custom themes, interface modifications, and personalized settings.",
      features: [
        "Custom color themes",
        "Interface element toggles",
        "Layout customization",
        "Personalized controls"
      ]
    },
    {
      icon: Volume2,
      title: "Swipe Controls",
      description: "Intuitive gesture controls for brightness and volume adjustment while watching videos.",
      features: [
        "Swipe for volume control",
        "Brightness adjustment gestures",
        "Customizable sensitivity",
        "Left/right side controls"
      ]
    },
    {
      icon: PlayCircle,
      title: "Playback Enhancement",
      description: "Advanced playback features including speed control, repeat options, and quality preferences.",
      features: [
        "Variable playback speeds",
        "Auto-repeat functionality",
        "Default quality settings",
        "Codec optimization"
      ]
    },
    {
      icon: Eye,
      title: "Interface Improvements",
      description: "Enhanced user interface with better navigation, cleaner layouts, and improved accessibility.",
      features: [
        "Cleaner interface design",
        "Improved navigation",
        "Better accessibility",
        "Customizable layouts"
      ]
    }
  ];

  return (
    <>
      <Helmet>
        <title>YouTube Vanced Features - Complete Ad-Free YouTube Experience</title>
        <meta name="description" content="Explore all YouTube Vanced features including ad-blocking, background play, sponsor block, PiP mode, and advanced customization options. Transform your YouTube experience." />
        <meta name="keywords" content="youtube vanced features, ad blocker youtube, background play, sponsor block, pip mode, youtube customization" />
        <link rel="canonical" href="https://vanced.me/features" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        
        {/* Features Hero */}
        <section className="py-20 bg-gradient-to-br from-background via-muted/20 to-accent/10">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-accent text-accent-foreground mb-6">
                <PlayCircle className="w-4 h-4 mr-2" />
                Premium Features for Free
              </div>
              
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
                YouTube Vanced <span className="gradient-text">Features</span>
                <span className="block">Everything You Need</span>
              </h1>
              
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed max-w-3xl mx-auto">
                Discover the comprehensive feature set that makes YouTube Vanced the ultimate YouTube enhancement. 
                From ad-blocking to advanced customization, experience YouTube like never before.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" data-testid="button-download-now">
                  <a href="/download">
                    <Download className="mr-2 h-5 w-5" />
                    Download Now
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg" data-testid="button-view-comparison">
                  <a href="/comparison">
                    View Comparison
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Core Features */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <Badge variant="secondary" className="mb-4">Core Features</Badge>
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Essential YouTube Enhancements</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                The fundamental features that transform your YouTube experience
              </p>
            </div>
            
            <div className="space-y-16">
              {coreFeatures.map((feature, index) => (
                <div key={index} className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                  <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                    <div className="flex items-center mb-6">
                      <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mr-4">
                        <feature.icon className="w-8 h-8 text-primary" />
                      </div>
                      <h3 className="text-2xl font-bold">{feature.title}</h3>
                    </div>
                    
                    <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                      {feature.description}
                    </p>
                    
                    <div className="space-y-3">
                      {feature.benefits.map((benefit, benefitIndex) => (
                        <div key={benefitIndex} className="flex items-center">
                          <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                          <span className="text-sm">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className={`bg-card border border-border rounded-xl p-8 ${index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                    {/* Feature demonstration mockup */}
                    <div className="bg-gray-900 rounded-lg p-4 text-white">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-2">
                          <div className="w-6 h-6 bg-red-500 rounded"></div>
                          <span className="text-sm font-medium">YouTube Vanced</span>
                        </div>
                        <div className="flex space-x-2">
                          <Smartphone className="w-4 h-4" />
                          <Settings className="w-4 h-4" />
                        </div>
                      </div>
                      
                      <div className="bg-gray-800 rounded aspect-video flex items-center justify-center mb-4">
                        <feature.icon className="w-12 h-12 text-primary" />
                      </div>
                      
                      <div className="text-xs text-gray-400">
                        {feature.title} demonstration
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Advanced Features */}
        <section className="py-20 bg-muted/20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <Badge variant="secondary" className="mb-4">Advanced Features</Badge>
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Power User Enhancements</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Advanced customization and control options for the ultimate YouTube experience
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              {advancedFeatures.map((feature, index) => (
                <div key={index} className="bg-card border border-border rounded-xl p-8">
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mr-4">
                      <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold">{feature.title}</h3>
                  </div>
                  
                  <p className="text-muted-foreground mb-6">
                    {feature.description}
                  </p>
                  
                  <div className="space-y-2">
                    {feature.features.map((item, itemIndex) => (
                      <div key={itemIndex} className="flex items-center text-sm">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3"></div>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Feature Comparison CTA */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-8 lg:p-12 text-center">
              <h2 className="text-3xl font-bold mb-4">Ready to Experience YouTube Vanced?</h2>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Join millions of users who have enhanced their YouTube experience with these powerful features. 
                Download now and see the difference for yourself.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" data-testid="button-download-vanced">
                  <a href="/download">
                    <Download className="mr-2 h-5 w-5" />
                    Download YouTube Vanced
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg" data-testid="button-installation-guide">
                  <a href="/guides">
                    Installation Guide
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
