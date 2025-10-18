import type { Product } from '../types';

// This is a MOCK interface representing a simplified Facebook Graph API Post object.
interface FacebookPost {
  id: string;
  message: string;
  attachments: {
    data: {
      subattachments?: {
        data: {
          media: {
            image: {
              src: string;
            };
          };
        }[];
      };
      media?: {
        image: {
          src: string;
        };
      };
    }[];
  };
}

// MOCK DATA: This simulates the data you would get from the Facebook Graph API.
// The parser is designed to read this specific format.
const mockFacebookPosts: FacebookPost[] = [
  {
    id: 'post1',
    message: "Jasmine Pearl Mala Set\n\nAn exquisite hand-knotted pearl mala set featuring luminous freshwater pearls and a stunning kundan pendant. Perfect for weddings and festive occasions, this timeless piece adds a touch of royalty to any ensemble.\n\nPrice: $950.00\n#Necklaces",
    attachments: {
      data: [{
        subattachments: {
          data: [
            { media: { image: { src: 'https://picsum.photos/seed/jasminepearl1/800/1000' } } },
            { media: { image: { src: 'https://picsum.photos/seed/jasminepearl2/800/1000' } } },
            { media: { image: { src: 'https://picsum.photos/seed/jasminepearl3/800/1000' } } },
          ]
        }
      }]
    }
  },
  {
    id: 'post2',
    message: "Chandbali Jhumkas\n\nElegant Chandbali style jhumkas crafted in 22k gold plating, adorned with semi-precious stones and delicate pearl drops. These earrings are a beautiful blend of tradition and contemporary fashion.\n\nPrice: $350.00\n#Earrings",
    attachments: {
      data: [{
        subattachments: {
          data: [
            { media: { image: { src: 'https://picsum.photos/seed/chandbali1/800/1000' } } },
            { media: { image: { src: 'https://picsum.photos/seed/chandbali2/800/1000' } } },
            { media: { image: { src: 'https://picsum.photos/seed/chandbali3/800/1000' } } },
          ]
        }
      }]
    }
  },
  {
    id: 'post3',
    message: "Nizami Bridal Set\n\nA magnificent Nizami-inspired bridal set, complete with a choker, long haar, matching earrings, maang tikka, and hath phool. Encrusted with polki stones and finished with emerald green beads for a regal look.\n\nPrice: $1500.00\n#BridalSets",
    attachments: {
      data: [{
        subattachments: {
          data: [
            { media: { image: { src: 'https://picsum.photos/seed/nizami1/800/1000' } } },
            { media: { image: { src: 'https://picsum.photos/seed/nizami2/800/1000' } } },
            { media: { image: { src: 'https://picsum.photos/seed/nizami3/800/1000' } } },
          ]
        }
      }]
    }
  },
  {
    id: 'post4',
    message: "Sultan Ruby Ring\n\nA statement ring inspired by Ottoman grandeur. This bold piece features a large, lab-created ruby set in an intricately designed gold-plated band, perfect for making a powerful style statement.\n\nPrice: $420.00\n#Rings",
    attachments: {
      data: [{
        subattachments: {
          data: [
            { media: { image: { src: 'https://picsum.photos/seed/rubyring1/800/1000' } } },
            { media: { image: { src: 'https://picsum.photos/seed/rubyring2/800/1000' } } },
            { media: { image: { src: 'https://picsum.photos/seed/rubyring3/800/1000' } } },
          ]
        }
      }]
    }
  },
  {
    id: 'post5',
    message: "Emerald Kundan Choker\n\nA breathtaking choker necklace featuring high-quality kundan work and vibrant green emerald beads. This piece is a masterpiece of traditional craftsmanship, ideal for grand celebrations.\n\nPrice: $1250.00\n#Necklaces",
    attachments: {
      data: [{
        subattachments: {
          data: [
            { media: { image: { src: 'https://picsum.photos/seed/emeraldchoker1/800/1000' } } },
            { media: { image: { src: 'https://picsum.photos/seed/emeraldchoker2/800/1000' } } },
            { media: { image: { src: 'https://picsum.photos/seed/emeraldchoker3/800/1000' } } },
          ]
        }
      }]
    }
  },
    {
    id: 'post6',
    message: "Polki Stud Earrings\n\nSubtle yet stunning, these polki stud earrings are perfect for everyday elegance. Set in a delicate gold-plated frame, they add a touch of sparkle to any outfit.\n\nPrice: $280.00\n#Earrings",
     attachments: {
      data: [
        { media: { image: { src: 'https://picsum.photos/seed/polkistuds1/800/1000' } } },
        { media: { image: { src: 'https://picsum.photos/seed/polkistuds2/800/1000' } } }
      ]
    }
  },
  {
    id: 'post7',
    message: "Antique Gold Bangle\n\nA single, wide antique-finish gold-plated bangle, intricately carved with traditional motifs. This versatile piece can be worn alone or stacked for a more dramatic look.\n\nPrice: $600.00\n#Bracelets",
    attachments: {
       data: [
        { media: { image: { src: 'https://picsum.photos/seed/goldbangle1/800/1000' } } },
        { media: { image: { src: 'https://picsum.photos/seed/goldbangle2/800/1000' } } }
      ]
    }
  },
    {
    id: 'post8',
    message: "Navratna Ring\n\nA classic Navratna ring featuring nine auspicious gemstones set in a floral design. This ring is not only beautiful but is also believed to bring good fortune and well-being.\n\nPrice: $550.00\n#Rings",
    attachments: {
      data: [
        { media: { image: { src: 'https://picsum.photos/seed/navratna1/800/1000' } } },
        { media: { image: { src: 'https://picsum.photos/seed/navratna2/800/1000' } } }
      ]
    }
  },
];

