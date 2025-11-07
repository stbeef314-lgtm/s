import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AppPreview() {
  return (
    <div className="relative h-full w-full bg-background rounded-md border border-border/50 overflow-hidden p-4 flex flex-col items-center justify-center">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-accent/10 to-background animate-[gradient-x_10s_ease_infinite]"></div>
      </div>
      <div className="relative z-10 text-center">
        <h1 className="text-3xl font-bold font-headline mb-2 text-primary">Welcome to Your App</h1>
        <p className="text-muted-foreground mb-6">This is a live preview of your generated application.</p>
        <Card className="w-full max-w-sm mx-auto bg-secondary/80 backdrop-blur-sm border-white/10">
          <CardHeader>
            <CardTitle className="font-headline">Sample Card</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
             <p className="text-muted-foreground">This is an interactive element in your app.</p>
            <Button>Get Started</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}