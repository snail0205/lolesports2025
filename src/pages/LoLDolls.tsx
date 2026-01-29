import { motion } from 'framer-motion';
import { SEO } from '@/components/SEO';
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Heart, Star, Info } from 'lucide-react';

export default function LoLDolls() {
  const dolls = [
    {
      id: 1,
      name: "Tibbers Plush",
      description: "Annie's favorite bear, now in huggable plush form. Perfect for any mid lane mage enthusiast.",
      rating: 4.9,
      image: "/images/TibbersPlush.jpg",
      tags: ["Plush", "Limited Edition"]
    },
    {
      id: 2,
      name: "Teemo Hat & Doll Set",
      description: "Scout ahead with this adorable Teemo doll and matching hat. Mushroom traps not included.",
      rating: 4.8,
      image: "/images/Teemo-Hat-Doll-Set.jpg",
      tags: ["Cosplay", "Set"]
    },
    {
      id: 3,
      name: "Gwen Doll Replica",
      description: "A meticulously crafted replica of Gwen before she came to life. High quality stitching and details.",
      rating: 5.0,
      image: "/images/Gwen-Doll-Replica.jpg",
      tags: ["Collectible", "Premium"]
    },
    {
      id: 4,
      name: "Poro Plush (King Size)",
      description: "Feed it a Poro-Snax! This giant Poro plush is the ultimate comfort companion for watching Worlds.",
      rating: 4.9,
      image: "/images/Poro-Plush.jpg",
      tags: ["Plush", "XL"]
    }
  ];

  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": dolls.map((doll, index) => ({
      "@type": "Product",
      "position": index + 1,
      "name": doll.name,
      "description": doll.description,
      "image": doll.image,
      "review": {
        "@type": "Review",
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": doll.rating,
          "bestRating": "5"
        },
        "author": {
          "@type": "Person",
          "name": "LoL Fan"
        }
      }
    }))
  };

  return (
    <>
      <SEO 
        title="LoL Dolls Showcase & Collector's Guide | Fan Favorites"
        description="Explore our curated showcase of LoL Dolls, Plushies, and Figures. A fan guide to the most beloved League of Legends collectibles and where to find them."
        canonical="/merchandise/lol-dolls"
        schema={schema}
      />
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">LoL Dolls Showcase</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A celebration of the cutest, coolest, and most collectible figures from the Rift. 
            Discover the history and details behind these fan-favorite items.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {dolls.map((doll, index) => (
            <motion.div
              key={doll.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full flex flex-col hover:border-primary/50 transition-colors">
                <div className="aspect-square relative overflow-hidden rounded-t-lg bg-muted">
                  <img 
                    src={doll.image} 
                    alt={doll.name}
                    className="object-cover w-full h-full hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                  <div className="absolute top-2 right-2">
                    <Badge variant="secondary" className="bg-background/80 backdrop-blur-sm">
                      <Star className="w-3 h-3 mr-1 fill-primary text-primary" />
                      {doll.rating}
                    </Badge>
                  </div>
                </div>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-xl mb-1">{doll.name}</CardTitle>
                      <div className="flex gap-2 mb-2">
                        {doll.tags.map(tag => (
                          <Badge key={tag} variant="outline" className="text-xs">{tag}</Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                  <CardDescription className="line-clamp-3">
                    {doll.description}
                  </CardDescription>
                </CardHeader>
                <CardFooter className="mt-auto flex justify-between items-center gap-2">
                  <Button variant="outline" className="w-full gap-2">
                     <Info className="w-4 h-4" /> Collection Details
                  </Button>
                  <Button variant="ghost" size="icon">
                    <Heart className="w-4 h-4" />
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>

        <section className="mt-16 prose dark:prose-invert max-w-none">
          <h2 className="text-3xl font-bold mb-6 text-center">The Art of LoL Collectibles</h2>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="p-6 bg-accent/10 rounded-lg">
              <h3 className="text-xl font-bold mb-3">Community Favorites</h3>
              <p>From the iconic Tibbers to the mischievous Poro, these plushies have captured the hearts of millions of summoners worldwide.</p>
            </div>
            <div className="p-6 bg-accent/10 rounded-lg">
              <h3 className="text-xl font-bold mb-3">Rare Finds</h3>
              <p>Some limited edition LoL dolls, like the Championship series or Anniversary editions, have become highly sought-after treasures.</p>
            </div>
            <div className="p-6 bg-accent/10 rounded-lg">
              <h3 className="text-xl font-bold mb-3">Display Guide</h3>
              <p>Whether it's a desk setup or a dedicated shelf, we share tips on how to display your collection to show your lane pride.</p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
