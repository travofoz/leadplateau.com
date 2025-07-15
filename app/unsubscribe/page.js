import { Metadata } from 'next';
import UnsubscribeForm from '@/components/UnsubscribeForm';

export const metadata = {
  title: 'Unsubscribe - Lead Plateau',
  description: 'Unsubscribe from Lead Plateau marketing communications.',
};

export default function UnsubscribePage() {
  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="container mx-auto">
        <UnsubscribeForm />
        
        <div className="max-w-2xl mx-auto mt-8 p-6 bg-muted/50 rounded-lg">
          <p className="text-sm text-muted-foreground leading-relaxed">
            It may take up to 7 business days to remove you from our mailing list. If you continue to receive emails 
            after this time, please don&apos;t hesitate to contact us using the contact form on our website.
          </p>
        </div>
      </div>
    </div>
  );
}