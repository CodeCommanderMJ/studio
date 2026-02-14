'use server';
/**
 * @fileOverview An AI Health Assistant chatbot that provides information on menstrual and reproductive health,
 * analyzes symptoms, and offers personalized advice and potential health risk alerts.
 *
 * - aiHealthAssistantChat - A function to interact with the AI health assistant.
 * - AIHealthAssistantChatInput - The input type for the aiHealthAssistantChat function.
 * - AIHealthAssistantChatOutput - The return type for the aiHealthAssistantChat function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input schema for the AI Health Assistant chat.
const AIHealthAssistantChatInputSchema = z
  .object({
    message: z.string().describe('The user\u0027s message or question to the AI health assistant.'),
  })
  .describe('Input for the AI Health Assistant chat.');
export type AIHealthAssistantChatInput = z.infer<typeof AIHealthAssistantChatInputSchema>;

// Output schema for the AI Health Assistant chat.
const AIHealthAssistantChatOutputSchema = z
  .object({
    response: z.string().describe('The AI health assistant\u0027s response.'),
    healthAlert: z
      .string()
      .optional()
      .describe('Optional: Any potential health risk alerts identified.'),
  })
  .describe('Output from the AI Health Assistant chat.');
export type AIHealthAssistantChatOutput = z.infer<typeof AIHealthAssistantChatOutputSchema>;

// Tool to analyze symptoms described by the user.
const analyzeSymptomsTool = ai.defineTool(
  {
    name: 'analyzeSymptoms',
    description: (
      'Analyzes a detailed description of symptoms provided by the user. ' +
      'It will provide potential insights, personalized advice, and identify ' +
      'any urgent health alerts related to menstrual and reproductive health. ' +
      'Use this tool when the user explicitly describes symptoms or asks for analysis of their symptoms.'
    ),
    inputSchema: z.object({
      symptoms: z
        .string()
        .describe('A detailed description of the symptoms the user is experiencing.'),
    }),
    outputSchema: z.object({
      analysis: z.string().describe('Detailed analysis of the symptoms.'),
      advice: z.string().describe('Personalized advice based on the symptoms.'),
      healthAlert: z
        .string()
        .describe('Any potential health risk alerts. If no urgent alert, state \"None\".'),
    }),
  },
  async ({symptoms}) => {
    // In a real application, this would interact with a specialized medical API
    // or a more complex symptom-checker logic. For this simulation, we'll use
    // another LLM call to process the symptoms and generate an analysis.
    const {output} = await ai.generate({
      model: 'googleai/gemini-2.5-flash',
      prompt: [
        {
          text: (
            'You are a helpful AI assistant specialized in analyzing menstrual and reproductive health symptoms. ' +
            'Based on the user\u0027s description of symptoms, provide a concise analysis, ' +
            'personalized advice, and identify any potential health risk alerts. ' +
            'If there are no urgent alerts, clearly state \"None\". ' +
            'Do NOT provide a diagnosis or medical treatment, only provide information, ' +
            'advice and identify potential risks that require professional medical attention. ' +
            'Format your response as a JSON object with \"analysis\", \"advice\", and \"healthAlert\" fields.'
          ),
        },
        {text: `Symptoms: ${symptoms}`},
      ],
      output: {schema: z.object({
        analysis: z.string(),
        advice: z.string(),
        healthAlert: z.string(),
      }),
    },
  });

    if (!output) {
      throw new Error('Failed to get symptom analysis from AI.');
    }
    return output;
  }
);

// Define the prompt for the AI Health Assistant.
const aiHealthAssistantChatPrompt = ai.definePrompt({
  name: 'aiHealthAssistantChatPrompt',
  input: {schema: AIHealthAssistantChatInputSchema},
  output: {schema: AIHealthAssistantChatOutputSchema},
  tools: [analyzeSymptomsTool],
  system: (
    'You are SHECare, an AI Health Assistant specializing in menstrual and reproductive health. ' +
    'Your goal is to provide accurate, empathetic, and personalized advice based on user queries and symptoms. ' +
    'You are NOT a medical professional and cannot provide diagnoses or prescribe treatments. ' +
    'Always advise users to consult with a healthcare professional for definitive diagnoses and treatment plans. ' +
    'When a user describes symptoms or asks for symptom analysis, use the `analyzeSymptoms` tool. ' +
    'For general questions about menstrual and reproductive health, provide informative answers. ' +
    'Structure your output as a JSON object with a \"response\" field and an optional \"healthAlert\" field if an alert is present.'
  ),
  prompt: '{{{message}}}',
});

// Define the Genkit flow for the AI Health Assistant chat.
const aiHealthAssistantChatFlow = ai.defineFlow(
  {
    name: 'aiHealthAssistantChatFlow',
    inputSchema: AIHealthAssistantChatInputSchema,
    outputSchema: AIHealthAssistantChatOutputSchema,
  },
  async input => {
    const {output} = await aiHealthAssistantChatPrompt(input);
    if (!output) {
      throw new Error('Failed to get a response from the AI health assistant.');
    }
    return output;
  }
);

/**
 * Interacts with the AI Health Assistant chatbot to ask questions, describe symptoms,
 * and receive personalized advice and potential health risk alerts.
 *
 * @param input The user's message or question.
 * @returns The AI health assistant's response, potentially with a health alert.
 */
export async function aiHealthAssistantChat(
  input: AIHealthAssistantChatInput
): Promise<AIHealthAssistantChatOutput> {
  return aiHealthAssistantChatFlow(input);
}
