import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import {
    ArrowRight,
    CheckCircle2,
    ChevronDown,
    Clock3,
    Droplets,
    Truck,
    Gauge,
    ShieldCheck,
    MessageCircle,
    Factory,
    Building2,
    Wrench,
} from 'lucide-react'

import Navbar from '../Navbar/Navbar'
import Footer from '../Footer/Footer'
import GaleriaDesobstrucciones from './GaleriaDesobstrucciones'
// Número de WhatsApp utilizado en el componente original.
const WHATSAPP_NUMBER = '5491136349494'

const whatsappUrl = (message) =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

const trucks = [
    {
        id: 'hidrovac',
        number: '01',
        name: 'Hidrovac',
        subtitle: 'Aspiración de alto vacío e hidrojet de alta presión',
        description:
            'Nuestro camión Hidrovac combina tecnología de aspiración de alto vacío con un sistema de hidrojet de alta presión. Es ideal para trabajos que requieren precisión, seguridad y resultados inmediatos.',
        detail:
            'Este equipo permite extraer, limpiar y desobstruir instalaciones subterráneas y superficiales, reduciendo el riesgo de daños en cañerías, cámaras y estructuras.',
        image: '/public/assets/hidrovac.webp',
        imageAlt: 'Camión desobstructor Hidrovac de Don Esteban',
        applications: [
            'Aspiración de barro, grasas, lodos industriales y aguas servidas.',
            'Desagote de pozos, cámaras, decantadores y trampas de grasa.',
            'Limpieza con hidrojet de alta presión.',
            'Eliminación de sedimentos, incrustaciones y obstrucciones.',
            'Destapaciones profundas y trabajos de alta complejidad.',
            'Limpiezas industriales en espacios de difícil acceso.',
            'Extracciones por succión controlada.',
        ],
        benefits: [
            'Limpia y aspira en simultáneo.',
            'Resultados inmediatos y visibles.',
            'Mayor seguridad operativa.',
            'Ideal para empresas, industrias, comercios y gastronomía.',
            'Ayuda a evitar roturas y costos mayores por reparaciones.',
        ],
    },
    {
        id: 'minivac',
        number: '02',
        name: 'Minivac',
        subtitle: 'Desagote y desobstrucción en simultáneo',
        description:
            'Nuestro camión combinado Minivac está equipado con un sistema de alto vacío y de hidrolavado de alta presión, permitiendo realizar desagote y desobstrucción al mismo tiempo, con máxima eficiencia y rapidez.',
        detail:
            'Es una solución para trabajos exigentes en industrias, comercios, gastronomía, consorcios y obras.',
        image: '/public/assets/minivacP.webp',
        imageAlt: 'Camión desobstructor Minivac de Don Esteban',
        applications: [
            'Desagote de líquidos y lodos.',
            'Limpieza de cámaras sépticas y pozos cloacales.',
            'Limpieza de decantadores, trampas de grasa y depósitos.',
            'Desobstrucción con hidrojet a alta presión.',
            'Eliminación de tapones, grasa solidificada, sedimentos e incrustaciones.',
            'Trabajos que requieren aspiración y limpieza simultáneas.',
        ],
        benefits: [
            'Mayor capacidad de carga y succión.',
            'Alta potencia de hidrolavado para remover obstrucciones complejas.',
            'Resultados profesionales sin roturas.',
            'Optimiza tiempos y reduce interrupciones operativas.',
            'Equipo robusto, confiable y apto para trabajos continuos.',
        ],
    },
    {
        id: 'hidrojet',
        number: '03',
        name: 'Hidrojet',
        subtitle: 'Limpieza profunda de cañerías a alta presión',
        description:
            'Nuestro camión desobstructor con sistema de hidrojet está diseñado para realizar limpiezas profundas y desobstrucciones de cañerías mediante chorros de agua a alta presión.',
        detail:
            'Es el equipo ideal para obstrucciones severas, incrustaciones y mantenimiento preventivo en redes cloacales y pluviales, sin necesidad de romper pisos ni estructuras.',
        image: '/public/assets/hidrojet.webp',
        imageAlt: 'Camión desobstructor Hidrojet de Don Esteban',
        applications: [
            'Desobstrucción de cañerías.',
            'Eliminación de tapones de grasa y sedimentos.',
            'Remoción de raíces, sólidos adheridos e incrustaciones.',
            'Limpieza interna profunda de cañerías.',
            'Mantenimiento preventivo de redes cloacales y pluviales.',
            'Trabajos en comercios, edificios y consorcios.',
        ],
        benefits: [
            'Alta presión para obstrucciones difíciles.',
            'Método hidráulico sin necesidad de romper estructuras.',
            'Resultados rápidos y efectivos.',
            'Acceso a grandes longitudes y diámetros de cañería.',
        ],
    },
]

