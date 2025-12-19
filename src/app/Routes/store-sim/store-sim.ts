import { Component, OnDestroy, HostListener } from '@angular/core';
import { env } from "../../environment"
import { Router } from '@angular/router';
import { ProductCard } from "../../Components/product-card/product-card";
import { createClient } from '@supabase/supabase-js'


interface MouseData {
  time: number; // Timestamp relative to the start of tracking (in milliseconds)
  x: number;    // Mouse X coordinate
  y: number;    // Mouse Y coordinate
}




@Component({
  selector: 'app-store-sim',
  imports: [ProductCard],
  templateUrl: './store-sim.html',
  styleUrl: './store-sim.css',
})
export class StoreSim {
  cartCount = 0
  cartTotal = 0


  // Featured Modal Data
  FeaturedTitle = "";
  FeaturedDesc = "";
  FeaturedAuthor = "";
  FeaturedGenre = "";


  // Mouse Movement data
  isTracking: boolean = false;
  startTime: number = 0;
  trackingData: MouseData[] = [];

  storeItemFeature = [
    {
      "title": "How to Test Negative for Stupid: And Why Washington Never Will",
      "desc": "One of the most distinctive and funny politicians, Senator John Kennedy (the one from Louisiana)—hailed by Politico as “America’s most quotable Senator”—offers his perceptive (and hilarious) takes on the ridiculousness of political life in this scathingly witty takedown of Washington and its elite denizens. How to Test Negative for Stupid offers the Senator’s tongue-in-cheek guidebook through Washington, punctuated by his thoughts on various issues and humorous stories about life from Louisiana politics and inside the Senate.",
      "author": "John Kennedy",
      "genre": "Politics",
      "price": 1150,
      "isbn": "978-1-4028-9462-6",
      "stock": 12,
      "rating": 4.6,
      "coverImage": "https://m.media-amazon.com/images/I/71tbImx2YVL._SL1500_.jpg"
    },
    {
      "title": "Return of the Spider: An Alex Cross Thriller",
      "desc": "Along Came a Spider introduced Detective Alex Cross to readers around the globe and delivered an unsurpassed rivalry: Cross—named the “human superhero” by The New York Times—versus Gary Soneji, who the Lexington-Herald Leader called the “most deliciously wicked character since Hannibal Lecter”. But that wasn’t their first meeting ... \nPolice discover that Soneji kept a murder book, Profiles in Homicidal Genius, detailing his transformation from substitute teacher to hardened serial killer—including clues that imply missteps that Alex Cross may have made a rookie homicide detective.",
      "author": "James Patterson",
      "genre": "Mystery",
      "price": 1250,
      "isbn": "978-1-56849-572-9",
      "stock": 8,
      "rating": 4.3,
      "coverImage": "https://m.media-amazon.com/images/I/81v5FePlVmL._SL1500_.jpg"
    },
    {
      "title": "James Webb Space Telescope 2026 Astronomy Wall Calendar - Images from NASA's Premier Telescope",
      "desc": "Launched on December 25, 2021 after 17 years of development and a $10 billion investment, the James Webb Space Telescope uses 18 gold-coated hexagonal mirrors spanning 21 feet to peer deeper into the cosmos. Webb can detect objects up to 100 times fainter than Hubble, and its discoveries are already changing what we know about the first galaxies, exoplanets, and the building blocks of the universe.",
      "author": "Grant Collier",
      "genre": "Science",
      "price": 750,
      "isbn": "978-0-395-19395-8",
      "stock": 20,
      "rating": 4.8,
      "coverImage": "https://m.media-amazon.com/images/I/81FT8+HM84L._SL1500_.jpg"
    },
    {
      "title": "Hollow (Crown of Hearts and Chaos Book 1)",
      "desc": "Hollow is a dark Romantasy from the bestselling authors of Zodiac Academy, Caroline Peckham and Susanne Valenti. It is a heady cocktail of Summoners, seduction and spirits, set to get your heart racing and feet kicking. There will be a ruinous, black hearted love interest, a rebellious, ruthless FMC, plot twists, cliff hangers, dark humour and a healthy seasoning of make-you-blush spice. It is not for the faint of heart. All those who enter the forest are bound by its terms – will you walk willingly into the dark?",
      "author": "Caroline Peckham",
      "genre": "Fantasy",
      "price": 1500,
      "isbn": "978-0-7432-7356-0",
      "stock": 15,
      "rating": 4.7,
      "coverImage": "https://m.media-amazon.com/images/I/81YsYR7HM4L._SL1500_.jpg"
    },
    {
      "title": "Warhammer 40,000 The Ultimate Guide",
      "desc": "Dive into the vast universe of Warhammer 40,000 and explore miniatures from every faction, captured in all their glory through official photography. Follow key characters throughout the evolution of their models and experience in pinpoint detail the warriors who wage endless war across the ravaged galaxy of the 41st Millennium.",
      "author": "Gavin Thorpe",
      "genre": "Sci-Fi",
      "price": 2000,
      "isbn": "978-1-250-30747-2",
      "stock": 10,
      "rating": 4.8,
      "coverImage": "https://m.media-amazon.com/images/I/91CLcxynvNL._SL1500_.jpg"
    }
  ]

