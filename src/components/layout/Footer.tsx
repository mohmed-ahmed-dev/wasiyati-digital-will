import { Link } from "react-router-dom";
import { FaFacebookF, FaWhatsapp, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import myWillImg from '../../assets/my-will3.png';

const Footer = () => {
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


  const quickLinks = [
    { href: "/", label: "الرئيسية" },
    { href: "/guidance", label: "إرشادات ونصائح"},
    { href: "/about", label: "عن التطبيق" },
    { href: "/faq", label: "الأسئلة الشائعة" },
    { href: "/support", label: "الدعم والتواصل" },
  ];

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* معلومات التطبيق */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-24 h-24 rounded-xl flex items-center justify-center">
                 <img 
                src={myWillImg} 
                alt="وصيتي الرقمية" 
                className="w-full h-full object-cover"
              />
              </div>
              <div>
                <h3 className="text-lg font-bold text-foreground">وصيتي الرقمية</h3>
                <p className="text-sm text-muted-foreground">المنصة الرقمية للأثر</p>
              </div>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              منصة آمنة وموثوقة لإنشاء وحفظ الوصايا الرقمية، 
              تمكنك من توثيق أمانيك ورسائلك لأحبائك.
            </p>
          </div>

          {/* روابط سريعة */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-foreground">روابط سريعة</h4>
            <nav className="flex flex-col gap-2">
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* التواصل الاجتماعي */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-foreground">تابعنا</h4>
            <div className="flex gap-3 flex-wrap">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={social.className}
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
            <p className="text-muted-foreground text-sm">
              تواصل معنا عبر منصات التواصل الاجتماعي
            </p>
          </div>
        </div>

        {/* حقوق النشر */}
        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} وصيتي الرقمية. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
