import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { trackEvent } from "@/lib/analytics";
import { 
  Download, 
  Info, 
  Star,
  Shield,
  Smartphone,
  Signal,
  Wifi,
  Battery,
  Play,
  Volume2,
  ExternalLink,
  FastForward
} from "lucide-react";

export default function HeroSection() {
  const handleDownloadClick = () => {
    trackEvent('download_click', 'hero', 'primary_cta');
  };

  const handleLearnMoreClick = () => {
    trackEvent('learn_more_click', 'hero', 'secondary_cta');
  };

  return (
    <section className="py-20 lg:py-32 bg-gradient-to-br from-background via-muted/20 to-accent/10">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="animate-fade-in">
            <Badge className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-accent text-accent-foreground mb-6">
              <Star className="w-4 h-4 mr-2 text-yellow-500" />
              Latest Version 20.13.41 Available
            </Badge>
            
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
              Download <span className="gradient-text">YouTube Vanced APK</span> 
              <span className="block">Ad-Free Experience</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Experience YouTube without ads, with background playback, sponsor blocking, and premium features. 
              The ultimate YouTube enhancement for Android devices in 2025.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button 
                size="lg" 
                className="text-lg px-8 py-4"
                onClick={handleDownloadClick}
                data-testid="button-hero-download"
              >
                <Download className="mr-2 h-5 w-5" />
                Download APK
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="text-lg px-8 py-4"
                asChild
                onClick={handleLearnMoreClick}
              >
                <a href="#features" data-testid="button-hero-learn-more">
                  <Info className="mr-2 h-5 w-5" />
                  Learn More
                </a>
              </Button>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-2xl font-bold text-primary">50M+</div>
                <div className="text-sm text-muted-foreground">Downloads</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary">4.8★</div>
                <div className="text-sm text-muted-foreground">User Rating</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary">100%</div>
                <div className="text-sm text-muted-foreground">Ad-Free</div>
              </div>
            </div>
          </div>
          
          {/* Right Column - Phone Mockup */}
          <div className="animate-fade-in">
            <div className="relative mx-auto max-w-sm">
              {/* Main Phone Frame */}
              <div className="bg-card border border-border rounded-3xl p-6 shadow-2xl">
                <div className="bg-gray-900 rounded-2xl p-1">
                  <div className="bg-black rounded-xl overflow-hidden aspect-[9/16] relative">
                    {/* Status Bar */}
                    <div className="bg-black text-white text-xs px-4 py-2 flex justify-between items-center">
                      <span>9:41</span>
                      <div className="flex space-x-1 items-center">
                        <Signal className="w-3 h-3" />
                        <Wifi className="w-3 h-3" />
                        <Battery className="w-4 h-3" />
                      </div>
                    </div>
                    
                    {/* YouTube Vanced Interface */}
                    <div className="bg-gray-900 h-full text-white relative">
                      {/* Top Navigation Bar */}
                      <div className="flex items-center justify-between p-3 border-b border-gray-700">
                        <div className="flex items-center space-x-2">
                          <div className="w-6 h-6 bg-red-500 rounded flex items-center justify-center">
                            <Play className="w-3 h-3 text-white fill-current" />
                          </div>
                          <span className="font-bold text-sm">Vanced</span>
                        </div>
                        <div className="flex space-x-3">
                          <div className="w-4 h-4 bg-gray-600 rounded"></div>
                          <div className="w-4 h-4 bg-gray-600 rounded"></div>
                          <div className="w-4 h-4 bg-gray-600 rounded"></div>
                        </div>
                      </div>
                      
                      {/* Video Thumbnail Area */}
                      <div className="p-3">
                        <div className="bg-gray-700 aspect-video rounded-lg flex items-center justify-center relative overflow-hidden">
                          <Play className="w-12 h-12 text-white/70" />
                          
                          {/* Ad-Free Indicator */}
                          <div className="absolute top-2 left-2 bg-green-600 px-2 py-1 rounded text-xs font-medium flex items-center">
                            <Shield className="w-3 h-3 mr-1" />
                            No Ads
                          </div>
                          
                          {/* Playback Controls Overlay */}
                          <div className="absolute bottom-2 right-2 flex space-x-1">
                            <div className="bg-black/80 p-1 rounded">
                              <Volume2 className="w-3 h-3" />
                            </div>
                            <div className="bg-black/80 p-1 rounded">
                              <ExternalLink className="w-3 h-3" />
                            </div>
                          </div>
                        </div>
                        
                        {/* Video Info */}
                        <div className="mt-3 space-y-2">
                          <div className="bg-gray-700 h-3 rounded w-full"></div>
                          <div className="bg-gray-700 h-3 rounded w-3/4"></div>
                          <div className="flex items-center space-x-2 mt-2">
                            <div className="w-8 h-8 bg-gray-600 rounded-full"></div>
                            <div className="flex-1">
                              <div className="bg-gray-700 h-2 rounded w-1/2"></div>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Feature Indicators at Bottom */}
                      <div className="absolute bottom-4 left-4 right-4 flex justify-between text-xs">
                        <div className="bg-green-600 px-2 py-1 rounded flex items-center">
                          <Volume2 className="w-3 h-3 mr-1" />
                          Background
                        </div>
                        <div className="bg-blue-600 px-2 py-1 rounded flex items-center">
                          <ExternalLink className="w-3 h-3 mr-1" />
                          PiP Mode
                        </div>
                        <div className="bg-purple-600 px-2 py-1 rounded flex items-center">
                          <FastForward className="w-3 h-3 mr-1" />
                          Skip Ads
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating Feature Badges */}
              <div className="absolute -right-4 top-20 bg-card border border-border rounded-lg px-3 py-2 shadow-lg">
                <div className="flex items-center text-sm font-medium">
                  <Shield className="w-4 h-4 text-green-500 mr-2" />
                  100% Safe
                </div>
              </div>
              
              <div className="absolute -left-4 bottom-20 bg-card border border-border rounded-lg px-3 py-2 shadow-lg">
                <div className="flex items-center text-sm font-medium">
                  <Download className="w-4 h-4 text-primary mr-2" />
                  Free Download
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
