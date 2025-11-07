'use client';

import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Bot, Cpu, Rocket, Pencil, Upload } from 'lucide-react';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, orderBy, query } from 'firebase/firestore';
import type { WithId } from '@/firebase';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { useRef } from 'react';

const teamImage = PlaceHolderImages.find(p => p.id === 'feature-1');

type Founder = {
  name: string;
  title: string;
  imageUrl: string;
  imageHint: string;
  description: string;
};

function FounderCard({ founder }: { founder: WithId<Founder> }) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleEditClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      console.log('Selected file for', founder.name, ':', file.name);
      // TODO: Implement file upload to Firebase Storage and update Firestore
    }
  };

  return (
    <div className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-6">
      <div className="flex-shrink-0 relative group">
        <Image
          src={founder.imageUrl}
          alt={`Portrait of ${founder.name}`}
          data-ai-hint={founder.imageHint}
          width={150}
          height={150}
          className="rounded-full object-cover shadow-lg border-4 border-primary/50"
        />
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          accept="image/*"
        />
        <Button
          variant="outline"
          size="icon"
          className="absolute bottom-0 right-0 rounded-full h-10 w-10 bg-background/80 hover:bg-background group-hover:opacity-100 opacity-0 transition-opacity"
          onClick={handleEditClick}
        >
          <Pencil className="h-5 w-5" />
        </Button>
      </div>
      <div>
        <h3 className="text-2xl font-headline font-semibold">{founder.name}</h3>
        <p className="text-primary font-medium mb-2">{founder.title}</p>
        <p className="text-muted-foreground">{founder.description}</p>
      </div>
    </div>
  );
}

function FounderCardSkeleton() {
  return (
    <div className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-6">
      <div className="flex-shrink-0 relative">
        <Skeleton className="h-[150px] w-[150px] rounded-full" />
      </div>
      <div className="w-full">
        <Skeleton className="h-8 w-48 mb-2" />
        <Skeleton className="h-5 w-32 mb-3" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4 mt-2" />
      </div>
    </div>
  );
}

export default function AboutPage() {
  const firestore = useFirestore();

  const foundersQuery = useMemoFirebase(
    () => {
        if (!firestore) return null;
        return query(collection(firestore, 'founders'), orderBy('name'));
    },
    [firestore]
  );

  const { data: founders, isLoading } = useCollection<Founder>(foundersQuery);

  return (
    <div className="container mx-auto max-w-7xl py-12 px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-headline font-bold tracking-tighter">
          About SoraX
        </h1>
        <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
          We are proudly South Africa's first home-brewed, AI-powered platform dedicated to turning innovative ideas into full-stack applications.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
        <div>
          <h2 className="text-3xl font-headline font-semibold mb-4">Our Mission</h2>
          <p className="text-muted-foreground text-lg mb-4">
            Our mission is to empower creators, entrepreneurs, and businesses across South Africa and beyond by providing an intuitive and powerful platform that automates the development lifecycle. We believe in democratizing technology and making app creation accessible to everyone, regardless of their technical expertise.
          </p>
          <p className="text-muted-foreground text-lg">
            SoraX was born from a passion for innovation and a desire to see more local ideas come to life. We're a team of developers, designers, and AI enthusiasts committed to building a tool that not only creates apps but also fosters a community of builders.
          </p>
        </div>
        <div className="rounded-lg overflow-hidden shadow-2xl shadow-primary/20">
            {teamImage && (
              <Image
                src={teamImage.imageUrl}
                alt={teamImage.description}
                data-ai-hint={teamImage.imageHint}
                width={600}
                height={400}
                className="object-cover w-full h-full"
              />
            )}
        </div>
      </div>

      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-headline font-bold">Meet the Founders</h2>
        <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">
          The visionary leaders behind South Africa's AI revolution in app development.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-16 max-w-4xl mx-auto">
        {isLoading && (
          <>
            <FounderCardSkeleton />
            <FounderCardSkeleton />
          </>
        )}
        {founders?.map(founder => (
          <FounderCard key={founder.id} founder={founder} />
        ))}
      </div>

       <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-headline font-bold">What Drives Us</h2>
        <p className="text-lg text-muted-foreground mt-2">Our core values guide everything we build.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        <div className="bg-secondary p-8 rounded-lg border border-border/50">
            <div className="mx-auto bg-background p-4 rounded-full w-fit mb-4 border border-border">
                <Bot className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-headline font-semibold mb-2">AI-Powered Innovation</h3>
            <p className="text-muted-foreground">We leverage the latest in artificial intelligence to automate complex tasks and accelerate the journey from concept to reality.</p>
        </div>
        <div className="bg-secondary p-8 rounded-lg border border-border/50">
            <div className="mx-auto bg-background p-4 rounded-full w-fit mb-4 border border-border">
                <Cpu className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-headline font-semibold mb-2">Proudly South African</h3>
            <p className="text-muted-foreground">As a home-brewed company, we are dedicated to solving local challenges and showcasing the incredible tech talent within South Africa.</p>
        </div>
        <div className="bg-secondary p-8 rounded-lg border border-border/50">
            <div className="mx-auto bg-background p-4 rounded-full w-fit mb-4 border border-border">
                <Rocket className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-headline font-semibold mb-2">Empowering Creators</h3>
            <p className="text-muted-foreground">Our ultimate goal is to put powerful tools in the hands of creators, enabling them to build, launch, and scale their dreams.</p>
        </div>
      </div>
    </div>
  );
}
