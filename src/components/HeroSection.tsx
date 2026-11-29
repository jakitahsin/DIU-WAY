import Image from "next/image";
import { CalendarPlus, Search } from "lucide-react";
import { CAMPUS_IMAGES } from "@/lib/constants";
import { DeparturesBoard, type BoardData } from "./DeparturesBoard";
import { ButtonLink } from "./ui/Button";

type Props = {
  dayLabel: string;
  boardNote?: string;
  board: BoardData | null;
  meName: string | null;
  signedIn: boolean;
};

/** Scene hero: the campus photo, the headline on its calm side, today's board beside it. */
export function HeroSection({ dayLabel, boardNote, board, meName, signedIn }: Props) {
  return (
    <section className="px-3 pt-3 sm:px-4">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[20px] bg-navy">
        <Image
          src={CAMPUS_IMAGES.building}
          alt="Daffodil International University permanent campus at Daffodil Smart City, Ashulia"
          fill
          priority
          sizes="(max-width: 1280px) 100vw, 1280px"
          className="object-cover object-[70%_center]"
        />
        {/* Darken only the side the text sits on */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b1a2b]/90 via-[#0b1a2b]/55 to-[#0b1a2b]/10" aria-hidden />

        <div className="relative grid gap-10 px-6 pb-6 pt-14 sm:px-10 sm:pt-20 lg:grid-cols-[1fr_minmax(0,560px)] lg:items-end lg:gap-12 lg:px-14 lg:pb-14 lg:pt-28">
          <div className="max-w-xl self-start lg:self-center lg:pb-16">
            <p className="text-sm text-white/70">Daffodil Smart City, Ashulia</p>
            <h1 className="mt-4 font-display text-[40px] font-semibold leading-[1.04] tracking-[-0.025em] text-white sm:text-6xl lg:text-[68px]">
              Going to DIU?
              <br />
              Let&apos;s Go Together.
            </h1>
            <p className="mt-5 max-w-md text-[17px] leading-7 text-white/80">
              Know who&apos;s heading to campus, when they&apos;re going, and when they&apos;re coming back.
              Coordinate your commute with your friends effortlessly.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/find" size="lg" className="bg-white text-navy hover:bg-white/90 dark:bg-white dark:text-navy">
                <Search className="size-[18px]" strokeWidth={1.5} aria-hidden /> Find Your Friends
              </ButtonLink>
              <ButtonLink href="/my-schedule" size="lg" variant="onPhoto">
                <CalendarPlus className="size-[18px]" strokeWidth={1.5} aria-hidden /> Add My Schedule
              </ButtonLink>
            </div>
          </div>

          <DeparturesBoard
            dayLabel={dayLabel}
            note={boardNote}
            board={board}
            meName={meName}
            signedIn={signedIn}
            className="animate-enter"
          />
        </div>
      </div>
    </section>
  );
}
