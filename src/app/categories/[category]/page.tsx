import { getPostsByCategory, getCategories } from '@/lib/posts';
import { PostCard } from '@/components/post-card';
import { notFound } from 'next/navigation';
import type { Metadata, ResolvingMetadata } from 'next';

type Props = {
  params: { category: string };
};

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const category = decodeURIComponent(params.category);
  const capitalizedCategory = category.charAt(0).toUpperCase() + category.slice(1);

  return {
    title: `${capitalizedCategory} | Tech News Four`,
    description: `Browse posts in the ${capitalizedCategory} category.`,
  };
}

export async function generateStaticParams() {
  const categories = getCategories();
  return categories.map((category) => ({
    category: category.toLowerCase(),
  }));
}

export default function CategoryPage({ params }: Props) {
  const category = decodeURIComponent(params.category);
  const posts = getPostsByCategory(category);
  const allCategories = getCategories().map(c => c.toLowerCase());

  if (!allCategories.includes(category)) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <h1 className="font-headline text-4xl font-bold capitalize">
        Category: {category}
      </h1>
      {posts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <p className="text-muted-foreground">No posts found in this category yet.</p>
      )}
    </div>
  );
}
