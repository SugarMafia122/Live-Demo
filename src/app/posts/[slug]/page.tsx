import { getPostBySlug, getPosts } from '@/lib/posts';
import { notFound } from 'next/navigation';
import { format } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { FeaturedImage } from '@/components/featured-image';
import type { Metadata, ResolvingMetadata } from 'next';

type Props = {
  params: { slug: string };
};

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const post = getPostBySlug(params.slug);

  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  return {
    title: `${post.title} | Tech News Four`,
    description: post.excerpt,
  };
}


export async function generateStaticParams() {
  const posts = getPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default function PostPage({ params }: Props) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const postContent = post.content.split('\n\n').map((paragraph, index) => (
    <p key={index} className="mb-6 leading-relaxed text-lg">
      {paragraph}
    </p>
  ));

  return (
    <article className="max-w-3xl mx-auto">
      <header className="mb-8">
        <Link href={`/categories/${post.category.toLowerCase()}`} className="text-accent font-semibold text-sm uppercase tracking-wider">
          <Badge variant="outline">{post.category}</Badge>
        </Link>
        <h1 className="font-headline mt-4 text-4xl md:text-5xl font-bold leading-tight">
          {post.title}
        </h1>
        <div className="mt-4 text-sm text-muted-foreground flex items-center gap-4">
          <span>By {post.author}</span>
          <span className="h-1 w-1 bg-muted-foreground rounded-full"></span>
          <time dateTime={post.date}>{format(new Date(post.date), 'MMMM d, yyyy')}</time>
        </div>
      </header>
      
      <FeaturedImage
        postTitle={post.title}
        postContent={post.content}
        existingImageUrl={post.imageUrl}
        imageHint={post.imageHint}
        altText={post.title}
      />

      <div className="prose prose-lg dark:prose-invert max-w-none mt-12 text-foreground/90">
        {postContent}
      </div>
    </article>
  );
}
