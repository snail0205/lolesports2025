import { useParams, Link, Navigate, useNavigate } from 'react-router-dom';
import { mockArticles as articles } from '@/data/mockArticles';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, User, ArrowLeft, Share2 } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

export default function ArticleDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const article = articles.find(a => a.id === id);

  if (!article) {
    return <Navigate to="/404" replace />;
  }

  const handleTagClick = (tag: string) => {
    navigate(`/articles?category=${encodeURIComponent(tag)}`);
  };

  return (
    <>
      <Helmet>
        <title>{article.title} - LOL Esports</title>
        <meta name="description" content={article.summary} />
      </Helmet>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link to="/articles">
            <Button variant="ghost" className="mb-6 pl-0 hover:pl-2 transition-all gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Articles
            </Button>
          </Link>

          <header className="mb-8">
            <div className="flex flex-wrap gap-2 mb-4">
              {article.tags?.map(tag => (
                <Badge 
                  key={tag} 
                  variant="secondary" 
                  className="cursor-pointer hover:bg-secondary/80 transition-colors"
                  onClick={() => handleTagClick(tag)}
                >
                  {tag}
                </Badge>
              ))}
            </div>
            
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 leading-tight">
              {article.title}
            </h1>

            <div className="flex items-center justify-between border-y py-4 text-muted-foreground">
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <User className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-foreground">{article.author}</div>
                    <div className="text-xs">Author</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <Calendar className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-foreground">{article.date}</div>
                    <div className="text-xs">Published</div>
                  </div>
                </div>
              </div>
              
              <Button variant="outline" size="icon" title="Share">
                <Share2 className="w-4 h-4" />
              </Button>
            </div>
          </header>

          <article className="prose dark:prose-invert prose-lg max-w-none">
            <div dangerouslySetInnerHTML={{ __html: article.content }} />
          </article>
          
          <div className="mt-12 pt-8 border-t">
            <h3 className="text-xl font-bold mb-4">Related Articles</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {articles
                .filter(a => a.id !== article.id && a.tags?.some(t => article.tags?.includes(t)))
                .slice(0, 2)
                .map(related => (
                  <Link key={related.id} to={`/articles/${related.id}`} className="block group h-full">
                    <div className="border rounded-lg p-4 transition-colors hover:bg-accent/50 h-full flex flex-col">
                      <h4 className="font-bold group-hover:text-primary transition-colors line-clamp-2 mb-2">{related.title}</h4>
                      <p className="text-sm text-muted-foreground line-clamp-2">{related.summary}</p>
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        </motion.div>
      </div>
    </>
  );
}
