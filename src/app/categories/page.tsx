import { getCategories } from "@/lib/posts";
import Link from 'next/link';
import { Card } from "@/components/ui/card";
import { ChevronRight } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Categories | Tech News Four',
  description: 'Browse all post categories on Tech News Four.',
};

export default function CategoriesPage() {
  const categories = getCategories();

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="font-headline text-4xl sm:text-5xl font-bold mb-8 text-center">
        Categories
      </h1>
      <div className="space-y-4">
        {categories.map((category) => (
          <Link href={`/categories/${category.toLowerCase()}`} key={category}>
            <Card className="p-4 hover:bg-secondary transition-colors flex justify-between items-center">
              <span className="text-lg font-medium capitalize">{category}</span>
              <ChevronRight className="h-5 w-5 text-muted-foreground" />
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