  storeItemScifi = [
    {
      "title": "Warhammer 40,000 The Ultimate Guide",
      "desc": "Dive into the vast universe of Warhammer 40,000 and explore miniatures from every faction, captured in all their glory through official photography. Follow key characters throughout the evolution of their models and experience in pinpoint detail the warriors who wage endless war across the ravaged galaxy of the 41st Millennium.",
      "author": "Gavin Thorpe",
      "genre": "Sci-Fi",
      "price": 2000,
      "isbn": "978-1-250-30747-2",
      "stock": 10,
      "rating": 4.8,
      "coverImage": "https://m.media-amazon.com/images/I/91CLcxynvNL._SL1500_.jpg"
    },
    {
      "title": "Dune",
      "desc": "Set on the desert planet Arrakis, Dune is the story of the boy Paul Atreides, heir to a noble family tasked with ruling an inhospitable world where the only thing of value is the 'spice' melange. A stunning blend of adventure and mysticism, environmentalism and politics.",
      "author": "Frank Herbert",
      "genre": "Sci-Fi",
      "price": 1850,
      "isbn": "978-0-441-17271-9",
      "stock": 25,
      "rating": 4.9,
      "coverImage": "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1555447414i/44767458.jpg"
    },
    {
      "title": "Project Hail Mary",
      "desc": "Ryland Grace is the sole survivor on a desperate, last-chance mission—and if he fails, humanity and the earth itself will perish. Except that right now, he doesn't know that. He can't even remember his own name, let alone the nature of his assignment or how to complete it.",
      "author": "Andy Weir",
      "genre": "Sci-Fi",
      "price": 2100,
      "isbn": "978-0-593-13520-4",
      "stock": 15,
      "rating": 4.9,
      "coverImage": "https://dynamic.indigoimages.ca/v1/books/books/0593135229/1.jpg"
    },
    {
      "title": "Neuromancer",
      "desc": "The Matrix is a world within the world, a global consensus-hallucination, the representation of every byte of data in cyberspace. Case had been the sharpest data-thief in the business, until vengeful former employees crippled his nervous system. But now a new and very mysterious employer recruits him for a last-chance run.",
      "author": "William Gibson",
      "genre": "Cyberpunk",
      "price": 1500,
      "isbn": "978-0-441-56956-0",
      "stock": 8,
      "rating": 4.6,
      "coverImage": "https://m.media-amazon.com/images/I/91Bx5ilP+EL._SL1500_.jpg"
    },
    {
      "title": "The Three-Body Problem",
      "desc": "Set against the backdrop of China's Cultural Revolution, a secret military project sends signals into space to establish contact with aliens. An alien civilization on the brink of destruction captures the signal and plans to invade Earth. Meanwhile, on Earth, different camps start forming, planning to either welcome the superior beings or fight against the invasion.",
      "author": "Cixin Liu",
      "genre": "Sci-Fi",
      "price": 1950,
      "isbn": "978-0-7653-7706-7",
      "stock": 12,
      "rating": 4.5,
      "coverImage": "https://m.media-amazon.com/images/I/919XM42JQlL._SL1500_.jpg"
    },
    {
      "title": "Foundation",
      "desc": "For twelve thousand years the Galactic Empire has ruled supreme. Now it is dying. But only Hari Seldon, creator of the revolutionary science of psychohistory, can see into the future—to a dark age of ignorance, barbarism, and warfare that will last thirty thousand years.",
      "author": "Isaac Asimov",
      "genre": "Sci-Fi",
      "price": 1400,
      "isbn": "978-0-553-29335-7",
      "stock": 30,
      "rating": 4.7,
      "coverImage": "https://m.media-amazon.com/images/I/81LT+V9G4IL.jpg"
    },
    {
      "title": "Snow Crash",
      "desc": "In reality, Hiro Protagonist delivers pizza for Uncle Enzo’s CosoNostra Pizza Inc., but in the Metaverse he’s a warrior prince. Plunging headlong into the enigma of a new computer virus that’s striking down hackers everywhere, he races along the neon-lit streets on a search-and-destroy mission for the shadowy virtual villain threatening to bring about infocalypse.",
      "author": "Neal Stephenson",
      "genre": "Cyberpunk",
      "price": 1650,
      "isbn": "978-0-553-38095-8",
      "stock": 18,
      "rating": 4.4,
      "coverImage": "https://m.media-amazon.com/images/I/81X4R7QhFkL._SL1500_.jpg"
    },
  ]

