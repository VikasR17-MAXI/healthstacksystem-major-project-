'use client';

import { useState, useRef } from "react";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { getHealthAnalysis, type HealthAnalysis, speechToText } from "@/lib/actions";
import { Loader2, Sparkles, LucideStethoscope, Mic, MicOff } from "lucide-react";
import { Report } from "@/components/report";

export default function SymptomCheckerPage() {
  const { toast } = useToast();
  const [symptoms, setSymptoms] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<HealthAnalysis | null>(null);

  const [isRecording, setIsRecording] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);


  const handleFormSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (symptoms.trim().length < 10) {
      toast({
        title: "More Detail Needed",
        description: "Please provide a more detailed description of your symptoms.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    try {
      const result = await getHealthAnalysis(symptoms);
      setAnalysisResult(result);
    } catch (error) {
      toast({
        title: "An Error Occurred",
        description: error instanceof Error ? error.message : "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const startRecording = async () => {
    if (isRecording) {
      stopRecording();
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      mediaRecorderRef.current.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };
      mediaRecorderRef.current.onstop = handleStopRecording;
      audioChunksRef.current = [];
      mediaRecorderRef.current.start();
      setIsRecording(true);
      toast({ title: "Voice input started", description: "Please describe your symptoms." });
    } catch (error) {
      console.error("Error starting recording:", error);
      toast({ title: "Microphone Error", description: "Could not access microphone.", variant: "destructive" });
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
      setIsRecording(false);
      toast({ title: "Voice input stopped", description: "Processing your speech..." });
    }
  };

  const handleStopRecording = async () => {
    const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
    const reader = new FileReader();
    reader.readAsDataURL(audioBlob);
    reader.onloadend = async () => {
      const base64Audio = reader.result as string;
      try {
        const { text } = await speechToText({ audio: base64Audio });
        setSymptoms(text);
        toast({ title: "Voice Input Successful", description: "Your symptoms have been transcribed." });
      } catch (error) {
        console.error("Speech-to-text error:", error);
        toast({ title: "Voice Error", description: "Could not process your speech. Please try again.", variant: "destructive" });
      }
    };
  };

  const handleReset = () => {
    setSymptoms('');
    setAnalysisResult(null);
  };

  return (
    <>
      <Header />
      <main className="flex-1 flex flex-col items-center justify-center p-4 sm:p-6 md:p-8">
        <div className="w-full max-w-4xl mx-auto">
          {analysisResult ? (
            <Report analysis={analysisResult} onReset={handleReset} />
          ) : (
            <div className="text-center animate-fade-in">
              <div className="mx-auto mb-4 w-fit rounded-full bg-primary/10 p-4 text-primary">
                <LucideStethoscope className="h-10 w-10" />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold font-headline mb-2">Symptom Checker</h1>
              <p className="text-muted-foreground mb-8">Please describe your symptoms in detail below. You can type or use the microphone.</p>
              
              <form onSubmit={handleFormSubmit} className="space-y-4 max-w-xl mx-auto">
                <div className="grid w-full gap-2">
                  <Label htmlFor="symptoms" className="sr-only">Your symptoms</Label>
                  <div className="relative">
                    <Textarea
                      id="symptoms"
                      placeholder="e.g., I've had a persistent headache and slight fever for the last 2 days..."
                      rows={5}
                      value={symptoms}
                      onChange={(e) => setSymptoms(e.target.value)}
                      disabled={isLoading}
                      className="text-base pr-12"
                    />
                    <Button 
                      type="button" 
                      variant="ghost" 
                      size="icon" 
                      className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8" 
                      onClick={startRecording}
                      title={isRecording ? "Stop recording" : "Start recording"}
                    >
                      {isRecording ? <MicOff className="text-red-500" /> : <Mic />}
                    </Button>
                  </div>
                </div>
                <Button type="submit" size="lg" disabled={isLoading} className="w-full">
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-2 h-4 w-4" />
                      Get AI Analysis
                    </>
                  )}
                </Button>
              </form>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
