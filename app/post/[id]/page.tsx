import { posts } from "@/data/posts";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, User, ArrowLeft, Share2 } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export default function PostPage({ params }: { params: { id: string } }) {
  const post = posts.find((p) => p.id === params.id);

  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <article className="container py-12">
          <Link href="/">
            <Button variant="ghost" className="mb-6">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to News
            </Button>
          </Link>

          <div className="max-w-3xl mx-auto">
            <Badge className="mb-4 bg-blue-600">{post.category}</Badge>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-6">{post.title}</h1>
            
            <div className="flex items-center gap-6 text-muted-foreground mb-8">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span>{post.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{new Date(post.date).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>{post.readTime}</span>
              </div>
            </div>

            <div className={`relative h-96 w-full mb-8 rounded-lg overflow-hidden bg-gradient-to-br ${post.gradient}`} />

            <div className="prose prose-lg max-w-none">
              <p className="text-xl text-muted-foreground mb-6">{post.excerpt}</p>
              <p className="mb-4">{post.content}</p>
              <p className="mb-4">
                This game showcased the incredible talent and competitive spirit that makes the NBA so special. 
                Fans were treated to edge-of-the-seat action from start to finish, with momentum swinging back 
                and forth throughout the contest.
              </p>
              <p className="mb-4">
                The performance will undoubtedly be analyzed by experts and fans alike in the coming days, 
                as teams prepare for the next phase of the season. Stay tuned to NBA Daily for more coverage 
                and analysis of all the action.
              </p>
            </div>

            <div className="flex items-center justify-between mt-12 pt-8 border-t">
              <Button variant="outline">
                <Share2 className="mr-2 h-4 w-4" />
                Share Article
              </Button>
              <Link href="/">
                <Button>Read More News</Button>
              </Link>
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
