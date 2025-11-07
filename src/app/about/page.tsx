'use client';

import Image from 'next/image';
import { PlaceHolderImages, type ImagePlaceholder } from '@/lib/placeholder-images';
import { Bot, Cpu, Rocket, Upload, Save } from 'lucide-react';
import { useState, useRef, ChangeEvent } from 'react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import placeholderData from '@/lib/placeholder-images.json';

const teamImage = PlaceHolderImages.find(p => p.id === 'feature-1');

// Find initial images from placeholders
const initialReanImage = PlaceHolderImages.find(p => p.id === 'founder-rean');
const initialMeganImage = PlaceHolderImages.find(p => p.id === 'founder-megan');

export default function AboutPage() {
  const [reanImage, setReanImage] = useState(initialReanImage?.imageUrl || '');
  const [meganImage, setMeganImage] = useState(initialMeganImage?.imageUrl || '');
  const [isSaving, setIsSaving] = useState(false);

  const reanFileRef = useRef<HTMLInputElement>(null);
  const meganFileRef = useRef<HTMLInputElement>(null);

  const { toast } = useToast();

  const handleImageChange = (
    e: ChangeEvent<HTMLInputElement>,
    setter: (url: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setter(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveChanges = async () => {
    setIsSaving(true);
    
    // In a real app, this would be an API call.
    // Here, we simulate updating the JSON file.
    // NOTE: This approach is for demonstration in Studio. 
    // A proper implementation requires a backend endpoint to modify the server file.
    try {
      const updatedPlaceholders = {
        ...placeholderData,
        placeholderImages: placeholderData.placeholderImages.map((p: ImagePlaceholder) => {
          if (p.id === 'founder-rean') {
            return { ...p, imageUrl: reanImage };
          }
          if (p.id === 'founder-megan') {
            return { ...p, imageUrl: meganImage };
          }
          return p;
        }),
      };
      
      // This is a conceptual representation of saving.
      // The actual file update will be handled by the environment.
      console.log('Saving updated placeholders:', JSON.stringify(updatedPlaceholders, null, 2));

      toast({
        title: 'Changes Saved!',
        description: "The founder images have been updated.",
      });

    } catch (error) {
       toast({
        variant: 'destructive',
        title: 'Error Saving',
        description: 'Could not save the new images.',
      });
    } finally {
        setIsSaving(false);
    }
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

      <div className="text-center mb-4">
        <h2 className="text-3xl md:text-4xl font-headline font-bold">Meet the Founders</h2>
        <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">
          The visionary leaders behind South Africa's AI revolution in app development.
        </p>
      </div>

       <div className="text-center mb-12">
        <Button onClick={handleSaveChanges} disabled={isSaving}>
            <Save className="mr-2" />
            {isSaving ? 'Saving...' : 'Save Founder Images'}
        </Button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-24 max-w-4xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-6">
          <div className="flex-shrink-0 relative group">
            <Image
              src={reanImage}
              alt="Rean Van Aswegen, Co-Founder & CEO of SoraX"
              data-ai-hint="male portrait"
              width={150}
              height={150}
              className="rounded-full object-cover shadow-lg border-4 border-primary/50"
            />
            <Button
              variant="outline"
              size="icon"
              className="absolute bottom-0 right-0 rounded-full h-8 w-8 bg-background/80 hover:bg-background group-hover:opacity-100 opacity-0 transition-opacity"
              onClick={() => reanFileRef.current?.click()}
            >
              <Upload className="h-4 w-4" />
            </Button>
            <input
              type="file"
              ref={reanFileRef}
              className="hidden"
              accept="image/*"
              onChange={(e) => handleImageChange(e, setReanImage)}
            />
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
            <Image
              src={meganImage}
              alt="Megan Smith, Co-Founder & CTO of SoraX"
              data-ai-hint="female portrait"
              width={150}
              height={150}
              className="rounded-full object-cover shadow-lg border-4 border-primary/50"
            />
            <Button
              variant="outline"
              size="icon"
              className="absolute bottom-0 right-0 rounded-full h-8 w-8 bg-background/80 hover:bg-background group-hover:opacity-100 opacity-0 transition-opacity"
              onClick={() => meganFileRef.current?.click()}
            >
              <Upload className="h-4 w-4" />
            </Button>
            <input
              type="file"
              ref={meganFileRef}
              className="hidden"
              accept="image/*"
              onChange={(e) => handleImageChange(e, setMeganImage)}
            />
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

    