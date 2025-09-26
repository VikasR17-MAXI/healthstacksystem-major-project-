'use client';

import { useAuth } from '@/hooks/use-auth';
import { Button } from './ui/button';
import { LogIn, LogOut } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';
import { signOut } from '@/lib/auth';
import Link from 'next/link';
import { Skeleton } from './ui/skeleton';

export function AuthButton() {
  const { user, firebaseUser, loading } = useAuth();

  if (loading) {
    return <Skeleton className="h-8 w-20" />;
  }

  if (firebaseUser) {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="relative h-8 w-8 rounded-full">
            <Avatar className="h-8 w-8">
              <AvatarImage src={firebaseUser.photoURL ?? ''} alt={firebaseUser.displayName ?? ''} />
              <AvatarFallback>{firebaseUser.displayName?.charAt(0)}</AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56" align="end" forceMount>
          <DropdownMenuLabel className="font-normal">
            <div className="flex flex-col space-y-1">
              <p className="text-sm font-medium leading-none">{firebaseUser.displayName}</p>
              <p className="text-xs leading-none text-muted-foreground">
                {firebaseUser.email}
              </p>
              {user && <p className="text-xs leading-none text-muted-foreground capitalize pt-1">Role: {user.role}</p>}
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={signOut}>
            <LogOut className="mr-2 h-4 w-4" />
            <span>Log out</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  return (
    <Button asChild>
      <Link href="/login">
        <LogIn className="mr-2 h-4 w-4" /> Login
      </Link>
    </Button>
  );
}
