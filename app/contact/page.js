import ContactForm from '@/components/ContactForm';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export const metadata = {
  title: 'Contact Us - Lead Plateau',
  description: 'Get in touch with Lead Plateau to discuss your lead generation needs and start scaling your business today.',
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-accent/30 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Back to Home */}
          <div className="mb-8">
            <Link href="/">
              <Button variant="outline" className="gap-2">
                ← Back to Home
              </Button>
            </Link>
          </div>
          
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Let&apos;s Scale Your Business
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Ready to break through your growth plateau? Get in touch and let&apos;s discuss 
              how our premium lead generation services can help you reach new heights.
            </p>
          </div>

          {/* Contact Form */}
          <ContactForm className="mb-12" />

          {/* Contact Information */}
          <Card className="text-center mb-6">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-4">Contact Information</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div>
                  <strong>Phone:</strong> 302-274-0350
                </div>
                <div>
                  <strong>Email:</strong> support@leadplateau.com
                </div>
                <div>
                  <strong>Address:</strong> 8 The Green, Suite 4000, Dover, DE 19901
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Additional Information */}
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="text-3xl mb-4">🚀</div>
                <h3 className="font-semibold mb-2">Quick Response</h3>
                <p className="text-sm text-muted-foreground">
                  We&apos;ll get back to you within 24 hours to discuss your needs
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <div className="text-3xl mb-4">🎯</div>
                <h3 className="font-semibold mb-2">Custom Solutions</h3>
                <p className="text-sm text-muted-foreground">
                  Tailored lead generation strategies for your specific industry
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <div className="text-3xl mb-4">📈</div>
                <h3 className="font-semibold mb-2">Proven Results</h3>
                <p className="text-sm text-muted-foreground">
                  Track record of helping businesses scale beyond their limits
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}