import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground">Lead Plateau</h3>
            <p className="text-sm text-muted-foreground">
              Premium lead generation across all channels. Break through your growth plateau.
            </p>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Services</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Form Collection</li>
              <li>Inbound Calls</li>
              <li>Transfer Calls</li>
              <li>RTB Calls</li>
              <li>SMS Traffic</li>
              <li>Email Campaigns</li>
              <li>PPC Management</li>
              <li>Social Traffic</li>
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Company</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/opportunity" className="text-muted-foreground hover:text-foreground transition-colors">
                  Opportunities
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-foreground transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-muted-foreground hover:text-foreground transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-muted-foreground hover:text-foreground transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/unsubscribe" className="text-muted-foreground hover:text-foreground transition-colors">
                  Unsubscribe
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Contact</h4>
            <div className="text-sm text-muted-foreground space-y-2">
              <p>8 The Green Suite 4000</p>
              <p>Dover, DE 19901</p>
              <p>support@leadplateau.com</p>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <p className="text-sm text-muted-foreground">
              © 2025 Lead Plateau. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm text-muted-foreground">
              <span>✓ TCPA Compliant</span>
              <span>✓ Quality Guaranteed</span>
              <span>✓ 24/7 Support</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}