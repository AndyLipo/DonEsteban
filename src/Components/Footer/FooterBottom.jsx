import React from "react"

const RUTAS = {
    privacidad: "/privacidad",
    descargo: "/descargo",
}

const normalizar = (link) =>
    typeof link === "string"
        ? { label: link, href: RUTAS[link.toLowerCase()] ?? "#" }
        : link

const FooterBottom = ({
    links = [
        { label: "Privacidad", href: "/privacidad" },
        { label: "Descargo", href: "/descargo" },
    ],
    showCopyright = true,
    className = ""
}) => {
    const currentYear = new Date().getFullYear()

    return (
        <div className={`
            flex flex-row 
            justify-center sm:justify-between 
            items-center 
            gap-6 sm:gap-1 md:gap-10
            text-sm text-gray-500   
            border-t border-gray-200
            ${className}
        `}>
            {/* Links de Privacidad y Descargo - siempre en fila */}
            {links.map(normalizar).map((link) => (
                <a
                    key={link.label}
                    href={link.href}
                    className="hover:text-gray-700 transition-colors duration-200 whitespace-nowrap"
                    aria-label={`Ver ${link.label.toLowerCase()}`}
                >
                    {link.label}
                </a>
            ))}

            {/* Copyright - siempre en la misma fila */}
            {showCopyright && (
                <p className="whitespace-nowrap">
                    © {currentYear} — Copyright
                </p>
            )}
        </div>
    )
}

export default FooterBottom