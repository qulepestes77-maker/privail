"use client";

import { useMemo, useState } from 'react';
import { useParams } from 'next/navigation';
import { useDoc, useCollection, useFirestore, useUser, useMemoFirebase } from '@/firebase';
import { doc, collection, query, orderBy, serverTimestamp } from 'firebase/firestore';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import MainHeader from '@/components/main-header';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

interface Article {
  id: string;
  title: string;
  content: string;
  authorName: string;
  createdAt: { toDate: () => Date };
  tags?: string[];
}

interface Comment {
  id: string;
  content: string;
  authorName: string;
  createdAt: { toDate: () => Date };
}

export default function ArticlePage() {
  const firestore = useFirestore();
  const { user } = useUser();
  const params = useParams();
  const articleId = params.articleId as string;
  
  const [newComment, setNewComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const articleRef = useMemoFirebase(() => {
    if (!firestore || !articleId) return null;
    return doc(firestore, 'articles', articleId);
  }, [firestore, articleId]);
  
  const commentsQuery = useMemoFirebase(() => {
    if (!firestore || !articleId) return null;
    return query(collection(firestore, 'articles', articleId, 'comments'), orderBy('createdAt', 'asc'));
  }, [firestore, articleId]);

  const { data: article, isLoading: isArticleLoading } = useDoc<Article>(articleRef);
  const { data: comments, isLoading: areCommentsLoading } = useCollection<Comment>(commentsQuery);

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !firestore || !newComment.trim()) {
      setError('You must be logged in and write a comment to post.');
      return;
    }
    setError(null);
    setIsSubmitting(true);

    const commentsRef = collection(firestore, 'articles', articleId, 'comments');
    const commentData = {
      content: newComment,
      authorId: user.uid,
      authorName: user.displayName || user.email,
      createdAt: serverTimestamp(),
    };

    addDocumentNonBlocking(commentsRef, commentData);
    setNewComment('');
    setIsSubmitting(false);
  };

  if (isArticleLoading) {
    return <div className="flex justify-center items-center min-h-screen">Loading article...</div>;
  }

  if (!article) {
    return <div className="flex justify-center items-center min-h-screen">Article not found.</div>;
  }

  return (
    <div className="flex flex-col min-h-screen">
      <MainHeader />
      <main className="flex-1 py-12 px-4 md:px-6">
        <div className="container mx-auto max-w-3xl">
          <article>
            <header className="mb-8">
              <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">{article.title}</h1>
              <p className="text-muted-foreground mt-2">
                By {article.authorName} on {new Date(article.createdAt?.toDate()).toLocaleDateString()}
              </p>
              <div className="mt-4 flex gap-2">
                {article.tags?.map(tag => (
                  <span key={tag} className="inline-block bg-secondary text-secondary-foreground text-xs font-semibold mr-2 px-2.5 py-0.5 rounded-full">{tag}</span>
                ))}
              </div>
            </header>
            <div className="prose prose-lg dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: article.content.replace(/\n/g, '<br />') }} />
          </article>

          <section className="mt-12">
            <h2 className="text-2xl font-bold mb-6">Comments</h2>
            
            <Card className="mb-8">
              <form onSubmit={handleCommentSubmit}>
                <CardHeader>
                  <Label htmlFor="comment" className="text-lg">Add a Comment</Label>
                </CardHeader>
                <CardContent>
                  <Textarea
                    id="comment"
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Share your thoughts..."
                    required
                    rows={4}
                  />
                </CardContent>
                <CardFooter className="flex justify-between">
                    {error && <p className="text-red-500 text-sm">{error}</p>}
                    <Button type="submit" disabled={isSubmitting}>
                      {isSubmitting ? 'Posting...' : 'Post Comment'}
                    </Button>
                </CardFooter>
              </form>
            </Card>

            <div className="space-y-6">
              {areCommentsLoading && <p>Loading comments...</p>}
              {comments && comments.length > 0 ? (
                comments.map(comment => (
                  <Card key={comment.id}>
                    <CardHeader className="flex flex-row items-center gap-4">
                       <Avatar>
                        <AvatarImage src={`https://api.dicebear.com/8.x/initials/svg?seed=${comment.authorName}`} />
                        <AvatarFallback>{comment.authorName.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold">{comment.authorName}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(comment.createdAt?.toDate()).toLocaleString()}
                        </p>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p>{comment.content}</p>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <p>Be the first to comment!</p>
              )}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
