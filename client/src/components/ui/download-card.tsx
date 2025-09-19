import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, AlertTriangle } from "lucide-react";

interface DownloadCardProps {
  title: string;
  description: string;
  version: string;
  features: string[];
  primaryButton: {
    text: string;
    onClick: () => void;
  };
  secondaryButton?: {
    text: string;
    onClick: () => void;
  };
  warning?: string;
  className?: string;
}

export default function DownloadCard({
  title,
  description,
  version,
  features,
  primaryButton,
  secondaryButton,
  warning,
  className = ""
}: DownloadCardProps) {
  return (
    <div className={`bg-card border border-border rounded-xl p-8 ${className}`}>
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="text-2xl font-bold mb-2">{title}</h3>
          <p className="text-muted-foreground">{description}</p>
        </div>
        <div className="text-right">
          <div className="text-sm text-muted-foreground">Version</div>
          <div className="text-lg font-bold text-primary">{version}</div>
        </div>
      </div>
      
      <div className="grid sm:grid-cols-2 gap-4 mb-6">
        {features.map((feature, index) => (
          <div key={index} className="flex items-center space-x-3">
            <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
            <span className="text-sm">{feature}</span>
          </div>
        ))}
      </div>
      
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <Button 
          className="flex-1" 
          onClick={primaryButton.onClick}
          data-testid="button-primary-download"
        >
          {primaryButton.text}
        </Button>
        {secondaryButton && (
          <Button 
            variant="outline" 
            className="flex-1" 
            onClick={secondaryButton.onClick}
            data-testid="button-secondary-download"
          >
            {secondaryButton.text}
          </Button>
        )}
      </div>
      
      {warning && (
        <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
            <div className="text-sm">
              <strong>Important:</strong> {warning}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
