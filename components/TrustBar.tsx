import { ShieldCheck } from "lucide-react";

export function TrustBar() {
    const brands = ["Carrier", "Trane", "Lennox", "Rheem", "York"];

    return (
        <section className="border-y bg-muted/50 py-8">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
                    <div className="flex items-center gap-2 text-muted-foreground">
                        <ShieldCheck className="h-5 w-5 text-primary" />
                        <span className="font-medium">Licensed, Bonded & Insured</span>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-8 opacity-50 grayscale transition-opacity hover:opacity-100 hover:grayscale-0">
                        {brands.map((brand) => (
                            <span key={brand} className="text-xl font-bold font-heading">
                                {brand}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
