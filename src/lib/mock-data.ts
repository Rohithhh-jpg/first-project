
export interface PricePoint {
  date: string;
  price: number;
}

export interface PlatformPrice {
  platformName: string;
  price: number;
  url: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  brand: string;
  imageUrl: string;
  description: string;
  isStudentDeal: boolean;
  currentPrices: PlatformPrice[];
  historicalTrends: {
    platformName: string;
    dataPoints: PricePoint[];
  }[];
}

export const CATEGORIES = [
  { id: 'mobiles', name: 'Mobiles', brands: ['Apple', 'Samsung', 'Google', 'OnePlus', 'Xiaomi', 'Vivo'] },
  { id: 'laptops', name: 'Laptops', brands: ['Apple', 'Dell', 'HP', 'Lenovo', 'Asus', 'Acer'] },
  { id: 'audio', name: 'Audio', brands: ['Sony', 'Bose', 'Sennheiser', 'JBL', 'Boat', 'Apple'] },
  { id: 'gaming', name: 'Gaming', brands: ['Sony', 'Microsoft', 'Nintendo', 'Razer', 'Logitech', 'MSI'] },
  { id: 'footwear', name: 'Footwear', brands: ['Nike', 'Adidas', 'Puma', 'Reebok', 'Skechers', 'Crocs'] },
  { id: 'fashion', name: 'Fashion', brands: ['Zara', 'H&M', 'Levi\'s', 'Gucci', 'Uniqlo', 'Tommy Hilfiger'] },
  { id: 'watches', name: 'Watches', brands: ['Fossil', 'Casio', 'Seiko', 'Titan', 'Garmin', 'Apple'] },
  { id: 'appliances', name: 'Appliances', brands: ['LG', 'Samsung', 'Whirlpool', 'Dyson', 'Philips', 'Bosch'] },
  { id: 'fitness', name: 'Fitness', brands: ['Decathlon', 'Cultsport', 'HRX', 'Fitbit', 'Under Armour'] },
  { id: 'books', name: 'Books', brands: ['Penguin', 'HarperCollins', 'Scholastic', 'Pearson', 'Bloomsbury'] }
];

const PLATFORMS = ['Amazon', 'Flipkart', 'Meesho', 'Myntra'];

const getPlatformUrl = (platform: string, productName: string) => {
  const query = encodeURIComponent(productName);
  switch (platform) {
    case 'Amazon': return `https://www.amazon.in/s?k=${query}`;
    case 'Flipkart': return `https://www.flipkart.com/search?q=${query}`;
    case 'Meesho': return `https://www.meesho.com/search?q=${query}`;
    case 'Myntra': return `https://www.myntra.com/${query}`;
    default: return '#';
  }
};

const seededRandom = (seed: number) => {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
};

const generateHistoricalData = (basePrice: number, productIndex: number) => {
  return PLATFORMS.map((platform, pIdx) => {
    const dataPoints: PricePoint[] = [];
    const referenceDate = new Date('2024-05-01T00:00:00Z');
    for (let i = 30; i >= 0; i--) {
      const date = new Date(referenceDate.getTime());
      date.setUTCDate(date.getUTCDate() - i);
      const seed = productIndex * 1000 + pIdx * 100 + i;
      const variation = seededRandom(seed) * 0.3 - 0.15;
      dataPoints.push({
        date: date.toISOString().split('T')[0],
        price: Math.floor(basePrice * (1 + variation))
      });
    }
    return { platformName: platform, dataPoints };
  });
};

const IMAGE_SEEDS = ['iphone', 'samsung', 'laptop', 'sneakers', 'audio', 'watch', 'camera', 'console', 'fashion', 'chair'];
const PRODUCT_MODIFIERS = ['Pro', 'Max', 'Ultra', 'Elite', 'Plus', 'Air', 'Prime', 'Neo', 'Classic', 'Essential', '2024 Edition', 'Next Gen', 'v2', 'Series X', 'Limited Release', 'Signature', 'Master', 'Core'];

const generateProducts = (count: number): Product[] => {
  const products: Product[] = [];
  for (let i = 1; i <= count; i++) {
    const categoryIdx = i % CATEGORIES.length;
    const categoryObj = CATEGORIES[categoryIdx];
    const brand = categoryObj.brands[i % categoryObj.brands.length];
    const modifier = PRODUCT_MODIFIERS[i % PRODUCT_MODIFIERS.length];
    const name = `${brand} ${categoryObj.name.slice(0, -1)} ${modifier} ${100 + i}`;
    
    let basePrice = 500;
    if (categoryObj.id === 'mobiles') basePrice = 25000 + (i * 15);
    else if (categoryObj.id === 'laptops') basePrice = 45000 + (i * 40);
    else if (categoryObj.id === 'fashion') basePrice = 1200 + (i * 4);
    else if (categoryObj.id === 'books') basePrice = 300 + (i * 2);
    else if (categoryObj.id === 'gaming') basePrice = 3000 + (i * 8);
    
    const currentPrices = PLATFORMS.map((platform, pIdx) => {
      const seed = i * 10 + pIdx;
      const variation = seededRandom(seed) * 0.2 - 0.1;
      return {
        platformName: platform,
        price: Math.floor(basePrice * (1 + variation)),
        url: getPlatformUrl(platform, name)
      };
    });

    products.push({
      id: `prod-${i}`,
      name,
      brand,
      category: categoryObj.id,
      imageUrl: `https://picsum.photos/seed/${IMAGE_SEEDS[i % IMAGE_SEEDS.length]}${i}/800/800`,
      description: `The latest ${name} featuring premium quality and high performance.`,
      isStudentDeal: i % 4 === 0,
      currentPrices,
      historicalTrends: generateHistoricalData(basePrice, i)
    });
  }
  return products;
};

export const MOCK_PRODUCTS: Product[] = generateProducts(1500);
