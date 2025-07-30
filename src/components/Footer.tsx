import { GraduationCap, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <GraduationCap className="h-8 w-8" />
              <div>
                <div className="font-bold text-lg">Faculty Research</div>
                <div className="text-sm opacity-80">Portfolio System</div>
              </div>
            </div>
            <p className="text-sm opacity-80 leading-relaxed">
              Streamlining academic research portfolio management for faculty members
              and research institutions worldwide.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#dashboard" className="opacity-80 hover:opacity-100 transition-opacity">Dashboard</a></li>
              <li><a href="#publications" className="opacity-80 hover:opacity-100 transition-opacity">Publications</a></li>
              <li><a href="#patents" className="opacity-80 hover:opacity-100 transition-opacity">Patents</a></li>
              <li><a href="#commercialization" className="opacity-80 hover:opacity-100 transition-opacity">Commercialization</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Resources</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="opacity-80 hover:opacity-100 transition-opacity">Documentation</a></li>
              <li><a href="#" className="opacity-80 hover:opacity-100 transition-opacity">Help Center</a></li>
              <li><a href="#" className="opacity-80 hover:opacity-100 transition-opacity">Best Practices</a></li>
              <li><a href="#" className="opacity-80 hover:opacity-100 transition-opacity">Export Guidelines</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span className="opacity-80">support@researchfolio.edu</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span className="opacity-80">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span className="opacity-80">University Campus, Tech City</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <p className="opacity-80">
              © 2024 Faculty Research Portfolio System. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="opacity-80 hover:opacity-100 transition-opacity">Privacy Policy</a>
              <a href="#" className="opacity-80 hover:opacity-100 transition-opacity">Terms of Service</a>
              <a href="#" className="opacity-80 hover:opacity-100 transition-opacity">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;