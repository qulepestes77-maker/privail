"use client";

import { useMemo } from 'react';
import Link from 'next/link';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import MainHeader from '@/components/main-header';
import { Button } from '@/components/ui/button';

interface Article {
  id: string;
  title: string;
  authorName: string;
  createdAt: {
    toDate: () => Date;
  };
  content: string;
}

export default function KnowledgeBasePage() {
  const firestore = useFirestore();
  
  const articlesQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'articles'), orderBy('createdAt', 'desc'));
  }, [firestore]);

  const { data: articles, isLoading, error } = useCollection<Article>(articlesQuery);

  return (
    <div className="flex flex-col min-h-screen">
      <MainHeader />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="container mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold">Knowledge Base</h1>
            <Button asChild>
              <Link href="/knowledge-base/new">Create New Article</Link>
            </Button>
          </div>
          <p className="text-gray-500 dark:text-gray-400 mb-8">
            Browse articles and share your knowledge with the community.
          </p>
          
          {isLoading && <p>Loading articles...</p>}
          {error && <p className="text-red-500">Error loading articles: {error.message}</p>}

          <div className="grid gap-6">
            {articles && articles.map((article) => (
              <Link href={`/knowledge-base/${article.id}`} key={article.id} className="block">
                <Card className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle>{article.title}</CardTitle>
                    <CardDescription>
                      By {article.authorName} on {new Date(article.createdAt?.toDate()).toLocaleDateString()}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="line-clamp-2">{article.content}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