  storeItemLifestyle = [
    {
      "title": "Atomic Habits",
      "desc": "No matter your goals, Atomic Habits offers a proven framework for improving--every day. James Clear, one of the world's leading experts on habit formation, reveals practical strategies that will teach you exactly how to form good habits, break bad ones, and master the tiny behaviors that lead to remarkable results.",
      "author": "James Clear",
      "genre": "Self-Help",
      "price": 1600,
      "isbn": "978-0-7352-1129-2",
      "stock": 45,
      "rating": 4.9,
      "coverImage": "https://m.media-amazon.com/images/I/81wgcld4wxL._SL1500_.jpg"
    },
    {
      "title": "Ikigai: The Japanese Secret to a Long and Happy Life",
      "desc": "It’s the Japanese word for ‘a reason to live’ or ‘a reason to jump out of bed in the morning’. This book brings you the life-changing tools to uncover your personal ikigai. It will show you how to leave urgency behind, find your purpose, nurture friendships and throw yourself into your passions.",
      "author": "Héctor García",
      "genre": "Lifestyle",
      "price": 1250,
      "isbn": "978-0-14-313072-7",
      "stock": 30,
      "rating": 4.7,
      "coverImage": "https://m.media-amazon.com/images/I/81l3rZK4lnL._SL1500_.jpg"
    },
    {
      "title": "The Psychology of Money",
      "desc": "Doing well with money isn’t necessarily about what you know. It’s about how you behave. And behavior is hard to teach, even to really smart people. Morgan Housel shares 19 short stories exploring the strange ways people think about money and teaches you how to make better sense of one of life’s most important topics.",
      "author": "Morgan Housel",
      "genre": "Finance",
      "price": 1400,
      "isbn": "978-0-85719-768-9",
      "stock": 20,
      "rating": 4.8,
      "coverImage": "https://m.media-amazon.com/images/I/81Dky+tD+pL._SL1500_.jpg"
    },
    {
      "title": "Deep Work: Rules for Focused Success",
      "desc": "Deep work is the ability to focus without distraction on a cognitively demanding task. It's a skill that allows you to master complicated information quickly and produce better results in less time. Deep Work will make you better at what you do and provide the sense of true fulfillment that craftsmanship brings.",
      "author": "Cal Newport",
      "genre": "Productivity",
      "price": 1550,
      "isbn": "978-1-4555-8669-1",
      "stock": 15,
      "rating": 4.6,
      "coverImage": "https://m.media-amazon.com/images/I/91nujEwIpYL._AC_UF1000,1000_QL80_.jpg"
    },
    {
      "title": "The Subtle Art of Not Giving a F*ck",
      "desc": "In this generation-defining self-help guide, a superstar blogger cuts through the crap to show us how to stop trying to be 'positive' all the time so that we can truly become better, happier people. Manson argues, backed by academic research and well-timed poop jokes, that improving our lives hinges not on our ability to turn lemons into lemonade, but on learning to stomach lemons better.",
      "author": "Mark Manson",
      "genre": "Self-Help",
      "price": 1350,
      "isbn": "978-0-06-245771-4",
      "stock": 50,
      "rating": 4.5,
      "coverImage": "https://m.media-amazon.com/images/I/71QKQ9mwV7L._SL1500_.jpg"
    },
    {
      "title": "Think Like a Monk",
      "desc": "Jay Shetty, social media superstar and host of the #1 podcast On Purpose, distills the timeless wisdom he learned as a monk into practical steps anyone can take every day to live a less anxious, more meaningful life.",
      "author": "Jay Shetty",
      "genre": "Spirituality",
      "price": 1450,
      "isbn": "978-1-9821-3448-8",
      "stock": 12,
      "rating": 4.7,
      "coverImage": "https://m.media-amazon.com/images/I/81s6DUyQCZL._SL1500_.jpg"
    }
  ];

