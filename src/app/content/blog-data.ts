export const blogTheme = {
  title: "The Sweet Side of Life",
  description:
    "Stories, flavours, memories and little moments that make life sweeter.",
};

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  content: string[];
  coverImage?: string;
}

const fallbackCoverImages = [
  "/blog/b1.webp",
  "/blog/b2.webp",
  "/blog/b3.webp",
  "/blog/b4.webp",
];

const blogPostEntries: BlogPost[] = [
  {
    slug: "the-little-happiness-called-ice-cream",
    title: "The Little Happiness Called Ice Cream",
    category: "Sweet Moments",
    excerpt:
      "Happiness doesn't always need a big reason. Sometimes, it's just a scoop of your favourite ice cream on an ordinary day. From the first taste to the last bite, ice cream has a beautiful way of turning simple moments into unforgettable memories.",
    content: [
      "Happiness does not always arrive with a big announcement. Sometimes it is found in a familiar flavour, a quiet afternoon and a scoop of ice cream enjoyed just because the moment feels right. A small treat can turn an ordinary day into one worth remembering.",
      "There is a little ritual in choosing a flavour, taking the first bite and letting the day slow down for a while. Maybe it brings back a childhood memory, or maybe it is simply a new favourite. Either way, the pleasure is in taking time to enjoy it.",
      "That is the little happiness of ice cream: it makes room for simple joys. Share a scoop with someone you love or keep it all to yourself. The best moment is the one you let yourself savour.",
    ],
  },
  {
    slug: "summer-in-india-one-scoop-at-a-time",
    title: "Summer in India, One Scoop at a Time",
    category: "Sweet Moments",
    excerpt:
      "Indian summers bring sunshine, holidays and the irresistible craving for something cold. Whether it's a refreshing fruit flavour or a rich chocolate treat, ice cream makes those warm afternoons a little more enjoyable.",
    content: [
      "Summer in India has its own rhythm: bright mornings, long afternoons and the search for something refreshing when the day gets warm. It is also the season for holidays, family visits and spontaneous stops for a favourite treat.",
      "A scoop of ice cream brings a welcome pause. Fruit flavours can feel bright and refreshing, while chocolate and other rich favourites offer a comforting indulgence. There is no single right choice; the best one is the flavour you are in the mood for.",
      "Whether you enjoy it after a day out or as a small break at home, a cold dessert can make a summer afternoon feel a little sweeter. Pick a flavour, find a shady spot and enjoy the moment before the day moves on.",
    ],
  },
  {
    slug: "a-taste-of-childhood",
    title: "A Taste of Childhood: Why Ice Cream Memories Last Forever",
    category: "Sweet Moments",
    excerpt:
      "Remember running towards the ice cream cart after hearing its familiar bell? Some memories are connected to flavours we never forget. Ice cream has always been more than a dessert; it's a little piece of childhood that stays with us.",
    content: [
      "For many of us, the sound of an ice cream cart is part of growing up. It meant a quick dash outside, a few coins in hand and the excitement of choosing a treat. Even years later, remembering that moment can bring back the feeling of a carefree afternoon.",
      "Flavours have a way of holding memories. A familiar taste can take us back to a family outing, a school holiday or a special treat shared with someone close. The details may fade, but the feeling often stays.",
      "That is why a scoop can be more than dessert. It can be a small connection to the people and places that shaped us. And when we share a favourite flavour with someone new, we get to make another memory of our own.",
    ],
  },
  {
    slug: "ice-cream-is-better-together",
    title: "The More, The Merrier: Ice Cream Is Better Together",
    category: "Sweet Moments",
    excerpt:
      "Some things are simply better when shared. A family dessert night, a quick catch-up with friends or a spontaneous evening outing becomes more special with ice cream. Because the sweetest memories are often made together.",
    content: [
      "Some of the best plans are the simplest ones: meeting a friend after a busy day, sitting down with family after dinner or deciding on a spontaneous evening outing. Add a favourite dessert and an ordinary get-together has a reason to linger.",
      "Sharing ice cream makes choosing part of the fun. Everyone can pick a familiar flavour, try something new or offer someone else a taste. The conversation usually lasts longer than the dessert, which is exactly the point.",
      "The sweetest memories are often made in these unplanned moments. There does not need to be a celebration on the calendar. Sometimes being together is reason enough to make time for a scoop.",
    ],
  },
  {
    slug: "when-traditional-meets-trendy",
    title: "When Traditional Meets Trendy: The New Era of Desserts",
    category: "Flavour Stories",
    excerpt:
      "The dessert world is constantly evolving. Traditional ingredients are finding their way into exciting new creations, bringing together familiar tastes and modern presentation. Think crunchy kunafa, creamy pistachio and indulgent brownie combinations.",
    content: [
      "Desserts are always finding new ways to surprise us. Familiar ingredients can feel completely different when they meet a new texture, a different presentation or an unexpected pairing. The result can be both comforting and exciting.",
      "Think about the contrast between a crisp bite and a smooth, creamy one, or the way a much-loved traditional flavour can bring character to a modern dessert. Combinations such as pistachio with chocolate or crunchy pastry with a cool dessert show how much room there is to experiment.",
      "The fun is not in choosing between tradition and trend. It is in enjoying how they can come together. Whether you prefer a classic flavour or are ready to try something new, every dessert can be its own little discovery.",
    ],
  },
  {
    slug: "mango-magic",
    title: "Mango Magic: Celebrating India's Favourite Summer Fruit",
    category: "Flavour Stories",
    excerpt:
      "There is something special about the arrival of mango season. Its natural sweetness, vibrant colour and juicy flavour make it a favourite dessert ingredient. Mango ice cream brings together the nostalgia of summer and the joy of a refreshing treat.",
    content: [
      "The arrival of mango season is hard to miss. The fruit's bright colour, juicy sweetness and unmistakable aroma make it a favourite in kitchens and dessert menus alike. For many people, it is also a sign that summer has truly arrived.",
      "Mango works beautifully in a chilled dessert because its fruity character can take centre stage. A mango scoop feels refreshing on a warm day and brings back memories of summer treats enjoyed at home or with family.",
      "There are plenty of ways to enjoy the season, but a mango dessert is a lovely place to start. Take a moment to savour the flavour while it is here, and let a simple scoop bring a little sunshine to your day.",
    ],
  },
  {
    slug: "for-the-love-of-chocolate",
    title: "For the Love of Chocolate: A Flavour That Never Gets Old",
    category: "Flavour Stories",
    excerpt:
      "From smooth chocolate scoops to crunchy chocolate-chip combinations, this flavour has a special place in every dessert lover's heart. Rich, comforting and endlessly versatile, chocolate proves that some classics never go out of style.",
    content: [
      "Chocolate has a way of feeling familiar and special at the same time. Its deep, comforting flavour works on its own, pairs easily with other favourites and suits everything from a simple scoop to a more elaborate dessert.",
      "Some people love it smooth and rich; others look for the extra crunch of chocolate chips or a contrast with another flavour. That flexibility is part of its appeal. There is always another combination to try without losing the character that makes chocolate a classic.",
      "Trends come and go, but a favourite chocolate dessert never needs an occasion. Whether it is your first choice or the flavour you return to after trying something new, there is always room for one more chocolate moment.",
    ],
  },
  {
    slug: "the-royal-charm-of-rose-falooda",
    title: "The Royal Charm of Rose Falooda",
    category: "Flavour Stories",
    excerpt:
      "Rose falooda is a celebration of textures and flavours. Fragrant rose syrup, silky vermicelli, chilled milk and creamy ice cream come together in a dessert that feels both refreshing and nostalgic. Every spoonful offers a little taste of tradition.",
    content: [
      "Rose falooda is memorable because every spoonful brings together a different texture. Fragrant rose syrup, soft vermicelli, chilled milk and creamy ice cream create a dessert that is as enjoyable to explore as it is to taste.",
      "Its layers feel both refreshing and nostalgic. The floral sweetness of rose gives the dessert its distinctive character, while the cool, creamy elements balance each bite. It is the kind of treat that invites you to slow down and enjoy it one spoonful at a time.",
      "Whether it reminds you of a familiar summer treat or you are discovering it for the first time, rose falooda is a lovely celebration of flavour and texture. It is a classic that can make an ordinary dessert break feel special.",
    ],
  },
  {
    slug: "discovering-black-currant",
    title: "Beyond the Ordinary: Discovering Black Currant",
    category: "Flavour Stories",
    excerpt:
      "Not every dessert needs to be chocolate or vanilla. Black currant brings a distinctive fruity flavour and beautiful colour to the dessert experience. It's a refreshing choice for those who love exploring something different.",
    content: [
      "When you feel like trying something beyond the usual favourites, black currant is a flavour worth exploring. Its fruity character and deep colour make it stand out, offering a different kind of dessert experience from chocolate or vanilla.",
      "A new flavour can change the pace of a familiar routine. Black currant brings a bright, distinctive note that can feel refreshing on its own or make a fun choice alongside other flavours. It is a small way to make your next dessert outing feel like a discovery.",
      "The best part of exploring flavours is finding one that surprises you. If you usually choose the same scoop, let black currant be your invitation to try something different. You may find a new favourite along the way.",
    ],
  },
  {
    slug: "why-toppings-make-every-scoop-special",
    title: "The Crunch Factor: Why Toppings Make Every Scoop Special",
    category: "Flavour Stories",
    excerpt:
      "Sometimes, the magic is in the little details. Chopped almonds, crunchy pistachios, cashews and chocolate chips can transform a simple scoop into a layered dessert experience. The perfect combination of smoothness and crunch makes every bite interesting.",
    content: [
      "A scoop of ice cream is already a treat, but toppings can make every bite feel different. A little crunch against a smooth, creamy base adds contrast and gives the dessert a more playful texture.",
      "Chopped nuts, chocolate chips and other toppings each bring their own character. You can keep it simple with one favourite or combine a few to create a mix of flavours and textures. The best combination is the one that makes you look forward to the next bite.",
      "Toppings are a reminder that small details can make a familiar dessert feel personal. Try a new pairing the next time you order, or return to the combination you already love. Either way, the crunch is part of the fun.",
    ],
  },
  {
    slug: "from-ingredients-to-indulgence",
    title: "From Ingredients to Indulgence: The Journey of Ice Cream",
    category: "Behind the Scoop",
    excerpt:
      "Every delicious ice cream begins with ingredients that come together to create something special. From selecting flavours to blending ingredients and achieving the right creamy texture, the process brings creativity and food craftsmanship together.",
    content: [
      "A memorable dessert begins with an idea: a flavour to celebrate, a texture to explore or a familiar combination to enjoy in a new way. Turning that idea into a finished treat takes care, creativity and attention to how the ingredients work together.",
      "Flavour and texture both shape the experience. The balance between them helps make each bite enjoyable, whether the result is a simple classic or a more layered dessert. Small choices along the way can change how a flavour comes through.",
      "That journey from ingredients to indulgence is part of what makes dessert-making so interesting. Behind every scoop is the possibility of a new combination, a familiar favourite or a moment someone will want to enjoy again.",
    ],
  },
  {
    slug: "what-makes-ice-cream-so-creamy",
    title: "What Makes Ice Cream So Creamy?",
    category: "Behind the Scoop",
    excerpt:
      "That smooth, velvety texture is an important part of the ice cream experience. The balance of ingredients, freezing process and incorporation of air all contribute to its consistency. It's a fascinating combination of food science and dessert-making.",
    content: [
      "One of the first things people notice about ice cream is its texture. A smooth, velvety scoop feels satisfying from the first taste, and achieving that experience involves more than choosing a flavour.",
      "The ingredients need to work together, and the way the mixture is prepared and frozen affects the finished result. Air incorporated during the process also contributes to the texture. These details show how food science and dessert-making meet in a simple scoop.",
      "Texture is one reason the same flavour can feel so enjoyable in different forms. The next time you have ice cream, notice how it feels as well as how it tastes. There is a lot of care behind that creamy experience.",
    ],
  },
  {
    slug: "the-art-of-creating-a-new-flavour",
    title: "The Art of Creating a New Ice Cream Flavour",
    category: "Behind the Scoop",
    excerpt:
      "Creating a new flavour is all about experimentation. Different ingredients, textures and combinations are explored until they come together beautifully. Sometimes, the most unexpected combinations become everyone's new favourite.",
    content: [
      "A new ice cream flavour often starts with curiosity. What would happen if two familiar ingredients were brought together? Could a contrasting texture make a favourite taste even more interesting? These questions are where experimentation begins.",
      "Creating a balanced combination takes tasting, adjusting and trying again. A flavour needs to be enjoyable on its own, while any added elements should complement it rather than overwhelm it. Sometimes the idea that sounds unexpected becomes the one people remember.",
      "That is the fun of flavour creation: there is always room to explore. Some experiments become new favourites; others teach you what to try next. Either way, every delicious discovery begins with the willingness to imagine a different scoop.",
    ],
  },
  {
    slug: "cone-or-cup",
    title: "Cone or Cup? The Great Ice Cream Debate",
    category: "Behind the Scoop",
    excerpt:
      "Are you team crispy waffle cone or team classic cup? While one gives you that satisfying crunch, the other lets you enjoy every spoonful without distractions. There is no wrong answer when the ice cream is delicious.",
    content: [
      "It is one of dessert's friendliest debates: cone or cup? A waffle cone adds a crisp bite and makes the dessert easy to hold, while a cup keeps the focus on each spoonful and gives toppings plenty of room.",
      "The choice can depend on the moment. Maybe you want the crunch of a cone during a stroll, or perhaps a cup is the perfect companion for a relaxed catch-up. Some days you might even change your mind halfway through the menu.",
      "There is no need to settle the debate for everyone. Choose the way you enjoy most, try the other option next time and remember that a good scoop tastes lovely either way.",
    ],
  },
  {
    slug: "surats-love-affair-with-sweet-treats",
    title: "Surat's Love Affair with Sweet Treats",
    category: "Dessert Culture",
    excerpt:
      "Surat is a city that celebrates food with passion. From traditional sweets to modern dessert experiments, its food culture is full of flavour and creativity. Ice cream naturally finds its place in this love for indulgence, bringing people together one scoop at a time.",
    content: [
      "Surat has a deep appreciation for good food, from traditional favourites to new ideas that bring people together around the table. The city's food culture is full of variety, creativity and a willingness to enjoy something special.",
      "Desserts are part of that story. A familiar sweet can bring back a memory, while a new combination gives friends and family something to talk about. Ice cream fits naturally into these moments, whether it is enjoyed after a meal or as the reason for a quick outing.",
      "Every city has its own way of celebrating flavour. In Surat, that spirit can be found in the joy of sharing a treat and discovering something delicious together. One scoop is a small but lovely part of a much bigger food story.",
    ],
  },
  {
    slug: "every-celebration-deserves-a-scoop",
    title: "Every Celebration Deserves a Scoop of Happiness",
    category: "Dessert Culture",
    excerpt:
      "Birthdays, festivals, family gatherings and little achievements deserve something sweet. Ice cream adds a fun and refreshing touch to celebrations, making dessert time something everyone looks forward to.",
    content: [
      "Some celebrations are planned months ahead; others are as simple as finishing a project or getting everyone together for dinner. Either way, a sweet treat is a cheerful way to mark the moment and give people a reason to gather around.",
      "Ice cream brings a playful, refreshing finish to birthdays, festivals and family get-togethers. With different flavours to choose from, everyone can find something they enjoy, and sharing dessert can become a highlight of the occasion.",
      "You do not have to wait for a big event to celebrate. Small wins and ordinary days deserve a little happiness too. When there is something worth enjoying, make room for a scoop.",
    ],
  },
  {
    slug: "dessert-trends-everyone-is-talking-about",
    title: "The Dessert Trends Everyone Is Talking About",
    category: "Dessert Culture",
    excerpt:
      "Modern desserts are becoming more creative than ever. From loaded brownies and elaborate milkshakes to fusion flavours and visually exciting combinations, dessert lovers are always looking forward to the next big indulgence.",
    content: [
      "Desserts keep changing as people look for new flavours, textures and ways to enjoy a treat. A classic favourite might appear in a new form, or a familiar ingredient might be paired with something unexpected. There is always another idea to try.",
      "Loaded brownies, elaborate milkshakes and colourful combinations show how much room there is to play with presentation and texture. Some people love an over-the-top dessert, while others prefer a simple scoop. The best trend is the one that makes you excited to take a bite.",
      "The next dessert favourite could be a clever new pairing or a fresh take on something you already love. Keep an open mind, follow your curiosity and enjoy finding out what tastes good to you.",
    ],
  },
  {
    slug: "five-occasions-ice-cream-is-always-a-good-idea",
    title: "Five Occasions When Ice Cream Is Always a Good Idea",
    category: "Dessert Culture",
    excerpt:
      "Movie nights, weekend outings, family dinners, celebrations and unexpected cravings: there is always an occasion for ice cream. Sometimes, you don't even need an occasion. A favourite flavour is reason enough.",
    content: [
      "There are plenty of moments when ice cream feels just right. Here are five: a movie night that needs a little treat; a weekend outing with friends; a family dinner that deserves a sweet finish; a birthday or festival worth celebrating; and an unexpected craving that calls for something delicious.",
      "Each occasion has its own mood. You might share a few flavours with the family, pick something refreshing after a day out or choose a familiar favourite while watching a film. There is no rule about what to order or how special the moment needs to be.",
      "And here is a bonus occasion: no occasion at all. Sometimes a scoop is reason enough. Pick a flavour you love and make an ordinary moment a little sweeter.",
    ],
  },
  {
    slug: "eating-with-your-eyes",
    title: "Eating With Your Eyes: The Beauty of a Perfect Dessert",
    category: "Dessert Culture",
    excerpt:
      "Before the first bite, there is always that moment when a dessert catches your eye. Colours, textures, toppings and presentation all contribute to the experience. A beautifully presented dessert makes the anticipation just as enjoyable as the taste.",
    content: [
      "A dessert often begins its work before the first bite. Colour, shape and the way its elements are arranged catch the eye and build anticipation. A creamy scoop beside a crisp topping can look just as inviting as it tastes.",
      "Presentation also gives clues about the experience ahead. You might notice a contrast of textures, a favourite ingredient or a combination you have not tried before. Taking a moment to look can make the first taste feel even more rewarding.",
      "Eating with your eyes is part of enjoying food. Whether a dessert is carefully layered or simply served in your favourite cup, the little details help make the moment memorable. Then comes the best part: taking that first bite.",
    ],
  },
  {
    slug: "life-is-short-make-it-sweeter",
    title: "Life Is Short, Make It a Little Sweeter",
    category: "Sweet Moments",
    excerpt:
      "Life is made up of little experiences that deserve to be enjoyed. A spontaneous dessert outing, trying a new flavour or sharing a scoop with someone special can make an ordinary day memorable. So take a moment, pick your favourite flavour and enjoy the sweeter side of life.",
    content: [
      "Life is made up of small moments: a conversation that runs late, a new flavour you are glad you tried or a spontaneous stop on the way home. They may not seem like much at first, but they are often the moments we remember most fondly.",
      "A dessert can be part of those moments without needing to be the main event. Share a scoop with someone special, choose a flavour you have never tried or return to the one that always makes you happy. Take the time to enjoy it rather than rushing on to the next thing.",
      "Life does not need to be perfect before you make room for a little joy. Find a moment, pick your favourite flavour and let the day be a bit sweeter.",
    ],
  },
];

export const blogPosts: BlogPost[] = blogPostEntries.map((post, index) => ({
  ...post,
  coverImage:
    post.coverImage ?? fallbackCoverImages[index % fallbackCoverImages.length],
}));
