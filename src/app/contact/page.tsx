import type { Metadata } from 'next';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Mail } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact Us | Tech News Four',
  description: 'Get in touch with the team at Tech News Four.',
};

export default function ContactPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="font-headline text-4xl sm:text-5xl font-bold mb-8 text-center">
        Contact Us
      </h1>
      <p className="text-lg text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
        Have a story tip, a question, or just want to say hello? We'd love to
        hear from you. The best way to reach us is by email.
      </p>

      <div className="flex justify-center">
        <div className="flex flex-col items-center text-center">
          <div className="p-4 bg-primary/20 rounded-full mb-4">
             <Mail className="h-8 w-8 text-primary" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Email Us</h3>
          <p className="text-muted-foreground">
            For general inquiries and feedback.
          </p>
          <Button asChild variant="link">
            <a href="mailto:technewsfour@gmail.com">technewsfour@gmail.com</a>
          </Button>
        </div>
      </div>
    </div>
  );
}