  storeItemKids = [
    {
      "title": "Harry Potter and the Sorcerer's Stone",
      "desc": "Harry Potter has never been the star of a sports team, never had a birthday cake, and never had a best friend. All that changes when he receives a mysterious letter inviting him to study at the Hogwarts School of Witchcraft and Wizardry.",
      "author": "J.K. Rowling",
      "genre": "Fantasy / Young Adult",
      "price": 1700,
      "isbn": "978-0-590-35340-3",
      "stock": 40,
      "rating": 5.0,
      "coverImage": "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1598823299i/42844155.jpg"
    },
    {
      "title": "The Cat in the Hat",
      "desc": "A favorite for generations, this iconic beginner book tells the story of Sally and her brother on a rainy day, whose dreary afternoon is suddenly enlivened by the arrival of a tall, striped-hat-wearing cat who knows a lot of tricks.",
      "author": "Dr. Seuss",
      "genre": "Children's Picture Book",
      "price": 950,
      "isbn": "978-0-394-80001-1",
      "stock": 55,
      "rating": 4.6,
      "coverImage": "https://m.media-amazon.com/images/I/81sE-fprQ2L._AC_UF1000,1000_QL80_.jpg"
    },
    {
      "title": "Percy Jackson and the Lightning Thief",
      "desc": "Percy Jackson is about to be kicked out of boarding school... again. And that's the least of his troubles. The Greek gods are real, and they are angry. Zeus's master lightning bolt has been stolen, and Percy is the prime suspect.",
      "author": "Rick Riordan",
      "genre": "Fantasy / Middle Grade",
      "price": 1400,
      "isbn": "978-0-7868-3865-2",
      "stock": 35,
      "rating": 4.9,
      "coverImage": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYHQUoAphOvaKwbT9OEMuk_5JOSynr11uXTw&s"
    },
    {
      "title": "Goodnight Moon",
      "desc": "In a great green room, tucked away in bed, is a little bunny. This gentle, rhyming classic is the perfect lullaby for a little one, as the bunny says goodnight to everything in the cozy room, one by one.",
      "author": "Margaret Wise Brown",
      "genre": "Children's Picture Book",
      "price": 1100,
      "isbn": "978-0-06-077585-8",
      "stock": 60,
      "rating": 4.8,
      "coverImage": "https://m.media-amazon.com/images/I/91WuHblNkEL._AC_UF1000,1000_QL80_.jpg"
    }
  ];