const faqs = [
    {
        question: '¿Qué diferencia hay entre Hidrovac, Minivac e Hidrojet?',
        answer:
            'El Hidrovac combina aspiración de alto vacío con hidrojet de alta presión. El Minivac permite realizar desagote e hidrolavado simultáneamente. El Hidrojet está especialmente diseñado para limpiar y desobstruir cañerías mediante agua a alta presión.',
    },
    {
        question: '¿En qué trabajos se utilizan estos camiones?',
        answer:
            'Se utilizan en desagotes, limpieza de cámaras y pozos, aspiración de lodos, desobstrucción de cañerías y mantenimiento de redes cloacales y pluviales. El equipo adecuado depende de las características de cada trabajo.',
    },
    {
        question: '¿Trabajan con industrias y comercios?',
        answer:
            'Sí. Los equipos permiten realizar trabajos en industrias, plantas productivas, depósitos, centros logísticos, comercios y establecimientos gastronómicos.',
    },
    {
        question: '¿También realizan trabajos para particulares y consorcios?',
        answer:
            'Sí. Realizamos trabajos relacionados con desagotes, limpieza de cámaras, desobstrucciones y mantenimiento de instalaciones para casas particulares, edificios, countries y consorcios.',
    },
    {
        question: '¿Cómo puedo consultar qué equipo necesito?',
        answer:
            'Podés escribirnos por WhatsApp y contarnos qué problema necesitás resolver. Si es posible, compartinos fotos o videos para que podamos orientarte sobre el servicio adecuado.',
    },
    {
        question: '¿Dónde nos encuentran?',
        answer:
            'Trabajamos en todo el país. Podés escribirnos por WhatsApp, contanos qué necesitás y coordinamos el servicio para tu zona.',
    },
]

function SectionTitle({ eyebrow, title, description }) {
    return (
        <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-sky-700">
                {eyebrow}
            </p>

            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                {title}
            </h2>

            {description && (
                <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
                    {description}
                </p>
            )}
        </div>
    )
}

