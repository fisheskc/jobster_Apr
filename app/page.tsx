
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import LandingImg from '../assets/main.svg';


export default function Home() {
  return (
     <main className='grid lg:grid-cols-5'>
      <section className='max-w-6xl mx-auto px-4 sm:px-8 h-screen -mt-20 grid lg:grid-cols-[1fr,400px] items-center'>
      <div>
      <h1 className="capitalize text-4xl md:text-7xl font-bold">
        job <span className="text-primary">tracking</span> app
      </h1>
      <p className="leading-loose max-w-md mt-4">
        I am baby wayfarers hoodie next level taiyaki brooklyn cliche blue
        bottle single-origin coffee chia...
      </p>
      <Button asChild type="button" className="mt-4">
        <Link href="./admin/add-job">Get Started</Link>
      </Button>
    </div>
      <Image src={LandingImg} alt="landing" className="hidden lg:block" />
      </section>
    </main>
  );
}