  storeItemMysteryThriller = [
    {
      "title": "The Girl with the Dragon Tattoo",
      "desc": "Forty years ago, Harriet Vanger disappeared from a family gathering on the island owned and inhabited by the powerful Vanger clan. Her body was never found. Mikael Blomkvist, a crusading journalist, is hired to investigate, plunging him into the darkest recesses of the Vanger family's history.",
      "author": "Stieg Larsson",
      "genre": "Thriller",
      "price": 1800,
      "isbn": "978-0-307-26975-1",
      "stock": 22,
      "rating": 4.5,
      "coverImage": "https://m.media-amazon.com/images/I/81ErH6RdLpL._UF1000,1000_QL80_.jpg"
    },
    {
      "title": "Gone Girl",
      "desc": "On the morning of his fifth wedding anniversary, Nick Dunne reports that his beautiful wife, Amy, has disappeared. The media becomes obsessed with the glamorous couple, and under pressure, Nick's own behavior is increasingly questionable. He soon becomes the prime suspect in Amy's disappearance.",
      "author": "Gillian Flynn",
      "genre": "Psychological Thriller",
      "price": 1650,
      "isbn": "978-0-307-58837-1",
      "stock": 14,
      "rating": 4.7,
      "coverImage": "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1554086139i/19288043.jpg"
    },
    {
      "title": "The Da Vinci Code",
      "desc": "While in Paris, Harvard symbologist Robert Langdon is awakened by a frantic phone call. The curator of the Louvre has been murdered, and a trail of cryptic clues leads Langdon and a gifted cryptologist, Sophie Neveu, on a breathless chase through Paris and London, decoding hidden messages in the works of Leonardo Da Vinci.",
      "author": "Dan Brown",
      "genre": "Mystery",
      "price": 1500,
      "isbn": "978-0-385-50420-5",
      "stock": 28,
      "rating": 4.4,
      "coverImage": "https://m.media-amazon.com/images/I/71y4X5150dL.jpg"
    },
    {
      "title": "The Silent Patient",
      "desc": "Alicia Berenson’s life is seemingly perfect until one evening she shoots her husband five times in the face and then never speaks another word. Theo Faber, a psychotherapist, is determined to unravel the mystery of why she did it and get her to talk.",
      "author": "Alex Michaelides",
      "genre": "Psychological Thriller",
      "price": 1750,
      "isbn": "978-1-250-30169-2",
      "stock": 18,
      "rating": 4.6,
      "coverImage": "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1668782119i/40097951.jpg"
    }
  ];


  constructor(private router: Router) { }

  ngOnInit() {
    // this.continue();
    if (localStorage.getItem("key") != env.getSecretKey()) {
      this.router.navigate(["/home"])
    }
  }

  // Info Modal
  continue() {
    document.getElementById("Modal")?.classList.add("hidden")
    document.getElementById("captureIndication")?.classList.remove("hidden")
    document.getElementById("captureIndication")?.classList.add("animate-pulse")

  }

  showinfo() {
    document.getElementById("Modal")?.classList.remove("hidden")

  }


  // End Confirmation Modal

  showModal(id: string){
    document.getElementById(id)?.classList.remove("hidden")
  }
  
  hideModal(id: string){
    document.getElementById(id)?.classList.add("hidden")
  }

  hideConfirm() {
    document.getElementById("confirmModal")?.classList.add("hidden")
  }

  showConfirm() {
    document.getElementById("confirmModal")?.classList.remove("hidden")
  }

  confirm() {
    this.hideConfirm()
    document.getElementById("captureIndication")?.classList.add("hidden")
    this.router.navigate(['/wiki'])
  }


  // Cart
  cartIncrement() {
    this.cartCount += 1
  }

  totalPrice(price: number) {
    this.cartTotal += price
  }


  // Mouse Movement Tracking Related functions
  // Existing @HostListener and tracking methods (startTracking, stopTracking, toggleTracking) are unchanged
  @HostListener('document:mousemove', ['$event'])
  onMouseMove(event: MouseEvent): void {
    if (this.isTracking) {
      const currentTime = performance.now();
      const relativeTime = Math.round(currentTime - this.startTime);

      this.trackingData.push({
        time: relativeTime,
        x: event.clientX,
        y: event.clientY
      });
    }
  }

  toggleTracking(): void {
    if (this.isTracking) {
      this.stopTracking();
    } else {
      this.startTracking();
    }
  }

  startTracking(): void {
    this.trackingData = [];
    this.startTime = performance.now();
    this.isTracking = true;
    console.log('Tracking started.');
  }

