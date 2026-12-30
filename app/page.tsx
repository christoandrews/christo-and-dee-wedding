import fs from "fs";
import path from "path";
import Countdown from "./Countdown";

const FEATURED_BASENAMES = [
  "20240218_151710~2",
  "20220602_165952~3",
  "20240217_103620",
];

function getPhotos() {
  const imagesDir = path.join(process.cwd(), "public", "images");
  if (!fs.existsSync(imagesDir)) {
    return { featured: [] as string[], gallery: [] as string[] };
  }

  const files = fs
    .readdirSync(imagesDir)
    .filter((file) => /\.(jpe?g|png|webp|gif)$/i.test(file));

  const featured: string[] = [];
  for (const base of FEATURED_BASENAMES) {
    const match = files.find(
      (f) => path.parse(f).name.toLowerCase() === base.toLowerCase()
    );
    if (match) featured.push(match);
  }

  const featuredSet = new Set(featured);
  const gallery = files.filter((f) => !featuredSet.has(f));

  return { featured, gallery };
}

export default function Home() {
  const { featured, gallery } = getPhotos();

  return (
    <main className="min-h-screen bg-[#F5F4F2] text-[#2A2C30]">
      {/* Subtle Top Bar */}
      <nav className="sticky top-0 z-50 border-b border-[#E2DFDA] bg-[#F5F4F2]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <span className="font-[family-name:var(--font-playfair)] text-lg tracking-widest text-[#6B1426]">
            C &amp; D
          </span>
          <div className="flex gap-6 text-xs font-medium uppercase tracking-[0.2em] text-[#555860]">
            <a href="#story" className="transition hover:text-[#6B1426]">
              Our Story
            </a>
            <a href="#details" className="transition hover:text-[#6B1426]">
              The Day
            </a>
            <a href="#gallery" className="transition hover:text-[#6B1426]">
              Gallery
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#232529] text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(107,20,38,0.45),_transparent_55%),radial-gradient(circle_at_bottom_left,_rgba(107,20,38,0.28),_transparent_50%)]" />

        <div className="relative mx-auto flex max-w-4xl flex-col items-center px-6 py-24 text-center sm:py-32">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-[#D8B4BC]">
            Save the Date
          </p>

          <h1 className="font-[family-name:var(--font-playfair)] text-5xl font-normal tracking-tight text-white sm:text-7xl">
            Christo <span className="italic text-[#C87D8D]">&amp;</span> Dee
          </h1>

          <div className="my-8 h-px w-20 bg-[#8C2338]" />

          <p className="font-[family-name:var(--font-playfair)] text-xl tracking-wide text-[#E8E6E3] sm:text-2xl">
            Saturday, 10 June 2028
          </p>
          <p className="mt-2 text-sm uppercase tracking-[0.25em] text-[#A9ACB3]">
            The Green Moustache &bull; North Sydney
          </p>

          <Countdown />

          <a
            href="#details"
            className="mt-12 inline-flex items-center rounded-full border border-[#8C2338] bg-[#6B1426] px-8 py-3 text-xs font-semibold uppercase tracking-[0.25em] text-white transition hover:bg-[#82192F]"
          >
            Explore the Details
          </a>
        </div>
      </section>

      {/* Our Story / The Vibe */}
      <section id="story" className="mx-auto max-w-3xl px-6 py-24 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#6B1426]">
          Good Wine, Great Company
        </p>
        <h2 className="mt-3 font-[family-name:var(--font-playfair)] text-3xl text-[#232529] sm:text-4xl">
          We&apos;re Getting Married
        </h2>
        <div className="mx-auto my-6 h-px w-14 bg-[#6B1426]/40" />
        <p className="text-base leading-relaxed text-[#4E5158] sm:text-lg">
          We can&apos;t wait to celebrate with our favourite people. Think
          boutique winery warmth meets a Sydney rooftop oasis—flowing drinks,
          incredible food, live music, and a night full of love and laughter
          high above the city.
        </p>
        <p className="mt-4 text-sm italic text-[#737780]">
          Formal invitation, timings, and RSVP details to follow. For now, lock
          10 June 2028 into your calendar!
        </p>
      </section>

      {/* 3 Featured Hero Photos */}
      {featured.length > 0 && (
        <section className="mx-auto max-w-5xl px-6 pb-20">
          <div className="grid gap-5 sm:grid-cols-3">
            {featured.map((file, idx) => (
              <div
                key={file}
                className="group overflow-hidden rounded-2xl border border-[#DDD9D2] bg-[#EBE9E4] shadow-sm"
              >
                <img
                  src={`/images/${encodeURIComponent(file)}`}
                  alt={`Christo and Dee featured photo ${idx + 1}`}
                  className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Venue & Accommodation Cards */}
      <section id="details" className="bg-[#ECEAE6] py-24">
        <div className="mx-auto max-w-5xl px-6">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#6B1426]">
              Where &amp; When
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-playfair)] text-3xl text-[#232529] sm:text-4xl">
              The Celebration
            </h2>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {/* Venue Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#DDD9D2] bg-white p-8 shadow-sm">
              <div>
                <span className="inline-block rounded-full bg-[#6B1426]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6B1426]">
                  The Venue
                </span>
                <h3 className="mt-4 font-[family-name:var(--font-playfair)] text-2xl text-[#232529]">
                  The Green Moustache
                </h3>
                <p className="mt-1 text-sm font-medium text-[#6B6F76]">
                  Level 10, 100 Miller Street, North Sydney NSW 2060
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#4E5158]">
                  An exclusive rooftop garden oasis in the sky. Enter via the
                  private floral lifts on the corner of Pacific Highway and
                  Miller Street, opening up to glass walls, fairy lights, and
                  lush greenery.
                </p>
              </div>
              <div className="mt-6 border-t border-[#F0EEEA] pt-4">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=The+Green+Moustache+100+Miller+St+North+Sydney"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6B1426] hover:underline"
                >
                  View on Google Maps &rarr;
                </a>
              </div>
            </div>

            {/* Stay Card */}
            <div
              id="stay"
              className="flex flex-col justify-between rounded-2xl border border-[#DDD9D2] bg-white p-8 shadow-sm"
            >
              <div>
                <span className="inline-block rounded-full bg-[#2A2C30]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2A2C30]">
                  Accommodation
                </span>
                <h3 className="mt-4 font-[family-name:var(--font-playfair)] text-2xl text-[#232529]">
                  Vibe Hotel North Sydney
                </h3>
                <p className="mt-1 text-sm font-medium text-[#6B6F76]">
                  171 Pacific Highway, North Sydney NSW 2060
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#4E5158]">
                  Located right next door to The Green Moustache so you can
                  stroll straight back after the last song. Moments from
                  Victoria Cross Metro and North Sydney Station.
                </p>
              </div>
              <div className="mt-6 border-t border-[#F0EEEA] pt-4">
                <a
                  href="https://vibehotels.com/hotel/north-sydney/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6B1426] hover:underline"
                >
                  Explore Vibe Hotel &rarr;
                </a>
              </div>
            </div>
          </div>

          {/* Palette & Vibe Strip */}
          <div className="mt-8 rounded-2xl border border-[#DDD9D2] bg-[#232529] p-8 text-center text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#D8B4BC]">
              The Aesthetic
            </p>
            <h3 className="mt-2 font-[family-name:var(--font-playfair)] text-2xl">
              Burgundy &amp; Charcoal Grey
            </h3>
            <p className="mx-auto mt-2 max-w-xl text-sm text-[#B8BCC4]">
              Dress to celebrate—smart cocktail / lounge suit vibes. Full dress
              code and weekend itinerary will be shared with your formal
              invitation.
            </p>
            <div className="mt-5 flex items-center justify-center gap-3">
              <span
                className="h-7 w-7 rounded-full border border-white/20 bg-[#6B1426]"
                title="Deep Burgundy"
              />
              <span
                className="h-7 w-7 rounded-full border border-white/20 bg-[#8C2338]"
                title="Wine"
              />
              <span
                className="h-7 w-7 rounded-full border border-white/20 bg-[#3A3D45]"
                title="Charcoal Grey"
              />
              <span
                className="h-7 w-7 rounded-full border border-white/20 bg-[#9EA2AA]"
                title="Warm Slate"
              />
              <span
                className="h-7 w-7 rounded-full border border-white/20 bg-[#F5F4F2]"
                title="Alabaster"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      {gallery.length > 0 && (
        <section id="gallery" className="mx-auto max-w-5xl px-6 py-24">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#6B1426]">
              Moments Together
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-playfair)] text-3xl text-[#232529] sm:text-4xl">
              Our Gallery
            </h2>
            <div className="mx-auto my-6 h-px w-14 bg-[#6B1426]/40" />
          </div>

          <div className="mt-10 columns-2 gap-4 space-y-4 sm:columns-3">
            {gallery.map((file, idx) => (
              <div
                key={file}
                className="break-inside-avoid overflow-hidden rounded-2xl border border-[#DDD9D2] bg-[#EBE9E4] shadow-sm"
              >
                <img
                  src={`/images/${encodeURIComponent(file)}`}
                  alt={`Christo and Dee memory ${idx + 1}`}
                  loading="lazy"
                  className="w-full object-cover transition duration-500 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="bg-[#1C1E21] py-12 text-center text-[#9EA2AA]">
        <p className="font-[family-name:var(--font-playfair)] text-xl tracking-widest text-white">
          CA + DW
        </p>
        <p className="mt-2 text-xs uppercase tracking-[0.25em]">
          10 June 2028 &bull; North Sydney
        </p>
        <p className="mt-6 text-xs">
          Questions? Email us at{" "}
          <a
            href="mailto:christoanddee@gmail.com"
            className="text-[#D8B4BC] hover:underline"
          >
            christoanddee@gmail.com
          </a>
        </p>
      </footer>
    </main>
  );
}