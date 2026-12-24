import { useEffect, useState } from "react";

function Footer() {
    const [device, setDevice] = useState(() => localStorage.getItem("deviceInfo") || "");

    useEffect(() => {
        const info = navigator.userAgent + " | " + navigator.platform;
        localStorage.setItem("deviceInfo", info);
        setDevice(info);
    }, []);
    
    return (
        <footer className="mt-8 text-center text-sm text-slate-500 transition-color duration-300 dark:text-slate-400">
            <p>© 2026 Бервецький Андрій</p>
            <p className="mt-2 text-xs">{device}</p>
        </footer>
    );
}

export default Footer;