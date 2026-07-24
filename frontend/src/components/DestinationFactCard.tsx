import { useState } from 'react';
import { MapPin, Sparkles } from 'lucide-react';
import { DestinationImage } from '@/components/DestinationImage';
import { cn } from '@/lib/utils';

const DESTINATION_FACTS: Record<string, string[]> = {
  Paris: [
    'The Eiffel Tower grows about 15cm taller in summer as the iron expands in the heat.',
    "Paris has its own summer beach — Paris Plages turns the Seine's banks into a sandy shore every year.",
    'The Louvre is so vast that spending just 30 seconds per artwork would take over two months to see it all.',
    'Nearly every intersection in Paris relies on priority-to-the-right rules — the city has only one stop sign.',
  ],
  Tokyo: [
    "Tokyo's Shinjuku Station is the busiest railway station on Earth, handling over 3.5 million passengers a day.",
    'Tokyo has more Michelin-starred restaurants than any other city in the world.',
    "Tokyo was called Edo until 1868, when it was renamed to mean 'Eastern Capital'.",
    'Vending machines here sell almost anything — hot ramen, fresh eggs, even umbrellas.',
  ],
  Bali: [
    "Bali's 'Day of Silence,' Nyepi, shuts the entire island down for 24 hours — even the airport closes.",
    "The island's centuries-old rice terrace irrigation system, subak, is recognized by UNESCO.",
    'Balinese people traditionally share just four given names, cycling by birth order regardless of gender.',
    "With over 20,000 temples, Bali is nicknamed the 'Island of a Thousand Temples.'",
  ],
  'New York': [
    'The New York Public Library holds enough shelving to stretch 80 miles end to end.',
    'Times Square is named after The New York Times, which moved its headquarters there in 1904.',
    'Grand Central Terminal hides a secret staircase and a tennis court above its main concourse.',
    'Over 800 languages are spoken across New York City — the most linguistically diverse city on Earth.',
  ],
  'Cape Town': [
    'Table Mountain is over 260 million years old — roughly six times older than the Himalayas.',
    "Cape Town's Boulders Beach is home to a colony of African penguins you can walk right up to.",
    'Nearby Cape Point is often mistaken for the southernmost tip of Africa — that title belongs to Cape Agulhas.',
    'Cape Town was the first city outside North America to ever host a TEDx event.',
  ],
};

function randomFact(destination: string): string {
  const facts = DESTINATION_FACTS[destination] ?? [
    'Every destination has a story waiting to be discovered — start planning to find yours.',
  ];
  return facts[Math.floor(Math.random() * facts.length)];
}

interface DestinationFactCardProps {
  destination: string;
  className?: string;
}

export function DestinationFactCard({ destination, className }: DestinationFactCardProps) {
  const [flipped, setFlipped] = useState(false);
  const [fact, setFact] = useState(() => randomFact(destination));

  const handleFlip = () => {
    if (!flipped) setFact(randomFact(destination));
    setFlipped((f) => !f);
  };

  return (
    <button
      type="button"
      onClick={handleFlip}
      className={cn('group block w-full cursor-pointer text-left [perspective:1000px]', className)}
      aria-label={`Show a fun fact about ${destination}`}
    >
      <div
        className="relative h-full w-full transition-transform duration-500 [transform-style:preserve-3d]"
        style={{ transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
      >
        <div className="absolute inset-0 overflow-hidden rounded-lg [backface-visibility:hidden]">
          <DestinationImage query={destination} className="h-full w-full" />
        </div>
        <div
          className="absolute inset-0 flex flex-col justify-center gap-1.5 overflow-hidden rounded-lg bg-gradient-to-br from-primary to-accent p-3 text-white [backface-visibility:hidden]"
          style={{ transform: 'rotateY(180deg)' }}
        >
          <Sparkles className="h-4 w-4 shrink-0 opacity-90" />
          <p className="text-xs leading-snug">{fact}</p>
          <span className="mt-1 flex items-center gap-1 text-[10px] font-medium uppercase tracking-wide opacity-80">
            <MapPin className="h-3 w-3" /> {destination}
          </span>
        </div>
      </div>
    </button>
  );
}
