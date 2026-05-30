import { posts } from "@/data/posts";
import PostCard from "@/components/PostCard";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Carousel from "@/components/Carousel";

export default function Home() {
  const recentPosts = posts.slice(0, 6);

  const carouselItems = [
    {
      title: "NBA Daily",
      description: "Your Source for Basketball News",
      gradient: "from-blue-600 to-purple-600"
    },
    {
      title: "Live Scores",
      description: "Real-Time Game Updates",
      gradient: "from-green-600 to-teal-600"
    },
    {
      title: "Player Stats",
      description: "League Leaders & Analysis",
      gradient: "from-orange-600 to-red-600"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1">
        {/* Hero Carousel */}
        <Carousel items={carouselItems} />

        {/* Recent Posts */}
        <section className="py-16 px-4">
          <div className="container mx-auto">
            <h2 className="text-3xl font-bold mb-8">Latest News</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
