import { Product } from './types';

export const products: Product[] = [
  {
    id: 'p1',
    title: 'تيشرت قطني كاجوال بيج',
    category: 'men',
    categoryLabel: 'رجالي',
    price: 120,
    originalPrice: 155,
    rating: 4.8,
    reviewsCount: 124,
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'تيشرت صيفي مريح مصنوع من القطن العضوي 100% بنعومة فائقة وتصميم عصري يناسب اللقاءات اليومية غير الرسمية. يتميز بياقة دائرية وقماش يسمح بمرور الهواء وتجنب التعرق.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'بيج', class: 'bg-[#f5ebe0]' },
      { name: 'أسود', class: 'bg-black' },
      { name: 'أبيض', class: 'bg-white border border-gray-300' }
    ],
    inStock: true,
    arrivalDate: '2026-05-15',
    featured: true,
    fabric: 'قطن عضوي 100%'
  },
  {
    id: 'p2',
    title: 'جاكيت جينز كلاسيكي غامق',
    category: 'men',
    categoryLabel: 'رجالي',
    price: 280,
    rating: 4.9,
    reviewsCount: 88,
    image: 'https://images.unsplash.com/photo-1481988535861-271139e0646b?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1481988535861-271139e0646b?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'جاكيت دنيم متين بلمسة تقليدية وتصميم عصري مريح. يتميز بأزرار متينة وبنية قوية تدوم طويلاً، مثالي للارتداء اليومي في الخريف والربيع.',
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'أزرق داكن', class: 'bg-[#1d3557]' },
      { name: 'أزرق فاتح', class: 'bg-[#a8dadc]' }
    ],
    inStock: true,
    arrivalDate: '2026-04-10',
    featured: true,
    fabric: 'جينز متين 100%'
  },
  {
    id: 'p3',
    title: 'فستان صيفي أخضر بنقوش زهور',
    category: 'women',
    categoryLabel: 'نسائي',
    price: 350,
    originalPrice: 420,
    rating: 4.7,
    reviewsCount: 95,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'فستان نسائي أنيق مستوحى من الطبيعة صُمم بياقة كلاسيكية وتفاصيل دقيقة من نقوش الزهور الناعمة. القماش خفيف وانسيابي ومثالي لفصل الصيف الحار.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'أخضر عشبي', class: 'bg-[#2a9d8f]' },
      { name: 'أصفر خردلي', class: 'bg-[#e9c46a]' }
    ],
    inStock: true,
    arrivalDate: '2026-05-20',
    featured: true,
    fabric: 'شيفون ناعم مع حرير'
  },
  {
    id: 'p4',
    title: 'كنزة صوفية فاخرة محبوكة',
    category: 'women',
    categoryLabel: 'نسائي',
    price: 240,
    rating: 4.6,
    reviewsCount: 64,
    image: 'https://images.unsplash.com/photo-1517231290741-9392e620c377?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1517231290741-9392e620c377?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'كنزة شتوية مريحة للغاية بملمس صوف طبيعي فاخر لتمنحك الدفء في الأيام الباردة بتصميم عصري وأكتاف منسدلة بشكل جذاب.',
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'بيج فاتح', class: 'bg-[#f4f1de]' },
      { name: 'وردي ناعم', class: 'bg-[#f28482]' }
    ],
    inStock: true,
    arrivalDate: '2026-02-01',
    featured: false,
    fabric: 'صوف أكريليك ناعم 70%، كشمير 30%'
  },
  {
    id: 'p5',
    title: 'معطف الترنش الكلاسيكي الطويل',
    category: 'women',
    categoryLabel: 'نسائي',
    price: 490,
    originalPrice: 650,
    rating: 5.0,
    reviewsCount: 42,
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'معطف الترنش الشهير بطابع إنجليزي فخم مزود بحزام خصر وأزرار مزدوجة لتصميم مثالي يمنحك حضوراً واثقاً وأنيقاً في فصلي الخريف والشتاء.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'بيج كلاسيكي', class: 'bg-[#ddb892]' },
      { name: 'زيتي كراميل', class: 'bg-[#b58282]' }
    ],
    inStock: true,
    arrivalDate: '2026-03-12',
    featured: true,
    fabric: 'بوليستر طارد للماء مع قطن ناعم'
  },
  {
    id: 'p6',
    title: 'حذاء جلدي أبيض بسيط ومريح',
    category: 'accessories',
    categoryLabel: 'إكسسوارات',
    price: 180,
    rating: 4.8,
    reviewsCount: 210,
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'سنيكرز جلدي ناصع البياض مصمم بأرقى جلود البقر الطبيعية مع بطانة داخلية مبطنة تدعم القدم طوال اليوم أثناء الوقوف والمشي.',
    sizes: ['40', '41', '42', '43', '44'],
    colors: [
      { name: 'أبيض ناصع', class: 'bg-white border border-gray-300' },
      { name: 'أسود كربوني', class: 'bg-zinc-900' }
    ],
    inStock: true,
    arrivalDate: '2026-05-01',
    featured: true,
    fabric: 'جلد طبيعي مميز، نعل طبي مرن'
  },
  {
    id: 'p7',
    title: 'حقيبة ظهر عصرية من الجلد المتين',
    category: 'accessories',
    categoryLabel: 'إكسسوارات',
    price: 210,
    originalPrice: 280,
    rating: 4.7,
    reviewsCount: 76,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'حقيبة كلاسيكية يومية للمستلزمات الشخصية واللابتوب مصنوعة من الجلد المقاوم للماء بمساحة مناسبة لترتيب مستلزماتك بكل أناقة.',
    sizes: ['مقياس واحد'],
    colors: [
      { name: 'جلد بني', class: 'bg-[#7f5539]' },
      { name: 'أسود فاخر', class: 'bg-black' }
    ],
    inStock: true,
    arrivalDate: '2026-04-18',
    featured: false,
    fabric: 'جلد نباتي معتم صديق للبيئة'
  },
  {
    id: 'p8',
    title: 'قميص أزرق سماوي كتان صيفي',
    category: 'men',
    categoryLabel: 'رجالي',
    price: 145,
    rating: 4.5,
    reviewsCount: 82,
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'قميص كتان طبيعي خفيف ومريح جداً للأجواء الصيفية الرطبة، يضمن التهوية الممتازة ومظهر متميز ومريح في نفس الوقت.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'أزرق سماوي', class: 'bg-[#e0f2fe]' },
      { name: 'أبيض قطني', class: 'bg-white border border-gray-300' }
    ],
    inStock: true,
    arrivalDate: '2026-05-28',
    featured: false,
    fabric: 'كتان طبيعي 100%'
  },
  {
    id: 'p9',
    title: 'بنطال كتان صيفي فضفاض',
    category: 'women',
    categoryLabel: 'نسائي',
    price: 175,
    rating: 4.4,
    reviewsCount: 53,
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'بنطال كتان مريح وأريح للخروجات الصيفية، يتميز بحزام خصر مرن وبنية ناعمة للغاية تضمن راحة تامة طوال اليوم.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'أوف وايت', class: 'bg-[#fafaf9] border border-gray-300' },
      { name: 'رمادي غامق', class: 'bg-[#4b5563]' }
    ],
    inStock: true,
    arrivalDate: '2026-05-25',
    featured: false,
    fabric: 'كتان تركي فاخر 100%'
  },
  {
    id: 'p10',
    title: 'وفرول جينز للأطفال',
    category: 'kids',
    categoryLabel: 'أطفال',
    price: 190,
    originalPrice: 240,
    rating: 4.8,
    reviewsCount: 39,
    image: 'https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'أوفرول جينز للأطفال ناعم وسهل التمدد مع أحزمة كتف قابلة للتعديل وجيوب أمامية مطرزة برسومات لطيفة. مناسب جداً للعب والحركة اليومية.',
    sizes: ['سنة واحدة', 'سنتين', '3-4 سنوات', '5-6 سنوات'],
    colors: [
      { name: 'جينز أزرق', class: 'bg-[#3b82f6]' }
    ],
    inStock: true,
    arrivalDate: '2026-05-18',
    featured: true,
    fabric: 'قطن دنيم ناعم 95%، متمدد 5%'
  },
  {
    id: 'p11',
    title: 'معطف مقاوم للماء أصفر مبهج لحديثي السن',
    category: 'kids',
    categoryLabel: 'أطفال',
    price: 160,
    rating: 4.9,
    reviewsCount: 31,
    image: 'https://images.unsplash.com/photo-1515621061946-eff1c2a352bd?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1515621061946-eff1c2a352bd?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'معطف أنيق بلون أصفر مبهج مقاوم لقطرات المطر مع غطاء رأس واقٍ لحماية طفلك وتزيير يومه الشتوي بنشاط رائع ومظهر مبهر.',
    sizes: ['3-4 سنوات', '5-6 سنوات', '7-8 سنوات'],
    colors: [
      { name: 'أصفر فاقع', class: 'bg-[#facc15]' },
      { name: 'برتقالي مشمس', class: 'bg-[#f97316]' }
    ],
    inStock: true,
    arrivalDate: '2026-05-02',
    featured: false,
    fabric: 'نايلون عازل للمطر مبطن بالقطن'
  },
  {
    id: 'p12',
    title: 'نظارة شمسية كلاسيكية بعدسات فاخرة',
    category: 'accessories',
    categoryLabel: 'إكسسوارات',
    price: 95,
    originalPrice: 130,
    rating: 4.6,
    reviewsCount: 45,
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'نظارة شمسية كلاسيكية بعدسات عاكسة وحماية 100% من الأشعة فوق البنفسجية UV400 بإطار خفيف وقوي من مادة الأسيتات الراقية الملائمة لكلا الجنسين.',
    sizes: ['مقياس واحد'],
    colors: [
      { name: 'أسود كلاسيكي', class: 'bg-zinc-950' },
      { name: 'بني عسلي', class: 'bg-[#a16207]' }
    ],
    inStock: true,
    arrivalDate: '2026-06-01',
    featured: false,
    fabric: 'أسيتات أسود، زجاج واقٍ مقاوم للخدش'
  }
];
