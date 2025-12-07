import { CheckCircle2 } from "lucide-react";

export function WhyChooseUs() {
    const features = [
        "Upfront, Flat-Rate Pricing",
        "24/7 Emergency Service",
        "Licensed, Bonded & Insured",
        "Background-Checked Techs",
        "Fully Stocked Trucks",
        "100% Satisfaction Guarantee",
    ];

    return (
        <section className="py-16 md:py-24 bg-secondary text-secondary-foreground">
            <div className="container px-4 md:px-6">
                <div className="grid gap-12 lg:grid-cols-2 items-center">
                    <div className="space-y-6">
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-heading">
                            Why Your Neighbors Trust <span className="text-primary">CoolAir</span>
                        </h2>
                        <p className="text-lg text-gray-400">
                            We don't just fix ACs; we restore your peace of mind. No hidden fees, no waiting around, just honest work.
                        </p>
                        <div className="grid gap-4 sm:grid-cols-2 mt-8">
                            {features.map((feature) => (
                                <div key={feature} className="flex items-center gap-2">
                                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                                    <span className="font-medium">{feature}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="relative h-[400px] rounded-2xl overflow-hidden bg-gray-800 border border-gray-700 shadow-2xl">
                        {/* Placeholder for an image - using a gradient/pattern for now */}
                        <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                            <div className="text-center p-8">
                                <div className="text-6xl font-bold text-primary/20 mb-4">24/7</div>
                                <p className="text-xl font-bold text-white">Always On Call</p>
                                <p className="text-sm text-gray-400 mt-2">Nights, Weekends & Holidays</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
