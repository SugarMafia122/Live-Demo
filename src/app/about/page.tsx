import Image from 'next/image';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About | Tech News Four',
  description: 'Learn more about Tech News Four.',
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="font-headline text-4xl sm:text-5xl font-bold mb-8 text-center">
        About Tech News Four
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        <div className="md:col-span-1">
          <div className="relative aspect-square rounded-lg overflow-hidden shadow-lg">
            <Image
              src="https://picsum.photos/seed/author-portrait/600/600"
              alt="Portrait of the author"
              fill
              className="object-cover"
              data-ai-hint="author portrait"
            />
          </div>
        </div>
        <div className="md:col-span-2 space-y-4 text-lg text-foreground/80 leading-relaxed">
            <p>
                Welcome to Tech News Four. This little corner of the internet is our digital newsroom—a place where we share the latest in technology.
            </p>
            <p>
                We are a team of software developers and tech enthusiasts with a passion for clean code and elegant solutions. We are avid readers, and perpetual students of technology. We believe in the power of information and the importance of staying current.
            </p>
            <p>
                This blog is a reflection of our diverse interests, from the intricacies of software development to the latest hardware innovations. Our hope is that through these posts, we can connect, learn, and find a little bit of inspiration together.
            </p>
            <p>
                Thank you for stopping by. We're glad you're here.
            </p>
        </div>
      </div>
    </div>
  );
}
