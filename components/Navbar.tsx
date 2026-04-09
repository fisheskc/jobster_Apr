import LinksDropdown from './LinksDropDown'
// import { UserButton } from '@clerk/nextjs';
import ThemeToggle from './ThemeToggle';
import Container from './global/Container';
import Image from 'next/image';
import Logo from '../assets/logo.svg';

function Navbar() {
  return (
    <nav className="border-b">
     <Container className="flex flex-col sm:flex-row sm:justify-between sm:items-center flex-wrap py-8 gap-4">
        <Image src={Logo} alt='logo' />
        <div className="flex gap-x-4 items-center">
          <ThemeToggle />
          <LinksDropdown /> 
        </div>
    </Container>
   </nav>

  )
}

export default Navbar