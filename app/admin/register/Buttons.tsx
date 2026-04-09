'use client';

import { Button } from '@/components/ui/button';
import { SignInButton } from '@clerk/nextjs';
import { FaRegHeart } from 'react-icons/fa';
import { cn } from '@/lib/utils';

type btnSize = 'default' | 'lg' | 'sm';

// These are going to be props we can pass into the Submit button.
// ClassName, text & size are all optional. All of these will be setup with default values.
type SubmitButtonProps = {
  className?: string;
  text?: string;
  size?: btnSize;
};

// This is the sign in button from Shadci. That is the one we display, if the user has not logged in. 
export const CardSignInButton = () => {
  // We just want to render the sign in button from Clerk
  return (
    <SignInButton mode='modal'>
    <Button type='button' size='icon' variant='outline' className='p-2 cursor-point' asChild>
      <FaRegHeart />
    </Button>
  </SignInButton>
  )
}

export function SubmitButton({
  className = '',
  text = 'submit',
  size = 'lg',
}: SubmitButtonProps) {
  return (
    <Button
      type='submit'
      className={cn('capitalize', className)}
      size={size}
    >
    </Button>
    )    
}