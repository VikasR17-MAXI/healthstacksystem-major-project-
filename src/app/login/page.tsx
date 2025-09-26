'use client';
import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Header } from '@/components/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { signInWithEmail, signUpWithEmail, createUserProfile, getUserProfile } from '@/lib/auth';
import { UserRole } from '@/lib/users';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/use-auth';
import { Mic, MicOff } from 'lucide-react';
import { speechToText } from '@/ai/flows/speech-to-text';

type AuthMode = 'login' | 'signup';
type FocusField = 'email' | 'password' | null;

export default function LoginPage() {
    const { firebaseUser, loading } = useAuth();
    const [authMode, setAuthMode] = useState<AuthMode>('login');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState<UserRole>('patient');
    const [showRoleSelector, setShowRoleSelector] = useState(false);
    
    const [isRecording, setIsRecording] = useState(false);
    const [focusField, setFocusField] = useState<FocusField>(null);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const audioChunksRef = useRef<Blob[]>([]);

    const router = useRouter();
    const { toast } = useToast();

    useEffect(() => {
        if (!loading && firebaseUser) {
            getUserProfile(firebaseUser.uid).then(profile => {
                if (profile) {
                    router.push('/symptom-checker');
                } else {
                    setShowRoleSelector(true);
                }
            });
        }
    }, [firebaseUser, loading, router]);


    const startRecording = async (field: FocusField) => {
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
            setFocusField(field);
            toast({ title: "Voice input started", description: `Say your ${field}.` });
        } catch (error) {
            console.error("Error starting recording:", error);
            toast({ title: "Microphone Error", description: "Could not access microphone.", variant: "destructive" });
        }
    };

    const stopRecording = () => {
        if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
            mediaRecorderRef.current.stop();
            // Stop all audio tracks to turn off the microphone indicator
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
                const transcribedText = text.replace(/\./g, '').toLowerCase();

                if (focusField === 'email') {
                    setEmail(transcribedText.replace(/\s/g, ''));
                } else if (focusField === 'password') {
                    setPassword(transcribedText.replace(/\s/g, ''));
                }
                setFocusField(null);
                 toast({ title: "Voice Input Successful", description: `Your ${focusField} has been filled.` });
            } catch (error) {
                console.error("Speech-to-text error:", error);
                toast({ title: "Voice Error", description: "Could not process your speech. Please try again.", variant: "destructive" });
            }
        };
    };

    const handleAuthAction = async () => {
        if (authMode === 'login') {
            try {
                await signInWithEmail(email, password);
                router.push('/symptom-checker');
                 toast({ title: "Login Successful", description: "Welcome back!" });
            } catch (error) {
                console.error("Login failed", error);
                toast({ title: "Login Failed", description: "Invalid email or password.", variant: "destructive" });
            }
        } else { // signup
            try {
                const user = await signUpWithEmail(email, password);
                await createUserProfile(user, role);
                setShowRoleSelector(true);
                 toast({ title: "Signup Successful!", description: "Please select your role." });
            } catch (error) {
                 console.error("Signup failed", error);
                toast({ title: "Signup Failed", description: "Could not create your account. The email might be taken.", variant: "destructive" });
            }
        }
    };

     const handleRoleSelection = async () => {
        if (!firebaseUser) {
            toast({ title: 'Authentication Error', description: 'No authenticated user found.', variant: 'destructive' });
            return;
        }
        try {
            await createUserProfile(firebaseUser, role);
            toast({ title: 'Account Created!', description: `Your ${role} account has been set up.` });
            router.push('/symptom-checker');
        } catch (error) {
            console.error("Role selection failed", error);
            toast({ title: 'Setup Failed', description: 'Could not complete your account setup.', variant: 'destructive' });
        }
    };

    return (
        <>
            <Header />
            <main className="flex-1 flex items-center justify-center p-4">
                <Card className="w-full max-w-md">
                     <CardHeader className="text-center">
                        <CardTitle className="text-2xl font-bold">
                            {showRoleSelector ? 'Select Your Role' : (authMode === 'login' ? 'Welcome Back' : 'Create an Account')}
                        </CardTitle>
                        <CardDescription>
                            {showRoleSelector ? 'Please choose how you will be using our service.' : `Enter your credentials to ${authMode}.`}
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                       {showRoleSelector ? (
                             <div className="space-y-6">
                                <RadioGroup defaultValue="patient" onValueChange={(value: UserRole) => setRole(value)} className="grid grid-cols-3 gap-4">
                                     <div>
                                        <RadioGroupItem value="patient" id="patient" className="peer sr-only" />
                                        <Label htmlFor="patient" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                            Patient
                                        </Label>
                                    </div>
                                    <div>
                                        <RadioGroupItem value="doctor" id="doctor" className="peer sr-only" />
                                        <Label htmlFor="doctor" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                            Doctor
                                        </Label>
                                    </div>
                                    <div>
                                        <RadioGroupItem value="admin" id="admin" className="peer sr-only" />
                                        <Label htmlFor="admin" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                            Admin
                                        </Label>
                                    </div>
                                </RadioGroup>
                                <Button onClick={handleRoleSelection} className="w-full">
                                    Complete Setup
                                </Button>
                            </div>
                       ) : (
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <div className="relative">
                                    <Input id="email" type="email" placeholder="m@example.com" required value={email} onChange={(e) => setEmail(e.target.value)} />
                                    <Button type="button" variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7" onClick={() => startRecording('email')}>
                                        {isRecording && focusField === 'email' ? <MicOff className="text-red-500" /> : <Mic />}
                                    </Button>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="password">Password</Label>
                                 <div className="relative">
                                    <Input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
                                    <Button type="button" variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7" onClick={() => startRecording('password')}>
                                        {isRecording && focusField === 'password' ? <MicOff className="text-red-500" /> : <Mic />}
                                    </Button>
                                </div>
                            </div>
                             <Button onClick={handleAuthAction} className="w-full">
                                {authMode === 'login' ? 'Login' : 'Sign Up'}
                            </Button>
                            <Button variant="link" className="w-full" onClick={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')}>
                                {authMode === 'login' ? "Don't have an account? Sign Up" : "Already have an account? Login"}
                            </Button>
                        </div>
                       )}
                    </CardContent>
                </Card>
            </main>
        </>
    );
}
