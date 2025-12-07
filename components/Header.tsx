import Link from "next/link";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Header() {
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-16 items-center justify-between px-4 md:px-6">
                <Link href="/" className="flex items-center gap-2">
                    <span className="text-xl font-bold font-heading text-primary tracking-tight">
                        Cool<span className="text-secondary">Air</span>
                    </span>
                </Link>
                <Button asChild className="rounded-full font-bold shadow-lg shadow-primary/20" size="sm">
                    <a href="tel:555-0123">
                        <Phone className="mr-2 h-4 w-4" />
                        Call Now
                    </a>
                </Button>
            </div>
        </header>
    );
}
