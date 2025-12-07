import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Star } from "lucide-react";

export function Hero() {
    return (
        <section className="relative overflow-hidden bg-accent py-12 md:py-24 lg:py-32">
            <div className="container px-4 md:px-6">
                <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
                    <div className="flex flex-col justify-center space-y-8">
                        <div className="space-y-4">
                            <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl xl:text-6xl/none text-secondary font-heading">
                                AC Broken? <br className="hidden sm:inline" />
                                We’ll Fix It Today—<span className="text-primary">Or It’s Free.</span>
                            </h1>
                            <p className="max-w-[600px] text-muted-foreground md:text-xl">
                                24/7 Emergency Repair in [City Name]. Fast, reliable, and licensed.
                            </p>
                        </div>
                        <div className="flex items-center gap-4 text-sm font-medium">
                            <div className="flex -space-x-2">
                                {[1, 2, 3, 4].map((i) => (
                                    <div key={i} className="h-8 w-8 rounded-full border-2 border-background bg-gray-200" />
                                ))}
                                <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-background bg-secondary text-[10px] text-white">
                                    +500
                                </div>
                            </div>
                            <div className="flex items-center gap-1">
                                <div className="flex text-yellow-500">
                                    <Star className="h-4 w-4 fill-current" />
                                    <Star className="h-4 w-4 fill-current" />
                                    <Star className="h-4 w-4 fill-current" />
                                    <Star className="h-4 w-4 fill-current" />
                                    <Star className="h-4 w-4 fill-current" />
                                </div>
                                <span className="text-muted-foreground">500+ 5-Star Reviews</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col items-center justify-center">
                        <Card className="w-full max-w-md shadow-2xl border-primary/10 relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary" />
                            <CardHeader className="space-y-1 text-center pb-4">
                                <CardTitle className="text-2xl font-bold text-secondary">Get $50 Off Your First Repair</CardTitle>
                                <CardDescription>
                                    Limited time offer. Book your diagnostic now.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Full Name</Label>
                                    <Input id="name" placeholder="John Doe" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="phone">Phone Number</Label>
                                    <Input id="phone" type="tel" placeholder="(555) 000-0000" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="issue">What's the issue?</Label>
                                    <Input id="issue" placeholder="e.g. Blowing hot air..." />
                                </div>
                                <Button className="w-full text-lg font-bold h-12 shadow-md shadow-primary/20" size="lg">
                                    Get Instant Relief
                                </Button>
                                <p className="text-xs text-center text-muted-foreground pt-2">
                                    No spam. We only use your number to coordinate repair.
                                </p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>

            {/* Decorative background elements */}
            <div className="absolute top-0 right-0 -z-10 h-[600px] w-[600px] rounded-full bg-primary/5 blur-3xl" />
            <div className="absolute bottom-0 left-0 -z-10 h-[400px] w-[400px] rounded-full bg-blue-200/20 blur-3xl" />
        </section>
    );
}
