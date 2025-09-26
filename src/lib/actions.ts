'use server';
import { generatePreliminaryReport, type GeneratePreliminaryReportOutput } from '@/ai/flows/generate-preliminary-report';
import { providePersonalizedRecommendations, type ProvidePersonalizedRecommendationsOutput } from '@/ai/flows/provide-personalized-recommendations';
import { speechToText as speechToTextFlow, type SpeechToTextInput, type SpeechToTextOutput } from '@/ai/flows/speech-to-text';


export type HealthAnalysis = GeneratePreliminaryReportOutput & ProvidePersonalizedRecommendationsOutput;

export async function getHealthAnalysis(symptoms: string): Promise<HealthAnalysis> {
  if (!symptoms || symptoms.trim().length < 10) {
    throw new Error('Please provide a more detailed description of your symptoms.');
  }
  try {
    const preliminaryReport = await generatePreliminaryReport({ symptoms });
    
    // Use the main report part to generate recommendations
    const reportForRecommendations = `
      Preliminary Report: ${preliminaryReport.report}
      Possible Conditions: ${preliminaryReport.possibleConditions}
    `;

    const personalizedRecommendations = await providePersonalizedRecommendations({
      healthReport: reportForRecommendations,
    });
    
    return {
      ...preliminaryReport,
      ...personalizedRecommendations,
    };
  } catch(error) {
    console.error("Error getting health analysis:", error);
    throw new Error("Sorry, I was unable to analyze the symptoms. Please try again.");
  }
}

export async function speechToText(input: SpeechToTextInput): Promise<SpeechToTextOutput> {
  try {
    return await speechToTextFlow(input);
  } catch (error) {
    console.error("Error in speech-to-text flow:", error);
    throw new Error("Failed to process audio.");
  }
}
