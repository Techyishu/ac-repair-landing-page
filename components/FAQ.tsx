import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

export function FAQ() {
    const faqs = [
        {
            question: "How quickly can you get here?",
            answer: "We strive for same-day service. For emergencies, we aim to be at your door within 2-4 hours.",
        },
        {
            question: "Do you charge extra for nights and weekends?",
            answer: "Our Emergency Diagnostic fee ($149) applies to after-hours calls, but our repair rates remain flat-rate regardless of the time.",
        },
        {
            question: "Is your work guaranteed?",
            answer: "Yes! We offer a 1-year parts and labor warranty on all repairs. If the same part fails, we replace it for free.",
        },
        {
            question: "What brands do you service?",
            answer: "We service all major brands including Carrier, Trane, Lennox, Rheem, York, Goodman, and more.",
        },
        {
            question: "Do I need a new AC or just a repair?",
            answer: "We always try to repair first. We'll only recommend replacement if the unit is unsafe or the repair cost exceeds 50% of a new unit's value.",
        },
    ];

    return (
        <section className="py-16 md:py-24 bg-accent/30">
            <div className="container px-4 md:px-6 max-w-3xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-secondary font-heading">
                        Frequently Asked Questions
                    </h2>
                </div>
                <Accordion type="single" collapsible className="w-full">
                    {faqs.map((faq, index) => (
                        <AccordionItem key={index} value={`item-${index}`}>
                            <AccordionTrigger className="text-left text-lg font-medium text-secondary">
                                {faq.question}
                            </AccordionTrigger>
                            <AccordionContent className="text-muted-foreground">
                                {faq.answer}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </section>
    );
}
