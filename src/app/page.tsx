import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, Zap, LayoutTemplate, Palette, ShieldCheck, CheckCircle } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import DynamicText from '@/components/layout/dynamic-text';
import { pricingPlans } from '@/lib/constants';
import { cn } from '@/lib/utils';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"


const features = [
  {
    icon: <Zap className="w-8 h-8 text-primary" />,
    title: 'Instant Setup',
    description: 'Go from idea to live application in minutes with our automated AI-powered workflow.',
  },
  {
    icon: <LayoutTemplate className="w-8 h-8 text-primary" />,
    title: 'Live Build Room',
    description: 'Watch your app come to life with real-time logs and a live preview dashboard.',
  },
  {
    icon: <Palette className="w-8 h-8 text-primary" />,
    title: 'Full Customization',
    description: 'Easily modify themes, add pages, and regenerate sections with intuitive controls.',
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-primary" />,
    title: 'Secure & Scalable',
    description: 'Built on a robust infrastructure with secure authentication and seamless publishing.',
  },
];

const heroImage = PlaceHolderImages.find(p => p.id === 'hero-background');

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="relative w-full h-[60vh] md:h-[70vh] flex items-center justify-center text-center text-white overflow-hidden">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            data-ai-hint={heroImage.imageHint}
            fill
            className="object-cover"
            priority
          />
        )}
        <div className="absolute inset-0 bg-background/70 backdrop-blur-sm" />
        <div className="relative z-10 p-4 max-w-4xl mx-auto animate-fade-in-down">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-headline font-bold tracking-tighter mb-4">
            Build Your <DynamicText />
          </h1>
          <p className="text-lg md:text-xl text-foreground/80 mb-8 max-w-2xl mx-auto">
            SoraX is South Africa's first home-brewed, AI-powered platform that turns your ideas into full-stack applications.
          </p>
          <div className="flex gap-4 justify-center">
            <Button asChild size="lg" className="font-bold shadow-lg shadow-primary/20">
              <Link href="/pricing">Get Started</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="bg-transparent border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground font-bold shadow-lg shadow-primary/20">
              <Link href="/dashboard">Visit Build Room</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="w-full py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl font-headline font-bold">An Entirely New Way to Build</h2>
            <p className="text-lg text-muted-foreground mt-2">The full development lifecycle, automated.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="animate-fade-in-up" style={{ animationDelay: `${index * 150}ms`, animationFillMode: 'backwards' }}>
                <Card className="bg-secondary border-border/50 text-center h-full hover:border-primary transition-all duration-300 transform hover:-translate-y-1 shadow-md hover:shadow-primary/20">
                  <CardHeader>
                    <div className="mx-auto bg-background p-4 rounded-full w-fit mb-4 border border-border">
                      {feature.icon}
                    </div>
                    <CardTitle className="font-headline text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="w-full py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-headline font-bold mb-4">Find the Perfect Plan</h2>
            <p className="text-lg text-muted-foreground">Start for free, then upgrade to a plan that fits your needs.</p>
          </div>
          
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full max-w-xs sm:max-w-xl md:max-w-3xl lg:max-w-5xl mx-auto"
          >
            <CarouselContent>
              {pricingPlans.map((plan, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1 h-full">
                    <Card
                      className={cn(
                        "flex flex-col h-full transition-all duration-300",
                        plan.popular ? "border-primary/50 ring-2 ring-primary shadow-2xl shadow-primary/20" : "border-border/50 hover:border-primary/50"
                      )}
                    >
                      {plan.popular && (
                        <div className="absolute top-0 right-4 -mt-3">
                          <div className="inline-flex items-center text-sm font-semibold py-1 px-3 bg-accent text-accent-foreground rounded-full">
                            POPULAR
                          </div>
                        </div>
                      )}
                      <CardHeader>
                        <CardTitle className="font-headline text-2xl">{plan.name}</CardTitle>
                         <CardDescription>
                          <span className="text-4xl font-bold text-foreground">R{plan.price.toLocaleString('en-ZA')}</span>
                          <span className="text-muted-foreground">/month</span>
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="flex-grow">
                        <ul className="space-y-4">
                          {plan.features.map((feature, i) => (
                            <li key={i} className="flex items-center">
                              <Check className="h-5 w-5 text-accent mr-3" />
                              <span className="text-muted-foreground">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                      <CardFooter>
                          <Button asChild className={cn("w-full font-bold", !plan.popular && "bg-accent text-accent-foreground hover:opacity-90")}>
                            <Link href="/dashboard">{plan.cta}</Link>
                          </Button>
                      </CardFooter>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex" />
            <CarouselNext className="hidden md:flex" />
          </Carousel>
          
          <div className="text-center mt-12">
             <Button asChild size="lg" variant="outline" className="font-bold">
                <Link href="/pricing">View All Plans</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-headline font-bold mb-4">Ready to Build Your Future?</h2>
          <p className="text-lg text-muted-foreground mb-8">Choose a plan that fits your vision and start building with AI today.</p>
          <Button asChild size="lg" className="font-bold shadow-lg shadow-primary/20">
            <Link href="/signup">Sign Up for Free</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
