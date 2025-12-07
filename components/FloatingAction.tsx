import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";

export function FloatingAction() {
    return (
        <div className="fixed bottom-4 left-4 right-4 z-50 md:hidden">
            <Button className="w-full h-14 text-lg font-bold shadow-2xl shadow-primary/40 rounded-xl bg-primary hover:bg-primary/90 transition-transform active:scale-95" size="lg">
                <Calendar className="mr-2 h-5 w-5" />
                Book Now
            </Button>
        </div>
    );
}
