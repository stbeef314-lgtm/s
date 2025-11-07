'use client';

import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Bot, Cpu, Rocket } from 'lucide-react';

const teamImage = PlaceHolderImages.find(p => p.id === 'feature-1');

export default function AboutPage() {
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
