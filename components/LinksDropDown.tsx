import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
// import { AlignLeft } from 'lucide-react';
import { Button } from './ui/button';
import links from '@/utils/links';
import Link from 'next/link';
import { SignInButton, SignedIn, SignedOut, SignUpButton } from '@clerk/nextjs';
import UserIcon from '../app/admin/register/UserIcon'
import SignOutLink from './SignOutLink';
// import { auth } from '@clerk/nextjs/server';



function DropdownLinks() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant='outline' size='icon' className='flex gap-4 max-w-[100px]'>
          {/* <LuAlignLeft className='w-6 h-6' /> */}
          <UserIcon />
          {/* <AlignLeft /> */}
          <span className='sr-only'>Toggle links</span>
        </Button>
        {/* <Button variant='outline' size='icon'>
          <span className='sr-only'> <UserIcon /></span>
        </Button> */}
      </DropdownMenuTrigger>
      <DropdownMenuContent className='w-40' align='start' sideOffset={10}>
        {/* <UserButton /> */}
          <SignedOut>
           <DropdownMenuItem>
            <SignInButton mode='modal'>
              <button className='w-full text-left'>Login</button>
            </SignInButton>
           </DropdownMenuItem>
           <DropdownMenuSeparator />
           <DropdownMenuItem>
             <SignUpButton mode='modal'>
               <button className='w-full text-left'>Register</button>
             </SignUpButton>
            </DropdownMenuItem>
          </SignedOut>
       <SignedIn>
        {links.map((link) => {
          return (
            <DropdownMenuItem key={link.href} asChild>
              <Link href={link.href} className='flex items-center gap-x-2 '>
                {link.icon} <span className='capitalize'>{link.label}</span>
              </Link>
            </DropdownMenuItem>
          );
        })}
        <DropdownMenuSeparator />
          <DropdownMenuItem>
            <SignOutLink />
          </DropdownMenuItem>
        </SignedIn> 
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
export default DropdownLinks;