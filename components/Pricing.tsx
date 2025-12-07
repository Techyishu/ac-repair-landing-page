import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";

export function Pricing() {
    const plans = [
        {
            name: "Diagnostic",
            price: "$49",
            description: "We find the problem.",
            features: ["Comprehensive System Check", "Leak Detection", "Written Estimate", "Waived if repair performed"],
        },
        {
            name: "Tune-Up",
            price: "$99",
            description: "Prevent future breakdowns.",
            features: ["21-Point Inspection", "Coil Cleaning", "Filter Replacement", "Efficiency Report"],
            popular: true,
        },
        {
            name: "Emergency",
            price: "$149",
            description: "Immediate 24/7 response.",
            features: ["Priority Dispatch", "Nights & Weekends", "Fully Stocked Truck", "100% Satisfaction Guarantee"],
        },
    ];

    return (
        <section className="py-16 md:py-24 bg-accent/30">
            <div className="container px-4 md:px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-secondary font-heading">
                        Simple, Transparent Pricing
                    </h2>
                    <p className="mt-4 text-muted-foreground md:text-lg">
                        No hidden fees. You know the price before we start.
                    </p>
                </div>
                <div className="grid gap-8 md:grid-cols-3 lg:gap-12">
                    {plans.map((plan) => (
                        <Card key={plan.name} className={`flex flex-col ${plan.popular ? 'border-primary shadow-xl scale-105 relative' : 'border-border'}`}>
                            {plan.popular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-bold">
                                    Most Popular
                                </div>
                            )}
                            <CardHeader>
                                <CardTitle className="text-2xl font-bold text-secondary">{plan.name}</CardTitle>
                                <div className="mt-4 flex items-baseline text-secondary">
                                    <span className="text-4xl font-extrabold tracking-tight">{plan.price}</span>
                                </div>
                                <CardDescription className="text-base">{plan.description}</CardDescription>
                            </CardHeader>
                            <CardContent className="flex-1">
                                <ul className="space-y-3">
                                    {plan.features.map((feature) => (
                                        <li key={feature} className="flex items-start gap-2">
                                            <Check className="h-5 w-5 text-primary shrink-0" />
                                            <span className="text-sm text-muted-foreground">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                            <CardFooter>
                                <Button className={`w-full ${plan.popular ? 'bg-primary hover:bg-primary/90' : 'bg-secondary hover:bg-secondary/90'}`}>
                                    Book {plan.name}
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