  stopTracking(): void {
    this.isTracking = false;
    console.log(`Tracking stopped. Total points: ${this.trackingData.length}`);
  }

  // --- UPDATED Data Management: JSON EXPORT ---

  downloadData(): void {
    if (this.trackingData.length === 0) {
      alert('No data to download.');
      return;
    }

    // 1. Convert the JavaScript array into a JSON string
    //   - JSON.stringify() handles the conversion
    //   - The third argument (2) is optional but formats the JSON with an indent of 2 spaces, making it human-readable.
    const jsonContent = JSON.stringify(this.trackingData, null, 2);

    // 2. Create a Blob with the correct MIME type for JSON
    const blob = new Blob([jsonContent], { type: 'application/json' });
    const url = URL.createObjectURL(blob);

    // 3. Create a temporary download link and trigger the download
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', 'mouse_movement_data.json');

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    console.log('Data downloaded as JSON.');
  }

  async insertDataToSupabase() {
    const data = this.trackingData
    const sessionId = crypto.randomUUID()

    if (data.length === 0) {
      console.error('No data to insert into Supabase.');
      return;
    }
    console.log(`Simulating insertion of ${data.length} records into Supabase for session: ${sessionId}`);

    // Format the data to exactly match the PostgreSQL table column names
    const formattedData = data.map(point => ({
      session_id: sessionId,       // uuid
      time_ms: point.time,         // integer
      x_position: point.x,         // integer
      y_position: point.y,         // integer
      // event_type is intentionally excluded
      simSite: "store-sim"         // additional field to identify the simulation site
    }));

    const supabase = createClient(env.getSupabaseUrl(), env.getSupabaseAnonKey());
    // 4. PRODUCTION CODE USING SUPABASE CLIENT

    const { error } = await supabase
        .from('mouse_movements')
        .insert(formattedData);

    if (error) {
        console.error('Supabase insertion failed:', error);
        this.stopTracking();
        this.clearData();
        
      } else {
        console.log('Supabase insertion successful.');
        this.stopTracking();
        this.clearData();
    }

  }

  clearData(): void {
    this.trackingData = [];
    console.log('Tracking data cleared.');
  }

  ngOnDestroy(): void {
    this.stopTracking();
  }


  displayIndex(index: number) {
    console.log("Index:", index);
  }

  displayFeatureModal(index: number) {
    const data = this.storeItemFeature[index];
    this.FeaturedTitle = data.title;
    this.FeaturedDesc = data.desc;
    this.FeaturedAuthor = data.author;
    this.FeaturedGenre = data.genre;
    document.getElementById("infoModal")?.classList.remove("hidden")
  }

  displayScifiModal(index: number) {
    const data = this.storeItemScifi[index];
    this.FeaturedTitle = data.title;
    this.FeaturedDesc = data.desc;
    this.FeaturedAuthor = data.author;
    this.FeaturedGenre = data.genre;
    document.getElementById("infoModal")?.classList.remove("hidden")
  }

  displayLifestyleModal(index: number) {
    const data = this.storeItemLifestyle[index];
    this.FeaturedTitle = data.title;
    this.FeaturedDesc = data.desc;
    this.FeaturedAuthor = data.author;
    this.FeaturedGenre = data.genre;
    document.getElementById("infoModal")?.classList.remove("hidden")
  }

  displayKidsModal(index: number) {
    const data = this.storeItemKids[index];
    this.FeaturedTitle = data.title;
    this.FeaturedDesc = data.desc;
    this.FeaturedAuthor = data.author;
    this.FeaturedGenre = data.genre;
    document.getElementById("infoModal")?.classList.remove("hidden")
  }


  displayMysteryModal(index: number) {
    const data = this.storeItemMysteryThriller[index];
    this.FeaturedTitle = data.title;
    this.FeaturedDesc = data.desc;
    this.FeaturedAuthor = data.author;
    this.FeaturedGenre = data.genre;
    document.getElementById("infoModal")?.classList.remove("hidden")
  }


  hideinfo() {
    document.getElementById("infoModal")?.classList.add("hidden")
  }

}
