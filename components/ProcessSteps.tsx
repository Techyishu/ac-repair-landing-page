import { Phone, Wrench, Smile } from "lucide-react";

export function ProcessSteps() {
    const steps = [
        {
            icon: Phone,
            title: "1. Book Instantly",
            description: "Call us or fill out the form. We answer 24/7.",
        },
        {
            icon: Wrench,
            title: "2. We Diagnose & Fix",
            description: "Our tech arrives fully stocked to fix it in one visit.",
        },
        {
            icon: Smile,
            title: "3. Relax in Comfort",
            description: "Enjoy your cool home again with our 1-year guarantee.",
        },
    ];

    return (
        <section className="py-16 md:py-24 bg-white">
            <div className="container px-4 md:px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-secondary font-heading">
                        How It Works
                    </h2>
                    <p className="mt-4 text-muted-foreground md:text-lg">
                        Get your AC fixed in 3 simple steps.
                    </p>
                </div>
                <div className="grid gap-8 md:grid-cols-3 relative">
                    {/* Connecting line for desktop */}
                    <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-primary/20 -z-10" />

                    {steps.map((step, index) => (
                        <div key={index} className="flex flex-col items-center text-center">
                            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-accent border-4 border-white shadow-lg mb-6">
                                <step.icon className="h-10 w-10 text-primary" />
                            </div>
                            <h3 className="text-xl font-bold text-secondary mb-2">{step.title}</h3>
                            <p className="text-muted-foreground max-w-xs">{step.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
