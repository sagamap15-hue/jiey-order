import { BalloonSvg, BowSvg, CuteStarSvg, RainbowSvg, SparkleSvg } from './Decorations';

const STEPS = [
  {
    number: '01',
    title: 'Pilih Aplikasi',
    desc: 'Cari & pilih aplikasi serta durasi paket yang kak mau dari daftar pricelist.',
    bg: 'grad-pink-soft',
    icon: 'star',
  },
  {
    number: '02',
    title: 'Masukkan Keranjang',
    desc: 'Klik tombol "+ Keranjang" (untuk Canva Member bisa sekalian centang Designer +Rp 2.000!).',
    bg: 'grad-yellow',
    icon: 'bow',
  },
  {
    number: '03',
    title: 'Checkout WhatsApp',
    desc: 'Buka keranjang, isi nama Twitter/X kalau mau, lalu tekan "Checkout via WhatsApp".',
    bg: 'grad-blue',
    icon: 'balloon',
  },
  {
    number: '04',
    title: 'Bayar & Terima Akun',
    desc: 'Lakukan pembayaran sesuai arahan admin, dan akun premium siap dipakai ✨',
    bg: 'grad-green',
    icon: 'rainbow',
  },
];

function StepDoodle({ icon }: { icon: string }) {
  switch (icon) {
    case 'star':
      return <CuteStarSvg className="w-12 h-12 animate-wiggle" color="#FFE26F" />;
    case 'bow':
      return <BowSvg className="w-14 h-10 animate-float-slow" color="#EF3D8B" />;
    case 'balloon':
      return <BalloonSvg className="w-9 h-12 animate-float-drift" color="#61D0FF" />;
    default:
      return <RainbowSvg className="w-14 h-10 animate-wiggle" />;
  }
}

export function HowToOrder() {
  return (
    <section id="cara-order" className="max-w-6xl mx-auto px-4 sm:px-6 pt-14 sm:pt-16">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 font-hand text-xl sm:text-2xl font-bold text-[#9d174d]">
          <SparkleSvg className="w-5 h-5 animate-twinkle" color="#FFE26F" />
          <span>Super gampang &amp; sat-set!</span>
          <SparkleSvg className="w-5 h-5 animate-twinkle [animation-delay:0.7s]" color="#61D0FF" />
        </div>
        <h2 className="font-display text-3xl sm:text-4xl title-glitter-sm mt-1">
          Cara Order
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {STEPS.map((step) => (
          <div
            key={step.number}
            className="bg-white/95 sticker-card p-5 flex flex-col items-center text-center transition-transform duration-200 hover:-translate-y-1.5"
          >
            <div
              className={`${step.bg} w-full h-24 rounded-2xl border-2 border-[#3a2540] flex items-center justify-center relative mb-4`}
            >
              <span className="absolute top-2 left-3 font-display text-lg text-[#3a2540]/75 tabular-nums">
                {step.number}
              </span>
              <StepDoodle icon={step.icon} />
            </div>

            <h3 className="font-display text-lg text-[#3a2540] mb-1.5">{step.title}</h3>
            <p className="text-sm font-semibold text-[#5b4363] leading-relaxed">
              {step.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
