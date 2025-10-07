'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import React, { useRef } from 'react';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { getCategories } from '@/lib/posts';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';
import { createPost } from './actions';
import { Loader2, Upload } from 'lucide-react';

const formSchema = z.object({
  title: z.string().min(2, {
    message: 'Title must be at least 2 characters.',
  }),
  author: z.string().min(2, {
    message: 'Author must be at least 2 characters.',
  }),
  category: z.string({
    required_error: 'Please select a category.',
  }),
  content: z.string().min(10, {
    message: 'Content must be at least 10 characters.',
  }),
  featuredImage: z.any().optional(),
});

export default function NewPostPage() {
    const { toast } = useToast();
    const router = useRouter();
    const categories = getCategories().filter(c => c !== 'all');
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [isPending, startTransition] = useTransition();
    const fileInputRef = useRef<HTMLInputElement>(null);

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            title: '',
            author: '',
            content: '',
        },
    });

    async function onSubmit(values: z.infer<typeof formSchema>) {
        const formData = new FormData();
        Object.entries(values).forEach(([key, value]) => {
            if (value) {
                formData.append(key, value);
            }
        });
        
        startTransition(async () => {
            const result = await createPost(formData);

            if (result.success) {
                toast({
                    title: "Post Created",
                    description: "Your new blog post has been successfully created.",
                });
                router.push(`/posts/${result.slug}`);
            } else {
                 toast({
                    title: "Error",
                    description: result.error,
                    variant: "destructive"
                });
            }
        });
    }

    const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
            form.setValue('featuredImage', file);
        } else {
            setImagePreview(null);
            form.setValue('featuredImage', undefined);
        }
    };

    return (
        <div className="max-w-2xl mx-auto">
            <h1 className="font-headline text-4xl font-bold mb-8">Create New Post</h1>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    <FormField
                        control={form.control}
                        name="title"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Title</FormLabel>
                                <FormControl>
                                    <Input placeholder="Your amazing post title" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <FormField
                            control={form.control}
                            name="author"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Author</FormLabel>
                                    <FormControl>
                                        <Input placeholder="John Doe" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="category"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Category</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a category" />
                                    </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                    {categories.map(category => (
                                        <SelectItem key={category} value={category} className="capitalize">{category}</SelectItem>
                                    ))}
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                     <FormField
                        control={form.control}
                        name="featuredImage"
                        render={() => (
                            <FormItem>
                                <FormLabel>Featured Image</FormLabel>
                                <FormControl>
                                    <>
                                        <Input
                                            type="file"
                                            accept="image/*"
                                            onChange={handleImageChange}
                                            ref={fileInputRef}
                                            className="sr-only"
                                        />
                                        <Button 
                                            type="button" 
                                            variant="outline"
                                            onClick={() => fileInputRef.current?.click()}
                                        >
                                            <Upload className="mr-2" />
                                            Upload Image
                                        </Button>
                                    </>
                                </FormControl>
                                <FormDescription>
                                    Optional: Upload a featured image for your post.
                                </FormDescription>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    {imagePreview && (
                        <div className="mt-4">
                            <FormLabel>Image Preview</FormLabel>
                            <div className="mt-2 relative aspect-video rounded-md overflow-hidden border">
                                <img src={imagePreview} alt="Preview" className="object-cover w-full h-full" />
                            </div>
                        </div>
                    )}
                     <FormField
                        control={form.control}
                        name="content"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Content</FormLabel>
                                <FormControl>
                                    <Textarea
                                    placeholder="Tell your story..."
                                    className="resize-y min-h-[200px]"
                                    {...field}
                                    />
                                </FormControl>
                                <FormDescription>
                                    The main content of your blog post.
                                </FormDescription>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <Button type="submit" disabled={isPending}>
                        {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        {isPending ? 'Creating...' : 'Create Post'}
                    </Button>
                </form>
            </Form>
        </div>
    );
}
