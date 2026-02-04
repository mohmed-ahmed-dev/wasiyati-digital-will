import { FaFacebookF, FaWhatsapp, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

interface SocialLinksProps {
  size?: "sm" | "md" | "lg";
  showLabels?: boolean;
}

const SocialLinks = ({ size = "md", showLabels = false }: SocialLinksProps) => {
 const socialLinks = [
  { 
    icon: FaFacebookF, 
    href: "https://www.facebook.com/mhmdahmd.bdraldyn.2025", 
    label: "فيسبوك", 
    className: "social-icon social-facebook" 
  },
  { 
    icon: FaWhatsapp, 
    href: "https://wa.me/249915854612", 
    label: "واتساب", 
    className: "social-icon social-whatsapp" 
  },
  { 
    icon: FaTwitter, 
    href: "https://x.com/M5ham3d_ahmed", 
    label: "تويتر", 
    className: "social-icon social-twitter" 
  },
  { 
    icon: FaInstagram, 
    href: "https://www.instagram.com/mo_ahmed_bdraldeen/", 
    label: "إنستجرام", 
    className: "social-icon social-instagram" 
  },
  { 
    icon: FaLinkedinIn, 
    href: "https://www.linkedin.com/in/mohamed-ahmed-09422121a/", 
    label: "لينكد إن", 
    className: "social-icon social-linkedin" 
  },
];


  const sizeClasses = {
    sm: "w-10 h-10",
    md: "w-12 h-12",
    lg: "w-14 h-14",
  };

  const iconSizes = {
    sm: 16,
    md: 20,
    lg: 24,
  };

  return (
    <div className="flex flex-wrap gap-3">
      {socialLinks.map((social) => (
        <a
          key={social.label}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`${social.className} ${sizeClasses[size]}`}
          aria-label={social.label}
        >
          <social.icon size={iconSizes[size]} />
        </a>
      ))}
      {showLabels && (
        <div className="w-full mt-2 flex flex-wrap gap-4 text-sm text-muted-foreground">
          {socialLinks.map((social) => (
            <span key={social.label}>{social.label}</span>
          ))}
        </div>
      )}
    </div>
  );
};

export default SocialLinks;
