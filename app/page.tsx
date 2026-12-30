"use client";

import { useEffect, useState } from "react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const WEDDING_DATE = new Date("2028-06-10T15:00:00+10:00").getTime();

export default function Home() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const difference = WEDDING_DATE - now;

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      });
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, []);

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
            <a href="#stay" className="transition hover:text-[#6B1426]">
              Stay
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#232529] text-white">
        {/* Subtle burgundy atmospheric glow */}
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

          {/* Countdown */}
          <div className="mt-12 grid w-full max-w-lg grid-cols-4 gap-3 sm:gap-5">
            {[
              { label: "Days", value: timeLeft ? timeLeft.days : "—" },
              { label: "Hours", value: timeLeft ? timeLeft.hours : "—" },
              { label: "Mins", value: timeLeft ? timeLeft.minutes : "—" },
              { label: "Secs", value: timeLeft ? timeLeft.seconds : "—" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-white/10 bg-white/5 px-2 py-4 backdrop-blur-sm"
              >
                <div className="font-[family-name:var(--font-playfair)] text-2xl font-medium text-white sm:text-4xl">
                  {item.value}
                </div>
                <div className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[#B8BCC4]">
                  {item.label}
                </div>
              </div>
            ))}
          </div>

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

      {/* Photo Gallery Placeholders */}
      <section className="mx-auto max-w-5xl px-6 pb-20">
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { label: "Photo 1 (Hero / Favourite)", aspect: "aspect-[4/5]" },
            { label: "Photo 2 (Wine / Travel)", aspect: "aspect-[4/5]" },
            { label: "Photo 3 (Together)", aspect: "aspect-[4/5]" },
          ].map((slot) => (
            <div
              key={slot.label}
              className={`flex ${slot.aspect} flex-col items-center justify-center rounded-2xl border border-dashed border-[#C9C5BE] bg-[#EBE9E4] p-6 text-center`}
            >
              <span className="font-[family-name:var(--font-playfair)] text-lg text-[#6B1426]">
                {slot.label}
              </span>
              <span className="mt-2 text-xs text-[#6B6F76]">
                Drop your photo into <code>public/images/</code>
              </span>
            </div>
          ))}
        </div>
      </section>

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
              <div className="mt-6 pt-4 border-t border-[#F0EEEA]">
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
              <div className="mt-6 pt-4 border-t border-[#F0EEEA]">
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