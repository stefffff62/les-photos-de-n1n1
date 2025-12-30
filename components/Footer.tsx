import React from 'react';
import { Camera, Instagram, Mail, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: 'Navigation',
      links: [
        { label: 'Accueil', href: '#hero' },
        { label: 'Galerie', href: '#gallery' },
        { label: 'À propos', href: '#about' },
        { label: 'Contact', href: '#contact' }
      ]
    },
    {
      title: 'Services',
      links: [
        { label: 'Portrait', href: '#gallery' },
        { label: 'Mariage', href: '#gallery' },
        { label: 'Événementiel', href: '#gallery' },
        { label: 'Commercial', href: '#gallery' }
      ]
    },
    {
      title: 'Légal',
      links: [
        { label: 'Mentions légales', href: '#' },
        { label: 'Politique de confidentialité', href: '#' },
        { label: 'Conditions générales', href: '#' }
      ]
    }
  ];

  return (
    <footer className="bg-surface border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <Camera className="w-8 h-8 text-primary" />
              <span className="text-xl font-serif font-bold text-primary">
                LesPhotosDeN1N1
              </span>
            </div>
            <p className="text-gray-400 mb-6 max-w-sm">
              Photographe professionnel passionné, capturant vos moments les plus précieux 
              avec créativité et authenticité.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-dark rounded-lg flex items-center justify-center hover:bg-primary hover:text-dark transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="mailto:contact@lesphotosden1n1.fr"
                className="w-10 h-10 bg-dark rounded-lg flex items-center justify-center hover:bg-primary hover:text-dark transition-colors"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links Sections */}
          {footerLinks.map((section, index) => (
            <div key={index}>
              <h3 className="text-white font-semibold mb-4">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-primary transition-colors text-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-500 text-sm text-center md:text-left">
              © {currentYear} LesPhotosDeN1N1. Tous droits réservés.
            </p>
            <p className="text-gray-500 text-sm flex items-center">
              Fait avec <Heart className="w-4 h-4 mx-1 text-primary" /> à Paris
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};