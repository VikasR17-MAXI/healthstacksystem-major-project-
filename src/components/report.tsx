
'use client';

import type { HealthAnalysis } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { Activity, BellRing, CalendarPlus, ClipboardCheck, Forward, RefreshCw, Salad, Shield, Sparkles, User, Download, MapPin } from "lucide-react";
import { Label } from "./ui/label";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { useRef, useState } from "react";
import { Map } from "./map";
import { Logo } from "./icons/logo";

interface ReportProps {
  analysis: HealthAnalysis;
  onReset: () => void;
}

const dummyProviders = [
    { name: 'Dr. Priya Sharma', specialty: 'General Practice', location: 'Apollo Hospital, Delhi', lat: 28.6139, lng: 77.2090 },
    { name: 'Dr. Rohan Mehra', specialty: 'Cardiology', location: 'Fortis Escorts, Jaipur', lat: 26.9124, lng: 75.7873 },
    { name: 'Dr. Anjali Desai', specialty: 'Pediatrics', location: 'Max Healthcare, Mumbai', lat: 19.0760, lng: 72.8777 },
];

export function Report({ analysis, onReset }: ReportProps) {
  const { toast } = useToast();
  const reportRef = useRef<HTMLDivElement>(null);
  const [scheduledAppointment, setScheduledAppointment] = useState<{providerName: string, location: string, date: Date} | null>(null);

  const handleSchedule = (providerName: string) => {
    const appointmentDate = new Date();
    appointmentDate.setDate(appointmentDate.getDate() + 5); // Schedule 5 days from now
    const provider = dummyProviders.find(p => p.name === providerName);
    
    if (provider) {
        setScheduledAppointment({
            providerName: provider.name,
            location: provider.location,
            date: appointmentDate
        });

        toast({
          title: "Appointment Scheduled",
          description: `Your appointment with ${providerName} is confirmed for ${appointmentDate.toLocaleDateString()}.`,
        });
    }
  };

  const handleReminderToggle = (reminderType: string, enabled: boolean) => {
    toast({
      title: `${reminderType} Reminder ${enabled ? 'Enabled' : 'Disabled'}`,
      description: `You will ${enabled ? 'now' : 'no longer'} receive ${reminderType.toLowerCase()} reminders.`,
    });
  };
  
  const handleDownload = () => {
    const reportElement = reportRef.current;
    if (reportElement) {
        html2canvas(reportElement, {
            scale: 2,
            useCORS: true,
            onclone: (document) => {
                const fontLink = document.createElement('link');
                fontLink.href = "https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap";
                fontLink.rel = "stylesheet";
                document.head.appendChild(fontLink);
                document.body.style.fontFamily = "'Roboto', sans-serif";
            }
        }).then((canvas) => {
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF('p', 'mm', 'a4');
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
            
            pdf.setFont('Helvetica', 'normal');
            pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
            pdf.save("health-report.pdf");
        });
    }
  }

  const appointmentProvider = scheduledAppointment ? dummyProviders.find(p => p.name === scheduledAppointment.providerName) : null;

  return (
    <div className="space-y-8 animate-fade-in">
        <div ref={reportRef} className="p-8 bg-card rounded-lg shadow-2xl font-sans">
            <div className="flex justify-between items-center mb-8 border-b pb-4 border-border">
                <div className="flex items-center gap-4">
                    <Logo className="h-12 w-12 text-primary" />
                    <div>
                        <h2 className="text-4xl font-bold tracking-tight text-foreground">Your Health Analysis</h2>
                        <p className="text-muted-foreground text-sm">Generated on {new Date().toLocaleDateString()}</p>
                    </div>
                </div>
                <div className="print:hidden">
                    <Button onClick={handleDownload} variant="outline" size="sm">
                        <Download className="mr-2 h-4 w-4" /> Download PDF
                    </Button>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-6">
                <Card className="border-border">
                <CardHeader className="flex flex-row items-center gap-4">
                    <ClipboardCheck className="h-8 w-8 text-primary" />
                    <div>
                    <CardTitle>Preliminary Report</CardTitle>
                    <CardDescription className="flex items-center gap-1.5 text-xs"><Sparkles className="h-3 w-3 text-primary" /> AI Generated</CardDescription>
                    </div>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-foreground/90">{analysis.report}</p>
                </CardContent>
                </Card>
                <Card className="border-border">
                <CardHeader className="flex flex-row items-center gap-4">
                    <Activity className="h-8 w-8 text-primary" />
                    <div>
                    <CardTitle>Possible Conditions</CardTitle>
                    <CardDescription className="flex items-center gap-1.5 text-xs"><Sparkles className="h-3 w-3 text-primary" /> AI Generated</CardDescription>
                    </div>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-foreground/90">{analysis.possibleConditions}</p>
                </CardContent>
                </Card>
                <Card className="border-border">
                <CardHeader className="flex flex-row items-center gap-4">
                    <Forward className="h-8 w-8 text-primary" />
                    <div>
                    <CardTitle>Next Steps</CardTitle>
                    <CardDescription className="flex items-center gap-1.5 text-xs"><Sparkles className="h-3 w-3 text-primary" /> AI Generated</CardDescription>
                    </div>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-foreground/90">{analysis.nextSteps}</p>
                </CardContent>
                </Card>
            </div>
            
            <div className="grid gap-8 md:grid-cols-2 mb-6">
                <Card className="border-border">
                    <CardHeader className="flex flex-row items-center gap-4">
                        <Salad className="h-8 w-8 text-primary" />
                        <div>
                            <CardTitle>Personalized Recommendations</CardTitle>
                            <CardDescription className="flex items-center gap-1.5 text-xs"><Sparkles className="h-3 w-3 text-primary" /> AI Generated</CardDescription>
                        </div>
                    </CardHeader>
                    <CardContent className="whitespace-pre-line text-sm text-foreground/90">
                    {analysis.recommendations}
                    </CardContent>
                </Card>
                <Card className="border-border">
                    <CardHeader className="flex flex-row items-center gap-4">
                        <Shield className="h-8 w-8 text-primary" />
                        <div>
                            <CardTitle>Precautions</CardTitle>
                            <CardDescription className="flex items-center gap-1.5 text-xs"><Sparkles className="h-3 w-3 text-primary" /> AI Generated</CardDescription>
                        </div>
                    </CardHeader>
                    <CardContent className="whitespace-pre-line text-sm text-foreground/90">
                        {analysis.precautions}
                    </CardContent>
                </Card>
            </div>

            {scheduledAppointment && appointmentProvider && (
                <div id="map-container">
                    <Card className="border-border">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><MapPin /> Appointment Details</CardTitle>
                            <CardDescription>
                                Your appointment with {scheduledAppointment.providerName} is confirmed for {scheduledAppointment.date.toLocaleString()}.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Map center={{ lat: appointmentProvider.lat, lng: appointmentProvider.lng }} locations={dummyProviders} />
                        </CardContent>
                    </Card>
                </div>
            )}
      </div>

      <div className="flex justify-center mt-6 print:hidden">
          <Button onClick={onReset} variant="outline">
              <RefreshCw className="mr-2 h-4 w-4" /> Start Over
          </Button>
      </div>
      
      <div className="grid gap-8 md:grid-cols-2 print:hidden mt-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><CalendarPlus /> Schedule an Appointment</CardTitle>
            <CardDescription>Based on your report, we suggest these specialists.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {dummyProviders.map((provider) => (
              <div key={provider.name} className="flex items-center justify-between p-3 rounded-lg bg-background hover:bg-muted/50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-muted rounded-full">
                    <User className="h-6 w-6 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="font-semibold">{provider.name}</p>
                    <p className="text-sm text-muted-foreground">{provider.specialty}</p>
                    <p className="text-xs text-muted-foreground">{provider.location}</p>
                  </div>
                </div>
                <Button size="sm" onClick={() => handleSchedule(provider.name)}>Schedule</Button>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><BellRing /> Set Reminders</CardTitle>
            <CardDescription>Stay on track with your health plan.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded-lg bg-background">
              <Label htmlFor="medication-reminder" className="font-semibold flex items-center gap-2">Medication Reminders</Label>
              <Switch id="medication-reminder" onCheckedChange={(c) => handleReminderToggle('Medication', c)} />
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-background">
              <Label htmlFor="diet-reminder" className="font-semibold flex items-center gap-2">Diet Reminders</Label>
              <Switch id="diet-reminder" onCheckedChange={(c) => handleReminderToggle('Diet', c)} />
            </div>
          </CardContent>
        </Card>
      </div>

    </div>
  );
}
