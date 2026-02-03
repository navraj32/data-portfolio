// src/components/Footer.tsx

import { Github, Linkedin, Twitter, Mail } from "lucide-react";
import { motion } from "framer-motion";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background">
      <div className="container mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Left side: text */}
        <p className="text-xs md:text-sm text-muted-foreground text-center md:text-left">
          © {year} Navraj Bhusal. Data Analyst Portfolio. Built with passion.
        </p>

        {/* Right side: social icons */}
        <div className="flex items-center gap-3">
          <SocialIcon href="https://github.com/navraj32" label="GitHub">
            <Github className="w-4 h-4" />
          </SocialIcon>

          <SocialIcon href="https://www.linkedin.com/in/navraj-bhusal-45517521b/" label="LinkedIn">
            <Linkedin className="w-4 h-4" />
          </SocialIcon>

          <SocialIcon href="https://x.com/van_r12" label="X (Twitter)">
            <Twitter className="w-4 h-4" />
          </SocialIcon>

          <SocialIcon
            href="mailto:navrazzbhusal540@gmail.com"
            label="Email"
            isEmail
          >
            <Mail className="w-4 h-4" />
          </SocialIcon>
        </div>
      </div>
    </footer>
  );
};

type SocialIconProps = {
  href: string;
  label: string;
  isEmail?: boolean;
  children: React.ReactNode;
};

const SocialIcon = ({ href, label, isEmail = false, children }: SocialIconProps) => {
  return (
    <motion.a
      href={href}
      aria-label={label}
      {...(!isEmail && { target: "_blank", rel: "noreferrer" })}

      // 🔥 Micro interaction animations
      whileHover={{ scale: 1.12, y: -2 }}
      whileTap={{ scale: 0.92 }}

      className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-muted hover:bg-primary/10 
      text-foreground hover:text-primary transition-colors shadow-sm"
    >
      {children}
    </motion.a>
  );
};

export default Footer;
