'use server';

import { addPost } from '@/lib/posts';
import { revalidatePath } from 'next/cache';
import * as z from 'zod';

const formSchema = z.object({
  title: z.string().min(2),
  author: z.string().min(2),
  category: z.string(),
  content: z.string().min(10),
  featuredImage: z.any().optional(),
});

async function fileToDataUrl(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  const base64 = buffer.toString('base64');
  return `data:${file.type};base64,${base64}`;
}


export async function createPost(formData: FormData) {
    const values = Object.fromEntries(formData.entries());
    const validatedFields = formSchema.safeParse(values);

    if (!validatedFields.success) {
        return {
            success: false,
            error: "Invalid fields."
        }
    }

    const { title, author, category, content, featuredImage } = validatedFields.data;

    let imageUrl: string | undefined = undefined;
    if (featuredImage && featuredImage.size > 0) {
        try {
            imageUrl = await fileToDataUrl(featuredImage);
        } catch(e) {
            console.error(e);
            return {
                success: false,
                error: "Could not process image."
            }
        }
    }

    const newPost = addPost({ title, author, category, content }, imageUrl);

    revalidatePath('/');
    revalidatePath('/posts');
    revalidatePath(`/posts/${newPost.slug}`);
    revalidatePath(`/categories/${category.toLowerCase()}`);

    return {
        success: true,
        slug: newPost.slug
    };
}
