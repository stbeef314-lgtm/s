'use client';

import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Bot, Cpu, Rocket, Pencil } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ChangeEvent, useRef, useState } from 'react';
import { useToast } from '@/hooks/use-toast';


const teamImage = PlaceHolderImages.find(p => p.id === 'feature-1');

type FounderImage = {
  id: 'founder-rean' | 'founder-megan';
  src: string;
  file?: File;
};

export default function AboutPage() {
  const initialReanImage = PlaceHolderImages.find(p => p.id === 'founder-rean');
  const initialMeganImage = PlaceHolderImages.find(p => p.id === 'founder-megan');

  const [reanImg, setReanImg] = useState<FounderImage | undefined>(
    initialReanImage ? { id: 'founder-rean', src: initialReanImage.imageUrl } : undefined
  );
  const [meganImg, setMeganImg] = useState<FounderImage | undefined>(
    initialMeganImage ? { id: 'founder-megan', src: initialMeganImage.imageUrl } : undefined
  );

  const reanFileRef = useRef<HTMLInputElement>(null);
  const meganFileRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>, setter: React.Dispatch<React.SetStateAction<FounderImage | undefined>>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setter(prev => prev ? { ...prev, src: event.target?.result as string, file: file } : undefined);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveChanges = async () => {
    toast({
      title: 'Saving changes...',
      description: 'Please wait while we update the founder images.',
    });
    // In a real app, you would send the new images to a backend service to be
    // uploaded and then update the placeholder JSON.
    // Here, we simulate a successful save.
    setTimeout(() => {
       if(reanImg?.file) {
         console.log("Updated Rean's image:", reanImg.file.name);
       }
       if(meganImg?.file) {
         console.log("Updated Megan's image:", meganImg.file.name);
       }
       toast({
        title: 'Images Saved!',
        description: 'The founder images have been updated successfully.',
      });
    }, 1500)
  };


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
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-12 max-w-4xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-6">
          <div className="flex-shrink-0 relative group">
            {reanImg && (
              <Image
                src={reanImg.src}
                alt="Rean Van Aswegen, Co-Founder & CEO of SoraX"
                data-ai-hint="male portrait"
                width={150}
                height={150}
                className="rounded-full object-cover shadow-lg border-4 border-primary/50"
              />
            )}
             <input type="file" ref={reanFileRef} onChange={(e) => handleImageChange(e, setReanImg)} accept="image/*" className="hidden" />
             <Button variant="outline" size="icon" className="absolute bottom-0 right-0 rounded-full h-8 w-8 bg-background/80 hover:bg-background group-hover:opacity-100 opacity-0 transition-opacity" onClick={() => reanFileRef.current?.click()}>
                <Pencil className="h-4 w-4"/>
                <span className="sr-only">Change Picture</span>
             </Button>
          </div>
          <div>
            <h3 className="text-2xl font-headline font-semibold">Rean Van Aswegen</h3>
            <p className="text-primary font-medium mb-2">Co-Founder & CEO</p>
            <p className="text-muted-foreground">
              A visionary entrepreneur with a passion for disruptive technology, Rean leads the charge in making complex AI accessible to all creators.
            </p>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-6">
          <div className="flex-shrink-0 relative group">
            {meganImg && (
              <Image
                src={meganImg.src}
                alt="Megan Smith, Co-Founder & CTO of SoraX"
                data-ai-hint="female portrait"
                width={150}
                height={150}
                className="rounded-full object-cover shadow-lg border-4 border-primary/50"
              />
            )}
            <input type="file" ref={meganFileRef} onChange={(e) => handleImageChange(e, setMeganImg)} accept="image/*" className="hidden" />
             <Button variant="outline" size="icon" className="absolute bottom-0 right-0 rounded-full h-8 w-8 bg-background/80 hover:bg-background group-hover:opacity-100 opacity-0 transition-opacity" onClick={() => meganFileRef.current?.click()}>
                <Pencil className="h-4 w-4"/>
                <span className="sr-only">Change Picture</span>
             </Button>
          </div>
          <div>
            <h3 className="text-2xl font-headline font-semibold">Megan Smith</h3>
            <p className="text-primary font-medium mb-2">Co-Founder & CTO</p>
            <p className="text-muted-foreground">
              The architectural mastermind behind our AI, Megan's expertise in machine learning and full-stack development powers the SoraX platform.
            </p>
          </div>
        </div>
      </div>
       <div className="text-center mb-24">
        <Button onClick={handleSaveChanges}>Save Founder Images</Button>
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
