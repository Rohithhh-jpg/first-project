'use server';
/**
 * @fileOverview An AI deal advisor that analyzes historical price trends to recommend the best time to purchase a product.
 *
 * - aiDealAdvisorRecommendation - A function that provides recommendations on whether to buy a product now or wait.
 * - AIDealAdvisorRecommendationInput - The input type for the aiDealAdvisorRecommendation function.
 * - AIDealAdvisorRecommendationOutput - The return type for the aiDealAdvisorRecommendation function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AIDealAdvisorRecommendationInputSchema = z.object({
  productName: z.string().describe('The name of the product being analyzed.'),
  currentPrices: z.array(
    z.object({
      platformName: z.string().describe('The name of the platform (e.g., Amazon, Flipkart).'),
      price: z.number().describe('The current price of the product on this platform.'),
    })
  ).describe('A list of current prices for the product across various platforms.'),
  historicalPriceTrends: z.array(
    z.object({
      platformName: z.string().describe('The name of the platform.'),
      dataPoints: z.array(
        z.object({
          date: z.string().describe('The date of the historical price data point (e.g., "2023-10-26").'),
          price: z.number().describe('The price of the product on this date.'),
        })
      ).describe('An ordered list of historical price data points for this platform.'),
    })
  ).describe('Historical price trend data for the product across various platforms.'),
});
export type AIDealAdvisorRecommendationInput = z.infer<typeof AIDealAdvisorRecommendationInputSchema>;

const AIDealAdvisorRecommendationOutputSchema = z.object({
  recommendation: z.union([z.literal('buyNow'), z.literal('wait')])
    .describe('The recommendation to either "buyNow" or "wait" for a better deal.'),
  reason: z.string().describe('A detailed explanation for the given recommendation.'),
  optimalPriceEstimate: z.number().optional()
    .describe('An estimated optimal price to target if recommending to wait.'),
  optimalTimeEstimate: z.string().optional()
    .describe('An estimated time frame or event when a better deal might be available (e.g., "next month", "Black Friday").'),
});
export type AIDealAdvisorRecommendationOutput = z.infer<typeof AIDealAdvisorRecommendationOutputSchema>;

export async function aiDealAdvisorRecommendation(
  input: AIDealAdvisorRecommendationInput
): Promise<AIDealAdvisorRecommendationOutput> {
  return aiDealAdvisorRecommendationFlow(input);
}

const aiDealAdvisorRecommendationPrompt = ai.definePrompt({
  name: 'aiDealAdvisorRecommendationPrompt',
  input: { schema: AIDealAdvisorRecommendationInputSchema },
  output: { schema: AIDealAdvisorRecommendationOutputSchema },
  prompt: `You are an expert AI Deal Advisor. Your primary goal is to analyze the provided current prices and historical price trends for a specific product across multiple platforms. Based on this analysis, you must recommend whether the user should 'buy now' or 'wait' for a better deal.

Provide a clear and concise reason for your recommendation. If you recommend 'wait', also include an estimated optimal price target and a potential time frame or event for a better deal, if historical data suggests such patterns.

Here is the product information:

Product Name: {{{productName}}}

Current Prices:
{{#each currentPrices}}
- Platform: {{{platformName}}}, Price: ₹{{{price}}}
{{/each}}

Historical Price Trends:
{{#each historicalPriceTrends}}
  Platform: {{{platformName}}}
  {{#each dataPoints}}
    - Date: {{{date}}}, Price: ₹{{{price}}}
  {{/each}}
{{/each}}

Based on this data, provide your recommendation in the specified JSON format, ensuring all fields are populated as appropriate. Focus on identifying patterns like dips, seasonal sales, and average price ranges.`,
});

const aiDealAdvisorRecommendationFlow = ai.defineFlow(
  {
    name: 'aiDealAdvisorRecommendationFlow',
    inputSchema: AIDealAdvisorRecommendationInputSchema,
    outputSchema: AIDealAdvisorRecommendationOutputSchema,
  },
  async (input) => {
    const { output } = await aiDealAdvisorRecommendationPrompt(input);
    return output!;
  }
);
