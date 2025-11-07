import Link from 'next/link';
import { pricingPlans } from '@/lib/constants';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function PricingPage() {
  return (
    <div className="container mx-auto max-w-7xl py-12 px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-headline font-bold tracking-tighter">
          Find the Perfect Plan
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Start for free, then upgrade to a plan that fits your needs. All prices in ZAR.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {pricingPlans.map((plan) => (
          <Card
            key={plan.name}
            className={cn(
              "flex flex-col transition-all duration-300",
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
                {/* In a real app, this would redirect to PayPal. Here we simulate success. */}
                <Link href="/dashboard">{plan.cta}</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
