'use client';

import type { HealthAnalysis } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { Activity, BellRing, CalendarPlus, ClipboardCheck, Forward, RefreshCw, Salad, Shield, Sparkles, User, Download } from "lucide-react";
import { Label } from "./ui/label";

interface ReportProps {
  analysis: HealthAnalysis;
  onReset: () => void;
}

const dummyProviders = [
  { name: 'Dr. Priya Sharma', specialty: 'General Practice' },
  { name: 'Dr. Rohan Mehra', specialty: 'Cardiology' },
  { name: 'Dr. Anjali Desai', specialty: 'Pediatrics' },
];

export function Report({ analysis, onReset }: ReportProps) {
  const { toast } = useToast();

  const handleSchedule = (providerName: string) => {
    toast({
      title: "Appointment Scheduled",
      description: `Your appointment with ${providerName} has been confirmed.`,
    });
  };

  const handleReminderToggle = (reminderType: string, enabled: boolean) => {
    toast({
      title: `${reminderType} Reminder ${enabled ? 'Enabled' : 'Disabled'}`,
      description: `You will ${enabled ? 'now' : 'no longer'} receive ${reminderType.toLowerCase()} reminders.`,
    });
  };
  
  const handleDownload = () => {
    toast({
        title: "Download Not Implemented",
        description: "This feature is coming soon!",
    });
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
            <h2 className="text-3xl font-bold font-headline tracking-tight">Your Health Analysis</h2>
            <p className="text-muted-foreground">Generated on {new Date().toLocaleDateString()}</p>
        </div>
        <div className="flex gap-2">
            <Button onClick={handleDownload} variant="outline">
                <Download className="mr-2 h-4 w-4" /> Download
            </Button>
            <Button onClick={onReset} variant="outline">
                <RefreshCw className="mr-2 h-4 w-4" /> Start Over
            </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="md:col-span-2 lg:col-span-1">
          <CardHeader className="flex flex-row items-center gap-4">
            <ClipboardCheck className="h-8 w-8 text-primary" />
            <div>
              <CardTitle className="font-headline">Preliminary Report</CardTitle>
              <CardDescription className="flex items-center gap-1.5"><Sparkles className="h-3 w-3 text-primary" /> AI Generated</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-foreground/80">{analysis.report}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center gap-4">
            <Activity className="h-8 w-8 text-primary" />
            <div>
              <CardTitle className="font-headline">Possible Conditions</CardTitle>
              <CardDescription className="flex items-center gap-1.5"><Sparkles className="h-3 w-3 text-primary" /> AI Generated</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-foreground/80">{analysis.possibleConditions}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center gap-4">
            <Forward className="h-8 w-8 text-primary" />
            <div>
              <CardTitle className="font-headline">Next Steps</CardTitle>
              <CardDescription className="flex items-center gap-1.5"><Sparkles className="h-3 w-3 text-primary" /> AI Generated</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-foreground/80">{analysis.nextSteps}</p>
          </CardContent>
        </Card>
      </div>
      
      <div className="grid gap-8 md:grid-cols-2">
        <Card>
            <CardHeader className="flex flex-row items-center gap-4">
                <Salad className="h-8 w-8 text-primary" />
                <div>
                    <CardTitle className="font-headline">Personalized Recommendations</CardTitle>
                    <CardDescription className="flex items-center gap-1.5"><Sparkles className="h-3 w-3 text-primary" /> AI Generated</CardDescription>
                </div>
            </CardHeader>
            <CardContent className="whitespace-pre-line text-sm text-foreground/80">
            {analysis.recommendations}
            </CardContent>
        </Card>
         <Card>
            <CardHeader className="flex flex-row items-center gap-4">
                <Shield className="h-8 w-8 text-primary" />
                <div>
                    <CardTitle className="font-headline">Precautions</CardTitle>
                    <CardDescription className="flex items-center gap-1.5"><Sparkles className="h-3 w-3 text-primary" /> AI Generated</CardDescription>
                </div>
            </CardHeader>
            <CardContent className="whitespace-pre-line text-sm text-foreground/80">
                {analysis.precautions}
            </CardContent>
        </Card>
      </div>
      
      <div className="grid gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline"><CalendarPlus /> Schedule an Appointment</CardTitle>
            <CardDescription>Based on your report, we suggest these specialists.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {dummyProviders.map((provider) => (
              <div key={provider.name} className="flex items-center justify-between p-2 rounded-md bg-background">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-muted rounded-full">
                    <User className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="font-semibold">{provider.name}</p>
                    <p className="text-sm text-muted-foreground">{provider.specialty}</p>
                  </div>
                </div>
                <Button size="sm" onClick={() => handleSchedule(provider.name)}>Schedule</Button>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline"><BellRing /> Set Reminders</CardTitle>
            <CardDescription>Stay on track with your health plan.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded-lg bg-background">
              <Label htmlFor="medication-reminder" className="font-semibold">Medication Reminders</Label>
              <Switch id="medication-reminder" onCheckedChange={(c) => handleReminderToggle('Medication', c)} />
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-background">
              <Label htmlFor="diet-reminder" className="font-semibold">Diet Reminders</Label>
              <Switch id="diet-reminder" onCheckedChange={(c) => handleReminderToggle('Diet', c)} />
            </div>
          </CardContent>
        </Card>
      </div>

    </div>
  );
}
