import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";

interface MobileBookBarProps {
  price: number;
  distance: string;
  disabled: boolean;
}

export function MobileBookBar({ price, distance, disabled }: MobileBookBarProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t bg-white/95 px-4 py-3 shadow-[0_-8px_24px_rgb(10_10_10/0.08)] backdrop-blur lg:hidden">
      <div className="mx-auto flex max-w-xl items-center justify-between gap-4">
        <div>
          <p className="text-xs text-muted-foreground">{distance} from</p>
          <p className="font-display text-2xl leading-none text-ink">{formatPrice(price)}</p>
        </div>
        {disabled ? (
          <Button disabled className="h-12 flex-1 rounded-full">
            Sold Out
          </Button>
        ) : (
          <Button asChild className="h-12 flex-1 rounded-full bg-brand text-base font-bold text-white hover:bg-brand-dark">
            <a href="#booking">Book now</a>
          </Button>
        )}
      </div>
    </div>
  );
}
