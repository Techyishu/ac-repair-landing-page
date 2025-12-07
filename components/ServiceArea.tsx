import { MapPin } from "lucide-react";

export function ServiceArea() {
    const cities = [
        "Downtown", "Northside", "West End", "Suburbs", "Valley Region", "Lakefront"
    ];

    return (
        <section className="py-16 md:py-24 bg-white">
            <div className="container px-4 md:px-6">
                <div className="grid gap-12 lg:grid-cols-2 items-center">
                    <div className="space-y-6">
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-secondary font-heading">
                            Serving [City Name] & Surrounding Areas
                        </h2>
                        <p className="text-muted-foreground text-lg">
                            Our trucks are fully stocked and in your neighborhood right now.
                        </p>
                        <div className="grid grid-cols-2 gap-4">
                            {cities.map((city) => (
                                <div key={city} className="flex items-center gap-2 text-secondary font-medium">
                                    <MapPin className="h-4 w-4 text-primary" />
                                    {city}
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="h-[300px] bg-gray-100 rounded-2xl flex items-center justify-center border-2 border-dashed border-gray-300">
                        <p className="text-muted-foreground font-medium">Interactive Map Placeholder</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
