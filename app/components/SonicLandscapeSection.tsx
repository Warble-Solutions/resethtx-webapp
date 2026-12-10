import Image from 'next/image'

const musicGenres = [
  {
    name: 'House & Afro House',
    time: 'Friday & Saturday Late Night',
    width: '90%',
  },
  {
    name: 'R&B & Throwbacks',
    time: 'Sundays',
    width: '75%',
  },
  {
    name: 'Afrobeats, Latin & Reggaeton',
    time: 'Thursdays & Select Nights',
    width: '70%',
  },
  {
    name: 'Open Format & Sunset Sets',
    time: 'Wednesday Patio Hours',
    width: '85%',
  },
]

export default function SonicLandscapeSection() {
  return (
    <section className="py-24 bg-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* LEFT: CONTENT */}
        <div>
          <h2 className="font-heading text-5xl md:text-6xl font-bold uppercase mb-6 leading-none">
            How the Night <br />
            <span className="text-[#D4AF37]">Sounds</span>
          </h2>

          <p className="text-slate-400 text-lg mb-12 leading-relaxed max-w-md">
            Early evenings start out easy on the patio with sunset skyline views and shareable plates at Reset HTX. As the night picks up, Houston DJs take over the booth on our Void sound system with House, R&amp;B, Afrobeats, and Latin sets until 2 AM.
          </p>

          <div className="space-y-8">
            {musicGenres.map((genre, index) => (
              <div key={index} className="group">
                <div className="flex justify-between items-end mb-2 uppercase font-bold tracking-wider text-xs md:text-sm">
                  <span className="text-white">{genre.name}</span>
                  <span className="text-[#D4AF37]">{genre.time}</span>
                </div>
                <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#D4AF37] rounded-full shadow-[0_0_15px_rgba(212,175,55,0.5)] transition-all duration-1000 ease-out group-hover:brightness-125"
                    style={{ width: genre.width }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: IMAGES */}
        <div className="relative h-[400px] md:h-[500px] w-full flex gap-4">
          {/* Image 1: Real RESET DJ Booth & LED Grid */}
          <div className="relative w-3/5 h-full rounded-2xl overflow-hidden border border-white/10 group">
            <Image
              src="/images/venue/reset-dj-booth-led.webp"
              alt="Illuminated RESET DJ booth and LED ceiling at Reset HTX in Midtown Houston"
              fill
              sizes="(max-width: 1024px) 60vw, 30vw"
              className="object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/80 to-transparent" />
          </div>

          {/* Image 2: Real Guest Nightlife Energy */}
          <div className="relative w-2/5 h-[80%] self-center rounded-2xl overflow-hidden border border-white/10 group">
            <Image
              src="/images/dancing.jpeg"
              alt="Guests enjoying late-night music at Reset HTX in Midtown Houston"
              fill
              sizes="(max-width: 1024px) 40vw, 20vw"
              className="object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-[#D4AF37]/10 mix-blend-overlay" />
          </div>
        </div>
      </div>
    </section>
  )
}
