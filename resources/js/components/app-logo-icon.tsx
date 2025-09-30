import { SharedData } from "@/types";
import { usePage } from "@inertiajs/react";

export default function AppLogoIcon({ className }: { className: string }) {
    const {app: {icon}} = usePage<SharedData>().props;
    return (
       <img src={icon} alt="App Logo" className={className} />
    );
}
