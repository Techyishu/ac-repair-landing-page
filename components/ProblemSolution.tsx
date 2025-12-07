import { ThermometerSnowflake, Ear, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ProblemSolution() {
    const problems = [
        {
            icon: ThermometerSnowflake,
            problem: "Blowing Hot Air?",
            solution: "We fix refrigerant leaks fast.",
        },
        {
            icon: Ear,
            problem: "Making Weird Noises?",
            solution: "We silence rattles and hums.",
        },
        {
            icon: Zap,
            problem: "High Energy Bills?",
            solution: "We tune up efficiency.",
        },
    ];

    return (
        <section className="py-16 md:py-24 bg-white">
            <div className="container px-4 md:px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-secondary font-heading">
                        What’s Wrong With Your AC?
                    </h2>
                    <p className="mt-4 text-muted-foreground md:text-lg">
                        We diagnose and fix all major issues in one visit.
                    </p>
                </div>
                <div className="grid gap-6 md:grid-cols-3">
                    {problems.map((item, index) => (
                        <Card key={index} className="border-none shadow-lg bg-accent/30 hover:bg-accent/50 transition-colors">
                            <CardHeader className="flex flex-col items-center text-center pb-2">
                                <div className="p-4 rounded-full bg-primary/10 mb-4 text-primary">
                                    <item.icon className="h-8 w-8" />
                                </div>
                                <CardTitle className="text-xl font-bold text-secondary">{item.problem}</CardTitle>
                            </CardHeader>
                            <CardContent className="text-center">
                                <p className="text-lg font-medium text-primary">{item.solution}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