/**
 * Parses a mock Facebook post object into our standard Product format.
 * This function uses simple string matching and regex, assuming a consistent
 * post format:
 * - First line is the product name.
 * - A line starting with "Price: $" contains the price.
 * - The first hashtag determines the category.
 * - The rest of the text is the description.
 */
const parsePostToProduct = (post: FacebookPost, index: number): Product | null => {
  try {
    const { message, attachments } = post;
    const lines = message.split('\n').filter(line => line.trim() !== '');

    const name = lines[0] || 'Untitled Product';

    const priceLine = lines.find(line => line.startsWith('Price: $'));
    const priceMatch = priceLine?.match(/\$(\d+(\.\d{2})?)/);
    const price = priceMatch ? parseFloat(priceMatch[1]) : 0;

    const categoryMatch = message.match(/#(\w+)/);
    const category = categoryMatch ? categoryMatch[1] : 'Uncategorized';

    const description = lines.slice(1)
      .filter(line => !line.startsWith('Price:') && !line.startsWith('#'))
      .join('\n');
    
    let imageUrls: string[] = [];
    const firstAttachment = attachments?.data?.[0];

    if (firstAttachment?.subattachments?.data) {
        imageUrls = firstAttachment.subattachments.data.map(sub => sub.media.image.src);
    } else if (attachments?.data) {
        imageUrls = attachments.data.map(item => item.media?.image.src).filter((src): src is string => !!src);
    }

    if (imageUrls.length === 0) {
      console.warn(`Post ${post.id} has no images.`);
      return null;
    }

    return {
      id: index + 1, // Using index for a stable ID
      name,
      price,
      category,
      description,
      imageUrls,
    };
  } catch (error) {
    console.error(`Failed to parse post ${post.id}:`, error);
    return null;
  }
};

/**
 * Simulates fetching posts from a Facebook Page and parsing them into products.
 * In a real application, this would involve an authenticated API call to the
 * Facebook Graph API. Here, we use mock data and a timeout to simulate latency.
 */
export const fetchProductsFromFacebook = (): Promise<Product[]> => {
  console.log("Simulating fetch from Facebook API...");
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Simulate a potential API failure
      if (Math.random() < 0.05) { // 5% chance of failure
        console.error("Simulated Facebook API error.");
        reject(new Error("Could not connect to Facebook services."));
        return;
      }
      
      const products = mockFacebookPosts
        .map((post, index) => parsePostToProduct(post, index))
        .filter((product): product is Product => product !== null);
      
      console.log("Successfully fetched and parsed products:", products);
      resolve(products);
    }, 1500); // Simulate 1.5 second network delay
  });
};
