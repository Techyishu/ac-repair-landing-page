import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function ReviewMarquee() {
    const reviews = [
        { name: "Sarah M.", text: "Fixed my AC in 2 hours! Lifesavers.", stars: 5 },
        { name: "James D.", text: "Professional, clean, and honest pricing.", stars: 5 },
        { name: "Emily R.", text: "Best HVAC service in the city. Highly recommend.", stars: 5 },
        { name: "Michael B.", text: "Technician was polite and explained everything.", stars: 5 },
        { name: "Jessica T.", text: "Saved me thousands on a replacement.", stars: 5 },
        { name: "David W.", text: "Came out on a Sunday with no extra charge.", stars: 5 },
    ];

    return (
        <section className="py-12 bg-secondary text-secondary-foreground overflow-hidden">
            <div className="container px-4 md:px-6 mb-8 text-center">
                <h2 className="text-2xl font-bold tracking-tighter sm:text-3xl text-white font-heading">
                    Trusted by 500+ Neighbors
                </h2>
            </div>

            <div className="relative flex w-full overflow-hidden">
                <div className="flex animate-marquee whitespace-nowrap gap-6 min-w-full">
                    {[...reviews, ...reviews].map((review, i) => (
                        <Card key={i} className="w-[300px] shrink-0 bg-white/10 border-none text-white">
                            <CardContent className="p-6">
                                <div className="flex gap-1 mb-2 text-yellow-400">
                                    {[...Array(review.stars)].map((_, i) => (
                                        <Star key={i} className="h-4 w-4 fill-current" />
                                    ))}
                                </div>
                                <p className="text-sm font-medium mb-4 whitespace-normal">"{review.text}"</p>
                                <p className="text-xs text-white/60 font-bold">- {review.name}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
