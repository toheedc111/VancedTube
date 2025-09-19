import { Link } from "wouter";
import { Youtube, Github, Twitter, MessageCircle } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: "Downloads",
      links: [
        { name: "YouTube Vanced APK", href: "/download" },
        { name: "YouTube Music Vanced", href: "/download#music" },
        { name: "MicroG APK", href: "/download#microg" },
        { name: "Vanced Manager", href: "/download#manager" },
      ],
    },
    {
      title: "Support",
      links: [
        { name: "Installation Guide", href: "/guides" },
        { name: "Troubleshooting", href: "/guides?category=troubleshooting" },
        { name: "FAQ", href: "/#faq" },
        { name: "Contact Us", href: "/contact" },
      ],
    },
    {
      title: "Resources",
      links: [
        { name: "Blog", href: "/blog" },
        { name: "Comparison", href: "/comparison" },
        { name: "Features", href: "/features" },
        { name: "Android Guides", href: "/guides" },
      ],
    },
    {
      title: "Legal",
      links: [
        { name: "Privacy Policy", href: "/privacy" },
        { name: "Terms of Service", href: "/terms" },
        { name: "Disclaimer", href: "/disclaimer" },
        { name: "DMCA", href: "/dmca" },
      ],
    },
  ];

  const socialLinks = [
    { name: "Twitter", href: "https://twitter.com/vancedapp", icon: Twitter },
    { name: "GitHub", href: "https://github.com/vancedapp", icon: Github },
    { name: "Discord", href: "https://discord.gg/vanced", icon: MessageCircle },
  ];

  return (
    <footer className="bg-muted py-16 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <Link href="/">
              <a className="flex items-center space-x-2 mb-4" data-testid="footer-logo">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Youtube className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg font-bold">YouTube Vanced</span>
              </a>
            </Link>
            <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
              The ultimate YouTube experience with ad-blocking, background play, and premium features for free.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  data-testid={`social-link-${social.name.toLowerCase()}`}
                >
                  <social.icon className="w-5 h-5" />
                  <span className="sr-only">{social.name}</span>
                </a>
              ))}
            </div>
          </div>
          
          {/* Footer Links */}
          {footerSections.map((section, index) => (
            <div key={index}>
              <h4 className="font-semibold mb-4">{section.title}</h4>
              <ul className="space-y-2 text-muted-foreground text-sm">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link href={link.href}>
                      <a 
                        className="hover:text-primary transition-colors"
                        data-testid={`footer-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        {link.name}
                      </a>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        {/* Footer Bottom */}
        <div className="border-t border-border pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-muted-foreground text-sm text-center md:text-left">
              © {currentYear} YouTube Vanced. Not affiliated with Google or YouTube.
            </div>
            <div className="text-muted-foreground text-sm text-center md:text-right">
              Last updated: January 22, 2025
            </div>
          </div>
          
          {/* Disclaimer */}
          <div className="mt-6 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
            <p className="text-sm text-muted-foreground text-center">
              <strong>Disclaimer:</strong> YouTube Vanced is a modified app that may violate YouTube's Terms of Service. 
              Use at your own risk. We are not affiliated with Google, YouTube, or any of their subsidiaries.
              All downloads are provided as-is without warranty.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
