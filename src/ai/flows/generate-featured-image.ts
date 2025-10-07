'use server';

/**
 * @fileOverview This flow generates a featured image for a blog post using generative AI if one isn't provided.
 *
 * - generateFeaturedImage - A function that generates the featured image.
 * - GenerateFeaturedImageInput - The input type for the generateFeaturedImage function.
 * - GenerateFeaturedImageOutput - The return type for the generateFeaturedImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateFeaturedImageInputSchema = z.object({
  postContent: z.string().describe('The content of the blog post.'),
  postTitle: z.string().describe('The title of the blog post.'),
  existingImageUrl: z.string().optional().describe('URL of an existing image, if available.'),
});
export type GenerateFeaturedImageInput = z.infer<typeof GenerateFeaturedImageInputSchema>;

const GenerateFeaturedImageOutputSchema = z.object({
  imageUrl: z.string().describe('The URL of the generated featured image.'),
  shouldGenerateImage: z.boolean().describe('Whether the system should generate a featured image.'),
});
export type GenerateFeaturedImageOutput = z.infer<typeof GenerateFeaturedImageOutputSchema>;

export async function generateFeaturedImage(input: GenerateFeaturedImageInput): Promise<GenerateFeaturedImageOutput> {
  return generateFeaturedImageFlow(input);
}

const shouldGenerateImagePrompt = ai.definePrompt({
  name: 'shouldGenerateImagePrompt',
  input: {schema: GenerateFeaturedImageInputSchema},
  output: {schema: z.object({shouldGenerateImage: z.boolean().describe('Whether the system should generate an image.')})},
  prompt: `Given the blog post content, title, and existing image URL (if any), determine whether a featured image should be generated using generative AI.

Consider these factors:
- If an existing image URL is provided, you probably don't need to generate a new one, unless the article content is very different from the existing image.
- If the post is short and generic, a generated image might not add much value.
- If the post is very specific and detailed, a generated image could greatly enhance it.

Post Title: {{{postTitle}}}
Post Content: {{{postContent}}}
Existing Image URL: {{{existingImageUrl}}}

Output only a JSON object with a "shouldGenerateImage" boolean field. Set it to true if an image should be generated, and false otherwise.`,
});

const generateImagePrompt = ai.definePrompt({
  name: 'generateImagePrompt',
  input: {schema: GenerateFeaturedImageInputSchema},
  output: {schema: z.object({imageDescription: z.string().describe('A detailed description of the image to generate.')})},
  prompt: `Based on the content and title of the blog post, create a detailed description of an image that would be a relevant and visually appealing featured image.

Post Title: {{{postTitle}}}
Post Content: {{{postContent}}}

The description should be detailed enough to guide an AI image generation model. Include specific elements, colors, and artistic style.
Output only a JSON object with an "imageDescription" string field. For example: {\"imageDescription\": \"A majestic mountain range at sunset, with a winding road leading into the valley. Golden light illuminating the peaks. Photorealistic style.\"}`,
});

const generateFeaturedImageFlow = ai.defineFlow(
  {
    name: 'generateFeaturedImageFlow',
    inputSchema: GenerateFeaturedImageInputSchema,
    outputSchema: GenerateFeaturedImageOutputSchema,
  },
  async input => {
    if (input.existingImageUrl) {
      //If there is an existing image, check if the LLM thinks we should generate a new one
      const {output: shouldGenerateOutput} = await shouldGenerateImagePrompt(input);
      if (shouldGenerateOutput?.shouldGenerateImage === false) {
        return {
          imageUrl: input.existingImageUrl,
          shouldGenerateImage: false,
        };
      }
    }

    const {output: generateImageDescriptionOutput} = await generateImagePrompt(input);

    if (!generateImageDescriptionOutput?.imageDescription) {
      return {
        imageUrl: '',
        shouldGenerateImage: false,
      };
    }

    const {media} = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: generateImageDescriptionOutput.imageDescription,
    });

    return {
      imageUrl: media.url,
      shouldGenerateImage: true,
    };
  }
);
