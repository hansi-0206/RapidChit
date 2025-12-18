import React from 'react';
import { Github, Twitter, FileText } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 bg-card border-t border-border">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Description */}
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
              <div className="w-8 h-8 rounded-lg gradient-button flex items-center justify-center">
                <span className="text-sm font-bold text-primary-foreground">R</span>
              </div>
              <span className="font-display text-lg font-bold text-foreground">RapidChit</span>
            </div>
            <p className="text-sm text-muted-foreground max-w-xs">
              Decentralized ROSCA on Ethereum. Traditional savings, modern trust.
            </p>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-muted-foreground hover:text-foreground transition-colors"
              title="Documentation"
            >
              <FileText className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="text-muted-foreground hover:text-foreground transition-colors"
              title="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="text-muted-foreground hover:text-foreground transition-colors"
              title="Twitter"
            >
              <Twitter className="w-5 h-5" />
            </a>
          </div>

          {/* Copyright */}
          <div className="text-center md:text-right">
            <p className="text-sm text-muted-foreground">
              © 2024 RapidChit. Test Implementation.
            </p>
            <p className="text-xs text-muted-foreground/70 mt-1">
              Built for educational purposes
            </p>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 pt-6 border-t border-border/50">
          <p className="text-xs text-center text-muted-foreground/70">
            ⚠️ This is a test implementation. Deploying or interacting on mainnet incurs gas fees. 
            Always verify smart contracts before use.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