function TruckSection({ truck, reverse = false }) {
    return (
        <section
            id={truck.id}
            className="scroll-mt-28 px-5 py-16 sm:px-8 sm:py-20"
        >
            <div className="mx-auto max-w-7xl">
                <div
                    className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${reverse ? 'lg:[&>div:first-child]:order-2' : ''
                        }`}
                >
                    {/* Imagen del camión */}
                    <div className="relative">
                        <div className="absolute -inset-3 rounded-3xl bg-sky-400/15 blur-2xl" />

                        <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-xl">
                            <img
                                src={truck.image}
                                alt={truck.imageAlt}
                                width="1000"
                                height="750"
                                loading="lazy"
                                className="h-[300px] w-full object-cover sm:h-[420px]"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

                            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                                <span className="text-sm font-bold uppercase tracking-[0.2em] text-sky-300">
                                    Equipo {truck.number}
                                </span>

                                <h3 className="mt-2 text-3xl font-black text-white sm:text-4xl">
                                    {truck.name}
                                </h3>
                            </div>
                        </div>
                    </div>

                    {/* Información */}
                    <div>
                        <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-sky-700">
                            Camión desobstructor
                        </p>

                        <h2 className="text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
                            {truck.name}
                        </h2>

                        <p className="mt-3 text-lg font-semibold text-sky-700">
                            {truck.subtitle}
                        </p>

                        <p className="mt-5 leading-8 text-slate-600">
                            {truck.description}
                        </p>

                        <p className="mt-3 leading-8 text-slate-600">
                            {truck.detail}
                        </p>

                        <a
                            href={whatsappUrl(
                                `Hola, Don Esteban. Quiero consultar por el servicio con el camión ${truck.name}.`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-7 inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-sky-600 px-6 py-3 font-bold text-white shadow-lg shadow-sky-900/10 transition hover:bg-sky-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2"
                        >
                            <MessageCircle size={20} />
                            Consultar por este equipo
                            <ArrowRight size={18} />
                        </a>
                    </div>
                </div>

                {/* Aplicaciones y beneficios */}
                <div className="mt-12 grid gap-6 lg:grid-cols-2">
                    <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
                        <div className="mb-6 flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
                                <Wrench size={24} />
                            </div>

                            <h3 className="text-xl font-bold text-slate-900">
                                ¿Qué trabajos realizamos?
                            </h3>
                        </div>

                        <ul className="space-y-3">
                            {truck.applications.map((item) => (
                                <li
                                    key={item}
                                    className="flex items-start gap-3 text-sm leading-6 text-slate-600"
                                >
                                    <CheckCircle2
                                        size={19}
                                        className="mt-0.5 shrink-0 text-sky-600"
                                    />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
                        <div className="mb-6 flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
                                <ShieldCheck size={24} />
                            </div>

                            <h3 className="text-xl font-bold text-slate-900">
                                Beneficios del equipo
                            </h3>
                        </div>

                        <ul className="space-y-4">
                            {truck.benefits.map((item) => (
                                <li
                                    key={item}
                                    className="flex items-start gap-3 text-sm leading-6 text-slate-600"
                                >
                                    <CheckCircle2
                                        size={19}
                                        className="mt-0.5 shrink-0 text-sky-600"
                                    />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    )
}

export const Equipamiento = () => {
    const [openFaq, setOpenFaq] = useState(0)

    return (
        <div className="min-h-screen overflow-x-hidden bg-white text-slate-800">
            <Helmet>
                <title>Camiones Hidrovac, Minivac e Hidrojet | Don Esteban</title>

                <meta
                    name="description"
                    content="Conocé los camiones desobstructores Hidrovac, Minivac e Hidrojet de Don Esteban. Equipamiento especializado para desagotes, limpieza y desobstrucción de cañerías."
                />

                <meta name="robots" content="index, follow" />

                <meta
                    property="og:title"
                    content="Camiones y Equipamiento | Don Esteban"
                />

                <meta
                    property="og:description"
                    content="Equipamiento especializado para desagotes, limpieza y desobstrucción de cañerías."
                />

                <meta property="og:type" content="website" />

                <meta
                    property="og:url"
                    content="https://donestebanatmosfericos.com.ar/equipamiento/"
                />

                <link
                    rel="canonical"
                    href="https://donestebanatmosfericos.com.ar/equipamiento/"
                />
            </Helmet>

            <Navbar />

            <main>
                {/* HERO */}
                <section className="relative isolate flex min-h-[620px] items-center overflow-hidden bg-slate-950 pt-28 sm:pt-32">
                    <div className="absolute inset-0 -z-20 bg-gradient-to-br from-slate-950 via-slate-900 to-sky-950" />

                    <div className="absolute -right-20 top-20 -z-10 h-80 w-80 rounded-full bg-sky-500/10 blur-3xl" />

                    <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:px-12 lg:py-24">
                        <div className="max-w-2xl">
                            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-4 py-2 text-sm font-medium text-sky-200">
                                <Truck size={17} />
                                Trabajamos en todo el PAIS
                            </div>

                            <h1 className="text-4xl font-black leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
                                Equipamiento para cada{' '}
                                <span className="text-sky-400">
                                    desafío
                                </span>
                            </h1>

                            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
                                Contamos con camiones desobstructores
                                especializados para realizar desagotes,
                                limpieza profunda y desobstrucción de cañerías.
                                Conocé nuestros equipos Hidrovac, Minivac e
                                Hidrojet.
                            </p>

                            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                                <a
                                    href="#equipos"
                                    className="inline-flex min-h-14 items-center justify-center gap-3 rounded-xl bg-sky-500 px-6 py-4 font-bold text-white shadow-lg shadow-sky-950/30 transition hover:bg-sky-400"
                                >
                                    Conocer los equipos
                                    <ArrowRight size={19} />
                                </a>

                                <a
                                    href={whatsappUrl(
                                        'Hola, Don Esteban. Quiero consultar por sus camiones desobstructores.'
                                    )}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex min-h-14 items-center justify-center gap-3 rounded-xl border border-white/20 px-6 py-4 font-semibold text-white transition hover:bg-white/10"
                                >
                                    <MessageCircle size={20} />
                                    Contactar
                                </a>
                            </div>

                            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-300">
                                <span className="flex items-center gap-2">
                                    <CheckCircle2 size={17} className="text-sky-400" />
                                    Equipamiento especializado
                                </span>

                                <span className="flex items-center gap-2">
                                    <CheckCircle2 size={17} className="text-sky-400" />
                                    Soluciones para distintos trabajos
                                </span>
                            </div>
                        </div>

                        {/* Imagen principal */}
                        <div className="relative mx-auto w-full max-w-xl">
                            <div className="absolute -inset-3 rounded-3xl bg-sky-400/20 blur-2xl" />

                            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-slate-800 shadow-2xl">
                                <img
                                    src="/assets/desob-mini.webp"
                                    alt="Camión desobstructor Hidrovac de Don Esteban"
                                    width="900"
                                    height="1100"
                                    fetchPriority="high"
                                    className="h-[340px] w-full object-cover sm:h-[460px]"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />

                                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                                    <p className="text-sm font-semibold uppercase tracking-widest text-sky-300">
                                        Don Esteban
                                    </p>

                                    <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                                        Tecnología para trabajos exigentes
                                    </h2>

                                    <p className="mt-2 text-sm leading-6 text-slate-200">
                                        Tres equipos especializados para
                                        distintas necesidades de saneamiento.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* PRESENTACIÓN DE EQUIPOS */}
                <section
                    id="equipos"
                    className="scroll-mt-28 bg-slate-50 px-5 py-20 sm:px-8 sm:py-24"
                >
                    <div className="mx-auto max-w-7xl">
                        <SectionTitle
                            eyebrow="Nuestros camiones"
                            title="Tres equipos, distintas soluciones"
                            description="Cada equipo cuenta con características específicas para responder a diferentes necesidades de desagote, limpieza y desobstrucción."
                        />

                        <div className="grid gap-6 md:grid-cols-3">
                            {trucks.map((truck) => (
                                <a
                                    key={truck.id}
                                    href={`#${truck.id}`}
                                    className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-sky-200 hover:shadow-xl"
                                >
                                    <div className="relative overflow-hidden">
                                        <img
                                            src={truck.image}
                                            alt={truck.imageAlt}
                                            width="700"
                                            height="450"
                                            loading="lazy"
                                            className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
                                        />

                                        <span className="absolute left-4 top-4 rounded-full bg-slate-950/80 px-3 py-1.5 text-xs font-bold text-white">
                                            EQUIPO {truck.number}
                                        </span>
                                    </div>

                                    <div className="p-6">
                                        <h3 className="text-2xl font-extrabold text-slate-900">
                                            {truck.name}
                                        </h3>

                                        <p className="mt-3 text-sm leading-6 text-slate-600">
                                            {truck.subtitle}
                                        </p>

                                        <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-sky-700 transition group-hover:gap-3">
                                            Conocer equipo
                                            <ArrowRight size={17} />
                                        </span>
                                    </div>
                                </a>
                            ))}
                        </div>
                    </div>
                </section>

                {/* SECCIONES INDIVIDUALES */}
                {trucks.map((truck, index) => (
                    <TruckSection
                        key={truck.id}
                        truck={truck}
                        reverse={index % 2 !== 0}
                    />
                ))}

                {/* APLICACIONES */}
                <section className="bg-slate-950 px-5 py-20 text-white sm:px-8 sm:py-24">
                    <div className="mx-auto max-w-7xl">
                        <SectionTitle
                            eyebrow="Soluciones para distintos sectores"
                            title="¿A quiénes están dirigidos nuestros servicios?"
                            description="Nuestro equipamiento permite abordar trabajos en diferentes tipos de instalaciones y establecimientos."
                        />

                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                            {[
                                {
                                    icon: Building2,
                                    title: 'Particulares',
                                    description:
                                        'Servicios para viviendas, desagües internos y cámaras.',
                                },
                                {
                                    icon: Building2,
                                    title: 'Consorcios y countries',
                                    description:
                                        'Limpieza de cámaras, redes cloacales y pluviales.',
                                },
                                {
                                    icon: Factory,
                                    title: 'Industrias',
                                    description:
                                        'Aspiración de lodos, limpieza de instalaciones y desobstrucciones.',
                                },
                                {
                                    icon: Wrench,
                                    title: 'Comercios y gastronomía',
                                    description:
                                        'Limpieza de cámaras y trampas de grasa, entre otros trabajos.',
                                },
                            ].map((item) => {
                                const Icon = item.icon

                                return (
                                    <article
                                        key={item.title}
                                        className="rounded-2xl border border-white/10 bg-white/5 p-7 transition hover:bg-white/10"
                                    >
                                        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-500/15 text-sky-400">
                                            <Icon size={28} />
                                        </div>

                                        <h3 className="text-xl font-bold text-white">
                                            {item.title}
                                        </h3>

                                        <p className="mt-3 text-sm leading-7 text-slate-300">
                                            {item.description}
                                        </p>
                                    </article>
                                )
                            })}
                        </div>
                    </div>
                </section>

                {/* MANTENIMIENTO Y SERVICIOS RELACIONADOS */}
                <section className="px-5 py-20 sm:px-8 sm:py-24">
                    <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
                        <div>
                            <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-sky-700">
                                Soluciones especializadas
                            </p>

                            <h2 className="text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
                                Limpieza, desobstrucción y mantenimiento
                            </h2>

                            <p className="mt-5 leading-8 text-slate-600">
                                Los trabajos de saneamiento requieren equipos
                                adecuados para cada situación. Nuestro
                                equipamiento permite realizar tareas de
                                aspiración, limpieza profunda y desobstrucción
                                en instalaciones cloacales y pluviales.
                            </p>

                            <div className="mt-8 space-y-5">
                                <div className="flex items-start gap-4">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
                                        <Droplets size={22} />
                                    </div>

                                    <div>
                                        <h3 className="font-bold text-slate-900">
                                            Limpieza y desagote
                                        </h3>
                                        <p className="mt-1 text-sm leading-6 text-slate-600">
                                            Extracción de líquidos, grasas,
                                            barros y sedimentos.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
                                        <Gauge size={22} />
                                    </div>

                                    <div>
                                        <h3 className="font-bold text-slate-900">
                                            Desobstrucción de cañerías
                                        </h3>
                                        <p className="mt-1 text-sm leading-6 text-slate-600">
                                            Limpieza profunda y eliminación de
                                            obstrucciones mediante hidrojet.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
                                        <Clock3 size={22} />
                                    </div>

                                    <div>
                                        <h3 className="font-bold text-slate-900">
                                            Mantenimiento preventivo
                                        </h3>
                                        <p className="mt-1 text-sm leading-6 text-slate-600">
                                            Trabajos periódicos para ayudar a
                                            prevenir obstrucciones y rebalses.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="relative overflow-hidden rounded-3xl bg-slate-100 shadow-xl">
                            <img
                                src="/public/assets/desobrtuctor.webp"
                                alt="Trabajo de limpieza y desobstrucción de cañerías"
                                width="1000"
                                height="800"
                                loading="lazy"
                                className="h-[350px] w-full object-cover sm:h-[480px]"
                            />
                        </div>
                    </div>
                </section>

                {/* DESTAPACIONES */}
                <section className="px-5 pb-20 sm:px-8 sm:pb-24">
                    <div className="mx-auto max-w-6xl">
                        <div className="relative overflow-hidden rounded-3xl bg-slate-950 px-6 py-10 sm:px-12 sm:py-14">
                            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-sky-500/15 blur-3xl" />

                            <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
                                <div className="max-w-2xl">
                                    <p className="mb-3 text-sm font-bold uppercase tracking-widest text-sky-400">
                                        También estamos para ayudarte
                                    </p>

                                    <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                                        ¿Necesitás una desobtrucción?
                                    </h2>

                                    <p className="mt-4 leading-7 text-slate-300">
                                        Conocé nuestros servicios de
                                        desobstrucciones para resolver
                                        problemas en instalaciones
                                        domiciliarias.
                                    </p>
                                </div>

                                <GaleriaDesobstrucciones />
                            </div>
                        </div>
                    </div>
                </section>

                {/* PREGUNTAS FRECUENTES */}
                <section
                    id="preguntas-frecuentes"
                    className="bg-slate-50 px-5 py-20 sm:px-8 sm:py-24"
                >
                    <div className="mx-auto max-w-3xl">
                        <SectionTitle
                            eyebrow="Preguntas frecuentes"
                            title="Consultas sobre nosotros"
                            description="Conocé más sobre nuestros servicios, nuestros camiones desobstructores y sus aplicaciones."
                        />

                        <div className="space-y-3">
                            {faqs.map((faq, index) => {
                                const isOpen = openFaq === index

                                return (
                                    <article
                                        key={faq.question}
                                        className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
                                    >
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setOpenFaq(
                                                    isOpen ? -1 : index
                                                )
                                            }
                                            className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6 cursor-pointer"
                                            aria-expanded={isOpen}
                                        >
                                            <span className="font-bold text-slate-900">
                                                {faq.question}
                                            </span>

                                            <ChevronDown
                                                size={20}
                                                className={`shrink-0 text-sky-700 transition-transform ${isOpen ? 'rotate-180' : ''
                                                    }`}
                                            />
                                        </button>

                                        {isOpen && (
                                            <div className="px-5 pb-6 sm:px-6">
                                                <p className="leading-7 text-slate-600">
                                                    {faq.answer}
                                                </p>
                                            </div>
                                        )}
                                    </article>
                                )
                            })}
                        </div>
                    </div>
                </section>

                {/* CTA FINAL */}
                <section className="px-5 py-20 sm:px-8 sm:py-24">
                    <div className="mx-auto max-w-5xl rounded-3xl bg-sky-600 px-6 py-12 text-center shadow-xl shadow-sky-900/10 sm:px-12 sm:py-16">
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 text-white">
                            <Truck size={32} />
                        </div>

                        <h2 className="mt-6 text-3xl font-extrabold text-white sm:text-4xl">
                            ¿Necesitás un servicio especializado?
                        </h2>

                        <p className="mx-auto mt-4 max-w-2xl leading-7 text-sky-50">
                            Contanos qué trabajo necesitás realizar.
                            Te ayudaremos a identificar el servicio y el
                            equipamiento adecuado.
                        </p>

                        <a
                            href={whatsappUrl(
                                'Hola, Don Esteban. Quiero consultar por sus servicios con camiones desobstructores.'
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-8 inline-flex min-h-14 items-center justify-center gap-3 rounded-xl bg-white px-7 py-4 font-bold text-sky-800 transition hover:bg-sky-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-sky-600"
                        >
                            <MessageCircle size={21} />
                            Escribir por WhatsApp
                            <ArrowRight size={18} />
                        </a>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    )
}

export default Equipamiento
