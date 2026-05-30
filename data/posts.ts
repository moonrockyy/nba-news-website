export interface Post {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  category: string;
  image: string;
  gradient: string;
  readTime: string;
}

// Today's date: May 30, 2026
export const posts: Post[] = [
  {
    id: "1",
    title: "Lakers Edge Warriors in Thrilling Western Conference Showdown",
    excerpt: "LeBron James scores 35 points as Lakers hold off late Warriors rally to secure crucial victory in playoff race.",
    content: "In a game that will be remembered for seasons to come, the Los Angeles Lakers pulled off an incredible victory against the Golden State Warriors. LeBron James, showing no signs of slowing down, scored 35 points including clutch free throws down the stretch to secure the win.",
    date: "2026-05-30",
    author: "Michael Thompson",
    category: "Game Recap",
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&h=400&fit=crop",
    gradient: "from-blue-600 to-purple-600",
    readTime: "5 min read"
  },
  {
    id: "2",
    title: "Celtics Continue Dominant Run with Win Over Heat",
    excerpt: "Jayson Tatum posts 32 points and 10 rebounds as Boston extends winning streak to five games.",
    content: "The Boston Celtics are playing their best basketball at the right time. In tonight's victory over the Miami Heat, Jayson Tatum and Jaylen Brown combined for 58 points, showcasing the chemistry that has made them one of the league's most dangerous duos.",
    date: "2026-05-30",
    author: "Sarah Williams",
    category: "Game Recap",
    image: "https://images.unsplash.com/photo-1504450758481-7338eba7524a?w=800&h=400&fit=crop",
    gradient: "from-green-600 to-teal-600",
    readTime: "4 min read"
  },
  {
    id: "3",
    title: "Nuggets Survive Overtime Thriller Against Timberwolves",
    excerpt: "Nikola Jokić records 28th triple-double of season as Denver escapes with 118-115 victory.",
    content: "Denver Nuggets star Nikola Jokić continues to put up historic numbers. In tonight's overtime victory against the Minnesota Timberwolves, Jokić notched his 28th triple-double of the season, moving him closer to the single-season record.",
    date: "2026-05-30",
    author: "David Chen",
    category: "Game Recap",
    image: "https://images.unsplash.com/photo-1519861531473-9200262188bf?w=800&h=400&fit=crop",
    gradient: "from-red-600 to-orange-600",
    readTime: "6 min read"
  },
  {
    id: "4",
    title: "Suns-Mavericks Live: Second Quarter Battle Underway",
    excerpt: "Kevin Durant and Luka Dončić trading baskets in highly anticipated Western Conference matchup.",
    content: "The Phoenix Suns and Dallas Mavericks are locked in an intense battle with the game currently in the second quarter. Kevin Durant has 18 points while Luka Dončić is matching him shot for shot with 16 points in what's shaping up to be a classic shootout.",
    date: "2026-05-30",
    author: "Emily Rodriguez",
    category: "Live Updates",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&h=400&fit=crop",
    gradient: "from-yellow-600 to-amber-600",
    readTime: "3 min read"
  },
  {
    id: "5",
    title: "NBA Announces Enhanced Replay Review System for 2026-27",
    excerpt: "League approves new technology to improve officiating accuracy and reduce game delays.",
    content: "The NBA Board of Governors has approved a new enhanced replay review system that will take effect starting next season. The new system uses AI-powered technology to make quicker and more accurate calls on close plays.",
    date: "2026-05-29",
    author: "James Miller",
    category: "League News",
    image: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800&h=400&fit=crop",
    gradient: "from-indigo-600 to-blue-600",
    readTime: "4 min read"
  },
  {
    id: "6",
    title: "Rising Star Cooper Flagg Named Rookie of the Year Favorite",
    excerpt: "Duke phenom generating buzz as potential top pick in 2026 NBA Draft with scouts comparing him to Scottie Pippen.",
    content: "The 2026 NBA Draft class is shaping up to be special, headlined by Duke's Cooper Flagg. The 6-foot-8 forward has been dominating college basketball and has scouts drawing comparisons to Hall of Famers with his two-way versatility.",
    date: "2026-05-28",
    author: "Chris Anderson",
    category: "Draft News",
    image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800&h=400&fit=crop",
    gradient: "from-pink-600 to-rose-600",
    readTime: "5 min read"
  }
];
