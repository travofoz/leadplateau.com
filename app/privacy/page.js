import Link from 'next/link';

export const metadata = {
  title: "Privacy Policy - Lead Plateau",
  description: "Privacy Policy for Lead Plateau lead generation services",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="mb-8">
          <Link 
            href="/" 
            className="inline-flex items-center text-primary hover:text-primary/80 transition-colors mb-4"
          >
            ← Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-foreground mb-2">Privacy Policy</h1>
          <p className="text-muted-foreground">Last updated: January 23, 2025</p>
        </div>

        {/* Content */}
        <div className="prose prose-stone dark:prose-invert max-w-none">
          <div className="space-y-8">
            
            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">1. Introduction</h2>
              <p className="text-muted-foreground leading-relaxed">
                This Privacy Policy explains how Lead Plateau (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) collects, uses, discloses, and safeguards your information when you visit our website at leadplateau.com. We are committed to protecting your privacy and ensuring the security of your personal information.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">2. Information Collection and Use of Cookies</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We may collect detailed personal information from you for the purpose of connecting you with businesses and service providers. This information may include, but is not limited to:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>Your name</li>
                <li>Email address</li>
                <li>Phone number</li>
                <li>Business information</li>
                <li>Project details and preferences</li>
                <li>IP address</li>
                <li>Device information</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-4">
                We also use cookies to enhance your experience, gather general visitor information, and track visits to our website. By using our website, you consent to our use of cookies and the collection and use of your personal information.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">3. Use of Your Information</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We may use your information for various purposes, including:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>Providing lead generation services</li>
                <li>Connecting you with qualified businesses and service providers</li>
                <li>Processing and fulfilling your service requests</li>
                <li>Sending you updates and communications</li>
                <li>Providing customer support</li>
                <li>Improving our services and website functionality</li>
                <li>Complying with legal obligations</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">4. Sharing with Third Parties</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We may share your information with:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>Businesses and service providers who can fulfill your project needs</li>
                <li>Our business partners and affiliates</li>
                <li>Service providers who assist us in operating our website and conducting our business</li>
                <li>Law enforcement or regulatory agencies when required by law</li>
                <li>Other parties with your consent</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-4">
                When you submit a service request, you understand that businesses may contact you directly regarding your needs.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">5. Your Rights</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                You have the right to:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>Request information about the personal data we hold on you</li>
                <li>Request correction of incorrect, incomplete or irrelevant data</li>
                <li>Request deletion of your personal data</li>
                <li>Opt-out of marketing communications</li>
                <li>Request a copy of your data in a portable format</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-4">
                To exercise these rights, please contact us at privacy@leadplateau.com.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">6. Data Security</h2>
              <p className="text-muted-foreground leading-relaxed">
                We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet or electronic storage is 100% secure, and we cannot guarantee absolute security.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">7. Children&apos;s Privacy</h2>
              <p className="text-muted-foreground leading-relaxed">
                Our services are not directed to individuals under 18 years of age. We do not knowingly collect personal information from children under 18. If we become aware that we have collected personal information from a child under 18, we will take steps to delete such information.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">8. Contact Us</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                If you have any questions about this Privacy Policy, or if you would like to request your data or delete your data, please contact us at:
              </p>
              <div className="bg-muted/50 p-4 rounded-lg text-muted-foreground">
                <p className="font-semibold text-foreground">Lead Plateau</p>
                <p>8 The Green Suite 4000</p>
                <p>Dover, DE 19901</p>
                <p>Email: privacy@leadplateau.com</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">9. Consent</h2>
              <p className="text-muted-foreground leading-relaxed">
                By using our website, you consent to our Privacy Policy and agree to its terms.
              </p>
            </section>

          </div>
        </div>
      </div>
    </div>
  );
}