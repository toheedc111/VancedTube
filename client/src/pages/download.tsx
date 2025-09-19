import { Helmet } from "react-helmet-async";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import DownloadCard from "@/components/ui/download-card";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { trackEvent } from "@/lib/analytics";
import { Download, Shield, CheckCircle, AlertTriangle } from "lucide-react";

export default function DownloadPage() {
  const { data: downloads } = useQuery({
    queryKey: ["/api/downloads"],
  });

  const handleDownloadClick = (type: string, filename: string) => {
    trackEvent('download_click', 'download_page', `${type}_${filename}`);
  };

  const vancedDownloads = downloads?.filter(d => d.type === 'vanced') || [];
  const microgDownloads = downloads?.filter(d => d.type === 'microg') || [];
  const musicDownloads = downloads?.filter(d => d.type === 'music') || [];

  return (
    <>
      <Helmet>
        <title>Download YouTube Vanced APK - Latest Version 2025 | Free Download</title>
        <meta name="description" content="Download the latest YouTube Vanced APK files. Get ad-free YouTube with background play, sponsor block, and premium features. Safe and verified downloads." />
        <meta name="keywords" content="download youtube vanced, youtube vanced apk download, vanced download, microg download, youtube vanced latest version" />
        <link rel="canonical" href="https://vanced.me/download" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        
        {/* Download Hero */}
        <section className="py-20 bg-gradient-to-br from-background via-muted/20 to-accent/10">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-accent text-accent-foreground mb-6">
                <Shield className="w-4 h-4 mr-2 text-green-500" />
                Verified Safe Downloads
              </div>
              
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
                Download <span className="gradient-text">YouTube Vanced</span>
                <span className="block">Latest Version 2025</span>
              </h1>
              
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed max-w-2xl mx-auto">
                Get the most advanced YouTube enhancement app with ad-blocking, background play, 
                and premium features. All downloads are virus-scanned and verified safe.
              </p>

              <div className="grid grid-cols-3 gap-6 text-center max-w-md mx-auto">
                <div>
                  <div className="text-2xl font-bold text-primary">20.13.41</div>
                  <div className="text-sm text-muted-foreground">Latest Version</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary">100%</div>
                  <div className="text-sm text-muted-foreground">Safe & Clean</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary">50M+</div>
                  <div className="text-sm text-muted-foreground">Downloads</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Downloads */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              
              {/* YouTube Vanced */}
              <div className="mb-16">
                <h2 className="text-3xl font-bold mb-8 flex items-center">
                  <Download className="mr-3" />
                  YouTube Vanced APK
                </h2>
                
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {vancedDownloads.map((download) => (
                    <div key={download.id} className="bg-card border border-border rounded-xl p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-semibold mb-2">{download.name}</h3>
                          <p className="text-muted-foreground text-sm">{download.description}</p>
                        </div>
                        {download.featured && (
                          <div className="bg-primary/10 text-primary text-xs px-2 py-1 rounded">
                            Featured
                          </div>
                        )}
                      </div>
                      
                      <div className="space-y-2 mb-6 text-sm">
                        <div className="flex justify-between">
                          <span>Version:</span>
                          <span className="font-medium">{download.version}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Size:</span>
                          <span className="font-medium">{download.size}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Architecture:</span>
                          <span className="font-medium">{download.architecture}</span>
                        </div>
                      </div>
                      
                      <Button 
                        className="w-full" 
                        onClick={() => handleDownloadClick('vanced', download.name)}
                        data-testid={`button-download-${download.name.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        <Download className="mr-2 h-4 w-4" />
                        Download APK
                      </Button>
                    </div>
                  ))}
                </div>
              </div>

              {/* MicroG */}
              <div className="mb-16">
                <h2 className="text-3xl font-bold mb-8 flex items-center">
                  <Shield className="mr-3" />
                  MicroG APK (Required)
                </h2>
                
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {microgDownloads.map((download) => (
                    <div key={download.id} className="bg-card border border-border rounded-xl p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-semibold mb-2">{download.name}</h3>
                          <p className="text-muted-foreground text-sm">{download.description}</p>
                        </div>
                      </div>
                      
                      <div className="space-y-2 mb-6 text-sm">
                        <div className="flex justify-between">
                          <span>Version:</span>
                          <span className="font-medium">{download.version}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Size:</span>
                          <span className="font-medium">{download.size}</span>
                        </div>
                      </div>
                      
                      <Button 
                        variant="secondary" 
                        className="w-full" 
                        onClick={() => handleDownloadClick('microg', download.name)}
                        data-testid={`button-download-${download.name.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        <Download className="mr-2 h-4 w-4" />
                        Download MicroG
                      </Button>
                    </div>
                  ))}
                </div>
              </div>

              {/* YouTube Music Vanced */}
              {musicDownloads.length > 0 && (
                <div className="mb-16">
                  <h2 className="text-3xl font-bold mb-8 flex items-center">
                    <i className="fas fa-music mr-3"></i>
                    YouTube Music Vanced
                  </h2>
                  
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {musicDownloads.map((download) => (
                      <div key={download.id} className="bg-card border border-border rounded-xl p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-xl font-semibold mb-2">{download.name}</h3>
                            <p className="text-muted-foreground text-sm">{download.description}</p>
                          </div>
                        </div>
                        
                        <div className="space-y-2 mb-6 text-sm">
                          <div className="flex justify-between">
                            <span>Version:</span>
                            <span className="font-medium">{download.version}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Size:</span>
                            <span className="font-medium">{download.size}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Architecture:</span>
                            <span className="font-medium">{download.architecture}</span>
                          </div>
                        </div>
                        
                        <Button 
                          variant="outline" 
                          className="w-full" 
                          onClick={() => handleDownloadClick('music', download.name)}
                          data-testid={`button-download-${download.name.toLowerCase().replace(/\s+/g, '-')}`}
                        >
                          <Download className="mr-2 h-4 w-4" />
                          Download Music APK
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Installation Guide Preview */}
              <div className="bg-muted/30 rounded-xl p-8">
                <h3 className="text-2xl font-bold mb-6">Installation Instructions</h3>
                
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="font-semibold mb-4 flex items-center">
                      <CheckCircle className="w-5 h-5 mr-2 text-green-500" />
                      Before Installation
                    </h4>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li>• Enable "Unknown Sources" in Android settings</li>
                      <li>• Ensure you have at least 100MB free storage</li>
                      <li>• Download both YouTube Vanced and MicroG APKs</li>
                      <li>• Uninstall original YouTube app if needed</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-4 flex items-center">
                      <AlertTriangle className="w-5 h-5 mr-2 text-yellow-500" />
                      Installation Order
                    </h4>
                    <ol className="space-y-2 text-sm text-muted-foreground">
                      <li>1. Install MicroG APK first</li>
                      <li>2. Install YouTube Vanced APK</li>
                      <li>3. Open MicroG and sign in to Google</li>
                      <li>4. Open YouTube Vanced and enjoy!</li>
                    </ol>
                  </div>
                </div>
                
                <div className="mt-8 text-center">
                  <Button asChild size="lg" data-testid="button-view-detailed-guide">
                    <a href="/guides">
                      View Detailed Installation Guide
                      <i className="fas fa-arrow-right ml-2"></i>
                    </a>
                  </Button>
                </div>
              </div>

              {/* Safety Notice */}
              <div className="mt-16 p-6 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="w-6 h-6 text-yellow-600 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold mb-2">Safety & Legal Notice</h4>
                    <p className="text-sm text-muted-foreground">
                      YouTube Vanced is a modified app that may violate YouTube's Terms of Service. 
                      While generally safe when downloaded from trusted sources, use at your own risk. 
                      We are not affiliated with Google, YouTube, or any of their subsidiaries. 
                      All downloads are provided as-is without warranty.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}
