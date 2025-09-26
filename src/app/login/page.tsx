'use client';
import { useState }from 'react';
import { useRouter } from 'next/navigation';
import { Header } from '@/components/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { signInWithGoogle, createUserProfile, getUserProfile } from '@/lib/auth';
import { UserRole } from '@/lib/users';
import { useToast } from '@/hooks/use-toast';
import { ChromeIcon } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';

export default function LoginPage() {
    const { firebaseUser } = useAuth();
    const [role, setRole] = useState<UserRole>('patient');
    const [showRoleSelector, setShowRoleSelector] = useState(false);
    const router = useRouter();
    const { toast } = useToast();

    const handleGoogleSignIn = async () => {
        try {
            const user = await signInWithGoogle();
            const userProfile = await getUserProfile(user.uid);
            if (userProfile) {
                // User already has a role
                router.push('/symptom-checker');
            } else {
                // New user, show role selection
                setShowRoleSelector(true);
            }
        } catch (error) {
            console.error("Login failed", error);
            toast({
                title: 'Login Failed',
                description: 'Could not sign you in with Google. Please try again.',
                variant: 'destructive',
            });
        }
    };

    const handleRoleSelection = async () => {
        if (!firebaseUser) {
            toast({
                title: 'Authentication Error',
                description: 'No authenticated user found. Please sign in again.',
                variant: 'destructive',
            });
            return;
        }
        try {
            await createUserProfile(firebaseUser, role);
            toast({
                title: 'Account Created!',
                description: `Your ${role} account has been set up.`,
            });
            router.push('/symptom-checker');
        } catch (error) {
            console.error("Role selection failed", error);
            toast({
                title: 'Setup Failed',
                description: 'Could not complete your account setup. Please try again.',
                variant: 'destructive',
            });
        }
    };

    return (
        <>
            <Header />
            <main className="flex-1 flex items-center justify-center p-4">
                <Card className="w-full max-w-md">
                    <CardHeader className="text-center">
                        <CardTitle className="text-2xl font-bold">
                            {showRoleSelector ? 'Select Your Role' : 'Welcome to HealthFriend'}
                        </CardTitle>
                        <CardDescription>
                            {showRoleSelector ? 'Please choose how you will be using our service.' : 'Sign in to access your personal health companion.'}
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
                            <Button onClick={handleGoogleSignIn} variant="outline" className="w-full">
                                <ChromeIcon className="mr-2 h-4 w-4" />
                                Sign in with Google
                            </Button>
                        )}
                    </CardContent>
                </Card>
            </main>
        </>
    );
}
