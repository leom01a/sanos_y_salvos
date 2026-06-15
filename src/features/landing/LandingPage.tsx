import { Link } from 'react-router-dom';
import { MapPin, Search, Heart, ChevronRight, Stethoscope } from 'lucide-react';
import { motion } from 'framer-motion';
import { AppFooter } from '@/components/Layout/AppFooter';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.12, duration: 0.5 } }),
};

const PAW_COUNT = 7;

export function LandingPage() {
  return (
    <div className="min-h-screen bg-crema-50 font-sans text-carbon">
      {/* Nav */}
      <nav className="flex items-center justify-between border-b border-crema-200 bg-white px-6 py-4">
        <span className="text-2xl font-extrabold text-terracota-500">Sanos y Salvos 🐾</span>
        <div className="flex gap-3">
          <Link to="/login" className="btn-ghost text-sm">
            Iniciar sesión
          </Link>
          <Link to="/register" className="btn-primary py-2 text-sm">
            Registrarse
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-6 py-20 md:flex-row md:py-28">
        <motion.div
          className="flex-1"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          custom={0}
        >
          <h1 className="mb-5 text-4xl font-extrabold leading-tight text-carbon md:text-5xl">
            Ayudamos a reunir{' '}
            <span className="text-terracota-500">mascotas</span> con sus familias
          </h1>
          <p className="mb-8 text-lg text-gray-600">
            Reporta, busca y conecta con veterinarias en tu zona. Porque cada mascota merece
            volver a casa.
          </p>
          <Link to="/register" className="btn-primary inline-flex text-base">
            Comenzar ahora <ChevronRight size={18} />
          </Link>
        </motion.div>

        <motion.div
          className="flex-1"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="relative flex h-72 items-center justify-center rounded-3xl bg-gradient-to-br from-crema-100 to-terracota-50 p-8 shadow-lg md:h-96">
            {/* Floating dog */}
            <motion.div
              className="h-full w-full"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
                <ellipse cx="200" cy="260" rx="120" ry="20" fill="#e8d5b0" opacity="0.5" />
                {/* Body */}
                <ellipse cx="200" cy="190" rx="60" ry="45" fill="#C8553D" />
                {/* Head */}
                <circle cx="200" cy="135" r="38" fill="#C8553D" />
                {/* Ears */}
                <ellipse cx="172" cy="115" rx="14" ry="20" fill="#a8432e" transform="rotate(-15,172,115)" />
                <ellipse cx="228" cy="115" rx="14" ry="20" fill="#a8432e" transform="rotate(15,228,115)" />
                {/* Eyes */}
                <circle cx="188" cy="130" r="6" fill="white" />
                <circle cx="212" cy="130" r="6" fill="white" />
                <circle cx="190" cy="132" r="3" fill="#2C3E50" />
                <circle cx="214" cy="132" r="3" fill="#2C3E50" />
                {/* Nose */}
                <ellipse cx="200" cy="148" rx="8" ry="5" fill="#2C3E50" />
                {/* Tail */}
                <path d="M255 195 Q290 160 280 130" stroke="#C8553D" strokeWidth="12" fill="none" strokeLinecap="round" />
                {/* Legs */}
                <rect x="165" y="225" width="18" height="35" rx="9" fill="#a8432e" />
                <rect x="195" y="225" width="18" height="35" rx="9" fill="#a8432e" />
                <rect x="220" y="222" width="18" height="32" rx="9" fill="#a8432e" />
                {/* Pulsing heart */}
                <motion.text
                  x="148" y="98" fontSize="30"
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 0.85, repeat: Infinity, ease: 'easeInOut' }}
                  style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                >
                  ❤️
                </motion.text>
                {/* Tag */}
                <circle cx="200" cy="165" r="8" fill="#F4E8C1" stroke="#C8553D" strokeWidth="2" />
              </svg>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Animated paw prints trail */}
      <div className="flex items-center justify-center gap-6 py-2">
        {Array.from({ length: PAW_COUNT }).map((_, i) => (
          <motion.span
            key={i}
            className="text-2xl"
            animate={{ opacity: [0, 0.75, 0], y: [8, 0, -8] }}
            transition={{
              duration: 1.4,
              delay: i * 0.22,
              repeat: Infinity,
              repeatDelay: PAW_COUNT * 0.22,
              ease: 'easeInOut',
            }}
          >
            🐾
          </motion.span>
        ))}
      </div>

      {/* Community banner — scrolling ticker */}
      <section className="overflow-hidden bg-terracota-500 py-5 text-white">
        <motion.div
          className="flex whitespace-nowrap"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
        >
          {[0, 1].map((j) => (
            <div key={j} className="flex shrink-0 items-center gap-16 pr-16 text-base font-bold tracking-wide">
              <span>🐾 Una comunidad creciente de tutores responsables</span>
              <span>🐾 Ayudamos a reunir mascotas con sus familias</span>
              <span>🐾 Reporta · Busca · Conecta</span>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-5xl px-6 py-20">
        <div className="grid gap-8 sm:grid-cols-3">
          {[
            {
              icon: <MapPin size={32} className="text-terracota-500" />,
              title: 'Reporta en segundos',
              desc: 'Marca en el mapa el último lugar donde viste a tu mascota o donde la encontraste.',
            },
            {
              icon: <Search size={32} className="text-terracota-500" />,
              title: 'Visualiza en el mapa',
              desc: 'Explora mascotas perdidas y veterinarias cercanas en tiempo real.',
            },
            {
              icon: <Heart size={32} className="text-terracota-500" />,
              title: 'Recupera a tu mascota',
              desc: 'Conecta con quien la encontró y marca el reencuentro cuando ocurra.',
            },
          ].map(({ icon, title, desc }, i) => (
            <motion.div
              key={title}
              className="card flex flex-col items-center gap-4 text-center"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={i}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-crema-100">
                {icon}
              </div>
              <h3 className="text-lg font-bold">{title}</h3>
              <p className="text-sm text-gray-600">{desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Vet CTA */}
      <section className="bg-verde-50 py-16">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <div className="mb-4 flex justify-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-verde-400">
              <Stethoscope size={28} className="text-white" />
            </div>
          </div>
          <h2 className="mb-3 text-2xl font-extrabold text-carbon">¿Eres veterinaria?</h2>
          <p className="mb-6 text-gray-600">
            Regístrate y aparece en el mapa para ayudar a más familias a recuperar a sus mascotas.
          </p>
          <Link to="/register" className="btn-primary inline-flex">
            Registrar mi veterinaria
          </Link>
        </div>
      </section>

      {/* Chip educativo */}
      <section className="mx-auto max-w-3xl px-6 py-16">
        <div className="card">
          <h2 className="mb-3 text-xl font-bold text-carbon">Sobre el chip de identificación</h2>
          <p className="text-sm leading-relaxed text-gray-600">
            El gobierno de Chile mantiene un Registro Nacional de Animales de Compañía, donde
            pueden inscribirse mascotas con chip RFID. Si encuentras una mascota con chip, cualquier
            veterinaria puede leerlo con un escáner y rastrear a su dueño a través del Registro
            Civil. Esta es una herramienta complementaria a nuestra plataforma, administrada
            íntegramente por el Estado.
          </p>
        </div>
      </section>

      <AppFooter />
    </div>
  );
}
