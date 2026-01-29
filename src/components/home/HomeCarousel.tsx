import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { tournaments } from "@/data/mockData";
import { Card, CardContent } from "@/components/ui/card";
import { CalendarDays, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import Autoplay from "embla-carousel-autoplay";

export function HomeCarousel() {
  return (
    <div className="w-full relative group">
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        plugins={[
          Autoplay({
            delay: 3000,
          }),
        ]}
        className="w-full"
      >
        <CarouselContent>
          {tournaments.map((tournament) => (
            <CarouselItem key={tournament.id}>
              <div className="p-1">
                <Card className="border-0 bg-transparent shadow-none overflow-hidden relative aspect-video md:aspect-[21/9] rounded-xl">
                  <CardContent className="flex items-center justify-center p-0 h-full w-full relative">
                    <img
                      src={tournament.image}
                      alt={tournament.name}
                      className="object-cover w-full h-full absolute inset-0 transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent" />
                    
                    <div className="absolute bottom-0 left-0 p-6 md:p-10 w-full text-left">
                      <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-2 tracking-tight drop-shadow-md">
                        {tournament.name}
                      </h2>
                      <p className="text-gray-200 text-lg md:text-xl max-w-2xl mb-4 line-clamp-2 drop-shadow-sm">
                        {tournament.description}
                      </p>
                      <div className="flex items-center gap-4 flex-wrap">
                        <div className="flex items-center text-gray-300 text-sm font-medium drop-shadow-sm">
                          <CalendarDays className="mr-2 h-4 w-4" />
                          {new Date(tournament.startDate).toLocaleDateString()} - {new Date(tournament.endDate).toLocaleDateString()}
                        </div>
                        {tournament.location && (
                          <div className="flex items-center text-gray-300 text-sm font-medium border-l border-gray-500 pl-4 drop-shadow-sm">
                            <MapPin className="mr-2 h-4 w-4" />
                            {tournament.location}
                          </div>
                        )}
                        <Link to="/tournaments" className="text-white font-bold hover:underline ml-auto md:ml-0 drop-shadow-sm">
                          View Details &rarr;
                        </Link>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-4 bg-background/50 border-none text-white hover:bg-background/80" />
        <CarouselNext className="right-4 bg-background/50 border-none text-white hover:bg-background/80" />
      </Carousel>
    </div>
  );
}
