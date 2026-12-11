import { Product } from '../types';

export const products: Product[] = [
  {
    id: 'vstr-01',
    slug: 'royal-ruby-korvai-kanjivaram',
    name: 'Royal Ruby Korvai Kanjivaram',
    collectionSlug: 'kanjivaram-silk',
    collectionName: 'Kanjivaram Silk',
    occasions: ['wedding', 'grand-occasions'],
    price: 62500,
    fabric: 'Pure Mulberry Kanjivaram Silk',
    weavingDetails: 'Three-Shuttle Korvai & Gold Rudraksha Medallions',
    colour: 'Ruby Wine & Antique Gold',
    colourHex: '#6E1D26',
    sareeLength: '5.5 metres (plus 0.85m unstitched silk blouse)',
    blouseDetails:
      '0.85 metre matching ruby pure mulberry silk blouse fabric with woven antique gold cuff border.',
    careInstructions:
      'Dry clean only. Store folded in soft unbleached muslin cloth in a cool, dry place; refold periodically.',
    shortDescription:
      'Rich ruby-wine mulberry silk dotted with antique gold woven medallions and wide temple zari borders.',
    description:
      'Anchored in classical temple aesthetics, the Royal Ruby Korvai Kanjivaram pairs luminous deep ruby silk with evenly spaced gold medallions and a grand interlocking korvai pallu tailored for ceremonial poise.',
    craftNote:
      'Separate body and border warps are interlocked thread-for-thread using the synchronized three-shuttle korvai loom discipline.',
    isSignature: true,
    createdAt: '2026-12-08',
    images: [
      {
        src: '/images/prod-ruby-kanjivaram.jpg',
        alt: 'Woman wearing the Royal Ruby Korvai Kanjivaram silk saree with antique gold medallions in carved stone colonnade',
        caption: 'Nivi Heritage Drape',
      },
      {
        src: '/images/craft-zari-border.jpg',
        alt: 'Close-up macro of antique gold lotus and temple zari border woven on wine mulberry silk',
        caption: 'Zari Temple Border Detail',
      },
      {
        src: '/images/detail-kanchipuram-loom.jpg',
        alt: 'Handwoven crimson and antique gold silk saree border resting on wooden pit-loom',
        caption: 'Loom Construction',
      },
    ],
  },
  {
    id: 'vstr-02',
    slug: 'ivory-gold-kadhua-banarasi',
    name: 'Ivory Gold Kadhua Banarasi',
    collectionSlug: 'banarasi-sarees',
    collectionName: 'Banarasi Sarees',
    occasions: ['wedding', 'festive-celebrations'],
    price: 54000,
    fabric: 'Pure Katan Banarasi Silk',
    weavingDetails: 'Kadhua Floral Jaal & Antique Zari Border',
    colour: 'Warm Ivory & Gold',
    colourHex: '#DFD2B8',
    sareeLength: '5.5 metres (plus 0.90m unstitched silk blouse)',
    blouseDetails:
      '0.90 metre warm ivory woven silk brocade running blouse length.',
    careInstructions:
      'Dry clean gently without chemical spotting. Preserve inside cotton wrap away from humidity.',
    shortDescription:
      'Sunlit warm ivory Katan silk illuminated by intricate antique gold kadhua floral vines and brocade borders.',
    description:
      'Woven to catch golden-hour light across carved lattice arches, this Ivory Gold Kadhua Banarasi drapes fluidly with delicate gold florals rising cleanly across warm ivory warp yarn.',
    craftNote:
      'Each floral spray in the jaal is woven individually on the loom with tiny spools, eliminating coarse loose threads on the reverse.',
    isSignature: true,
    createdAt: '2026-12-06',
    images: [
      {
        src: '/images/prod-ivory-banarasi.jpg',
        alt: 'Woman wearing the Ivory Gold Kadhua Banarasi silk saree beside carved lattice sandstone arches',
        caption: 'Sandstone Courtyards Edit',
      },
      {
        src: '/images/story-pallu.jpg',
        alt: 'Archival Indian antique gold silk brocade pallu motif detail',
        caption: 'Broche & Pallu Craft',
      },
      {
        src: '/images/craft-silk-threads.jpg',
        alt: 'Hand-wound antique gold and warm ivory raw silk bobbins on wooden loom beam',
        caption: 'Mulberry Warp Skeins',
      },
    ],
  },
  {
    id: 'vstr-03',
    slug: 'sage-pista-diamond-soft-silk',
    name: 'Sage Pista Diamond Soft Silk',
    collectionSlug: 'soft-silk-sarees',
    collectionName: 'Soft Silk Sarees',
    occasions: ['festive-celebrations', 'everyday-elegance'],
    price: 36500,
    fabric: 'Pure Mulberry Soft Silk',
    weavingDetails: 'Woven Gold Diamond Buttis & Slender Satin Border',
    colour: 'Sage Green & Pale Gold',
    colourHex: '#B6C2A8',
    sareeLength: '5.5 metres (plus 0.85m unstitched soft silk blouse)',
    blouseDetails:
      '0.85 metre matching sage-pista soft silk blouse piece finished with narrow antique gold edging.',
    careInstructions:
      'Dry clean only. Air briefly in shaded indoor light after wear before refolding.',
    shortDescription:
      'Supple sage-pista pure soft silk dotted with pale gold diamond motifs for effortless sunlit grace.',
    description:
      'Quietly refined in muted botanical tones, the Sage Pista Diamond Soft Silk Saree moves with liquid softness while crisp antique gold buttis punctuate every pleat cleanly.',
    craftNote:
      'Lighter double-twisted silk ply softens overall weight without sacrificing the sheen of mulberry filament.',
    isSignature: true,
    createdAt: '2026-12-04',
    images: [
      {
        src: '/images/prod-sage-soft-silk.jpg',
        alt: 'Indian woman wearing a sage-pista mulberry soft silk saree with delicate gold diamond buttis in sunlit lime-washed courtyard',
        caption: 'Daylight Drape',
      },
      {
        src: '/images/craft-silk-threads.jpg',
        alt: 'Fine mulberry silk yarn spools prepared over wooden handloom',
        caption: 'Pure Mulberry Yarns',
      },
      {
        src: '/images/craft-zari-border.jpg',
        alt: 'Detailed woven gold zari saree border craftsmanship',
        caption: 'Zari Edge Sheen',
      },
    ],
  },
  {
    id: 'vstr-04',
    slug: 'lavender-taupe-zari-organza',
    name: 'Lavender Taupe Zari Organza',
    collectionSlug: 'organza-sarees',
    collectionName: 'Organza Sarees',
    occasions: ['festive-celebrations', 'grand-occasions'],
    price: 31800,
    fabric: 'Handwoven Pure Silk Tissue Organza',
    weavingDetails: 'Scalloped Zari Border & Floral Resham Embroidery',
    colour: 'Taupe Rose & Gold',
    colourHex: '#9C8677',
    sareeLength: '5.5 metres (plus 0.85m unstitched raw silk blouse)',
    blouseDetails:
      '0.85 metre matching muted taupe raw silk blouse piece with scalloped sleeve edge.',
    careInstructions:
      'Dry clean only. Steam lightly at low temperature through fine muslin barrier.',
    shortDescription:
      'Sheer antique taupe tissue organza edged in hand-guided scalloped gold vines and translucent airy drape.',
    description:
      'Suspended between light and structure, the Lavender Taupe Zari Organza Saree pairs gossamer translucency with meandering antique gold botanical embroidery along scalloped borders.',
    craftNote:
      'High-twist raw organza silk warp maintains crisp translucent body volume while accommodating delicate hand-worked floral stitches.',
    isSignature: true,
    createdAt: '2026-12-03',
    images: [
      {
        src: '/images/prod-lavender-organza.jpg',
        alt: 'Woman wearing a translucent lavender-taupe silk organza saree with scalloped gold embroidery beside carved arches',
        caption: 'Scalloped Pallu Edit',
      },
      {
        src: '/images/craft-zari-border.jpg',
        alt: 'Antique metallic thread border macro on fine handwoven cloth',
        caption: 'Gold Thread Embroidery',
      },
      {
        src: '/images/detail-cotton-jamdani.jpg',
        alt: 'Archival botanical handloom textile study showing fine translucent ground',
        caption: 'Sheer Loom Texture',
      },
    ],
  },
  {
    id: 'vstr-05',
    slug: 'indigo-jamdani-handloom-cotton',
    name: 'Indigo Jamdani Handloom Cotton',
    collectionSlug: 'cotton-sarees',
    collectionName: 'Cotton Sarees',
    occasions: ['everyday-elegance'],
    price: 16800,
    fabric: 'Pure Handloom Mulberry-Spun Cotton',
    weavingDetails: 'Hand-Inserted Ivory Jamdani Geometric Border',
    colour: 'Deep Indigo & Ivory',
    colourHex: '#2A3F59',
    sareeLength: '5.5 metres (plus 0.85m matching cotton blouse)',
    blouseDetails:
      '0.85 metre natural-dyed indigo handloom cotton blouse piece included.',
    careInstructions:
      'Gentle cold hand wash separately in mild neutral soap or dry clean; dry flat in shade.',
    shortDescription:
      'Breathable handspun natural indigo cotton woven with fine ivory Jamdani triangles and striped pallu.',
    description:
      'Conceived for warm sunlit verandas and unhurried daytime refinement, the Indigo Jamdani Handloom Cotton pairs indigo yarn depth with hand-inserted ivory geometric motifs.',
    craftNote:
      'Tiny ivory supplementary cotton wefts are introduced directly on the handloom shed by shed alongside the crisp warp.',
    isSignature: true,
    createdAt: '2026-12-01',
    images: [
      {
        src: '/images/prod-indigo-cotton.jpg',
        alt: 'Indian woman wearing a deep indigo handloom cotton saree with fine ivory Jamdani border on a terracotta colonnade veranda',
        caption: 'Veranda Cotton Drape',
      },
      {
        src: '/images/detail-indigo-jamdani.jpg',
        alt: 'Detailed view of indigo handwoven Jamdani geometric motif saree surface',
        caption: 'Jamdani Weave Detail',
      },
      {
        src: '/images/craft-handloom.jpg',
        alt: 'Wooden shuttle and artisan hands guiding warp threads across handloom',
        caption: 'Handloom Craftsmanship',
      },
    ],
  },
  {
    id: 'vstr-06',
    slug: 'champagne-zardozi-designer-saree',
    name: 'Champagne Zardozi Couture Drape',
    collectionSlug: 'designer-sarees',
    collectionName: 'Designer Sarees',
    occasions: ['grand-occasions', 'wedding'],
    price: 48500,
    fabric: 'Pure Fluid Silk Crepe & Hand Zardozi',
    weavingDetails: 'Hand-Embroidered Antique Bronze Zardozi Edging',
    colour: 'Champagne Gold & Deep Wine',
    colourHex: '#C5A36B',
    sareeLength: '5.5 metres (plus 0.85m contrasting wine silk blouse)',
    blouseDetails:
      '0.85 metre contrasting deep wine raw silk tailored blouse piece.',
    careInstructions:
      'Dry clean exclusively. Roll or fold loosely over acid-free tissue cushion.',
    shortDescription:
      'Minimalist champagne silk crepe framed by fine hand-worked bronze zardozi embroidery and wine silk blouse.',
    description:
      'Clean-lined and sculptural, the Champagne Zardozi Couture Drape honours quiet tonal harmony—fluid silk falling uninterrupted toward a slender hand-embroidered antique border.',
    craftNote:
      'Metallic dabka and fine resham embroidery stitches are anchored smoothly over stretched wooden adda frames.',
    isSignature: true,
    createdAt: '2026-12-02',
    images: [
      {
        src: '/images/prod-champagne-zardozi.jpg',
        alt: 'Indian woman wearing a champagne bronze silk crepe designer saree with fine antique zardozi border and wine blouse',
        caption: 'Gallery Silhouette',
      },
      {
        src: '/images/craft-zari-border.jpg',
        alt: 'Close-up of metallic zari and border craft on silk',
        caption: 'Zardozi & Metallic Detail',
      },
      {
        src: '/images/craft-silk-threads.jpg',
        alt: 'Gold and wine silk spools arranged on loom frame',
        caption: 'Silk Yarn Palette',
      },
    ],
  },
  {
    id: 'vstr-07',
    slug: 'sindoor-crimson-bridal-kanjivaram',
    name: 'Sindoor Bridal Brocade Silk Saree',
    collectionSlug: 'kanjivaram-silk',
    collectionName: 'Kanjivaram Silk',
    occasions: ['wedding', 'grand-occasions'],
    price: 78000,
    fabric: 'Heavy Pure Mulberry Silk & Zari',
    weavingDetails: 'Ceremonial Floral Brocade Pallu & Wide Korvai Border',
    colour: 'Sindoor Crimson & Gold',
    colourHex: '#8E1B22',
    sareeLength: '5.5 metres (plus 0.90m matching crimson bridal blouse)',
    blouseDetails:
      '0.90 metre auspicious crimson silk blouse fabric with woven gold sleeve borders.',
    careInstructions:
      'Professional silk dry clean only. Wrap carefully inside breathable cotton muslin.',
    shortDescription:
      'Auspicious bridal sindoor crimson silk densely woven with antique gold florals for wedding ceremonies.',
    description:
      'Richly proportioned for sacred vows, the Sindoor Bridal Brocade Silk Saree balances radiant crimson mulberry weave against glowing antique gold floral medallions and ornate borders.',
    craftNote:
      'Heavy zari brocade pallu requires slow manual warp lifting across tightly beaten pure silk picks.',
    isSignature: false,
    isBridal: true,
    createdAt: '2026-12-09',
    images: [
      {
        src: '/images/prod-crimson-bridal.jpg',
        alt: 'Indian bride draped in the Sindoor Bridal Brocade crimson and antique gold silk saree',
        caption: 'Bridal Courtyard Portrait',
      },
      {
        src: '/images/detail-kanchipuram-loom.jpg',
        alt: 'Crimson and temple gold woven silk saree on handloom',
        caption: 'Bridal Korvai Loom',
      },
      {
        src: '/images/craft-zari-border.jpg',
        alt: 'Close-up of heavy gold zari border weave',
        caption: 'Zari Pallu Relief',
      },
    ],
  },
  {
    id: 'vstr-08',
    slug: 'burnished-amber-plum-kanjivaram',
    name: 'Burnished Amber Plum Kanjivaram',
    collectionSlug: 'kanjivaram-silk',
    collectionName: 'Kanjivaram Silk',
    occasions: ['festive-celebrations', 'wedding'],
    price: 56500,
    fabric: 'Pure Mulberry Kanjivaram Silk',
    weavingDetails: 'Deep Plum Contrast Korvai Border & Gold Checks',
    colour: 'Amber Gold & Plum Wine',
    colourHex: '#B66E2E',
    sareeLength: '5.5 metres (plus 0.85m plum contrast blouse)',
    blouseDetails:
      '0.85 metre deep plum-wine pure mulberry silk running blouse piece.',
    careInstructions: 'Dry clean only. Keep wrapped in unbleached cotton.',
    shortDescription:
      'Luminous amber-gold Kanjivaram body paired with a rich deep plum korvai temple border.',
    description:
      'Inspired by sunlit South Indian temple stonework, this classic amber and plum Kanjivaram achieves crisp architectural drape across pleats and shoulder pallu.',
    craftNote:
      'Traditional contrast-border korvai weaving secures plum border warps cleanly without seam overlap.',
    isSignature: false,
    createdAt: '2026-11-26',
    images: [
      {
        src: '/images/col-kanjivaram.jpg',
        alt: 'Woman wearing the Burnished Amber Plum Kanjivaram saree beside stone temple pillars',
        caption: 'Temple Stonework Edit',
      },
      {
        src: '/images/craft-zari-border.jpg',
        alt: 'Woven gold temple border detail',
        caption: 'Korvai Temple Zari',
      },
      {
        src: '/images/craft-handloom.jpg',
        alt: 'Wooden shuttle handloom weaving silk border',
        caption: 'Three-Shuttle Loom',
      },
    ],
  },
  {
    id: 'vstr-09',
    slug: 'ivory-crimson-courtyard-bridal',
    name: 'Ivory & Crimson Bridal Kanjivaram',
    collectionSlug: 'kanjivaram-silk',
    collectionName: 'Kanjivaram Silk',
    occasions: ['wedding'],
    price: 72000,
    fabric: 'Pure Heavy Mulberry Kanjivaram Silk',
    weavingDetails: 'Auspicious Temple Spire Border & Heavy Crimson Pallu',
    colour: 'Ivory, Crimson & Gold',
    colourHex: '#A62328',
    sareeLength: '5.5 metres (plus 0.90m crimson bridal blouse)',
    blouseDetails:
      '0.90 metre rich sindoor crimson mulberry silk blouse with gold temple sleeve border.',
    careInstructions: 'Dry clean strictly. Preserve folded inside cotton muslin.',
    shortDescription:
      'Traditional ivory body framed by towering sindoor crimson temple spires and ceremonial antique gold pallu.',
    description:
      'Paying homage to cherished morning wedding drapes, contrasting pure ivory mulberry silk flows cleanly into saw-toothed temple spires of deep crimson and antique gold.',
    craftNote:
      'Precision korvai join allows crisp diagonal temple flame geometry along the lower edge.',
    isSignature: false,
    isBridal: true,
    createdAt: '2026-12-07',
    images: [
      {
        src: '/images/occ-wedding.jpg',
        alt: 'Indian bride seated on courtyard steps wearing warm ivory and crimson temple-border Kanjivaram bridal saree',
        caption: 'Morning Vows Drape',
      },
      {
        src: '/images/detail-kanchipuram-loom.jpg',
        alt: 'Crimson and gold woven temple saree on traditional loom',
        caption: 'Temple Zari Weave',
      },
      {
        src: '/images/craft-zari-border.jpg',
        alt: 'Detailed view of zari woven border',
        caption: 'Antique Gold Edge',
      },
    ],
  },
  {
    id: 'vstr-10',
    slug: 'emerald-jaal-banarasi-katan',
    name: 'Emerald Floral Jaal Banarasi',
    collectionSlug: 'banarasi-sarees',
    collectionName: 'Banarasi Sarees',
    occasions: ['grand-occasions', 'festive-celebrations'],
    price: 52500,
    fabric: 'Pure Katan Banarasi Silk',
    weavingDetails: 'All-Over Shikargah Botanical Zari Jaal',
    colour: 'Emerald Green & Gold',
    colourHex: '#184A39',
    sareeLength: '5.5 metres (plus 0.85m matching emerald blouse)',
    blouseDetails:
      '0.85 metre emerald green Katan silk blouse with woven antique gold cuff border.',
    careInstructions: 'Dry clean only. Store wrapped in unbleached muslin.',
    shortDescription:
      'Deep emerald Katan silk completely interlaced with delicate antique gold floral vines and ornate borders.',
    description:
      'Unfolding floral tendrils across deep emerald silk, the Emerald Floral Jaal Banarasi celebrates classical Varanasi symmetry in lustrous Katan filament.',
    craftNote:
      'Guided over hand-punched pattern cards to maintain even floral spacing down the full length.',
    isSignature: false,
    createdAt: '2026-11-24',
    images: [
      {
        src: '/images/col-banarasi.jpg',
        alt: 'Woman wearing Emerald Floral Jaal Banarasi Katan silk saree inside arched sandstone haveli',
        caption: 'Haveli Courtyard',
      },
      {
        src: '/images/story-pallu.jpg',
        alt: 'Archival Banarasi antique gold woven motif detail',
        caption: 'Floral Zari Study',
      },
      {
        src: '/images/craft-silk-threads.jpg',
        alt: 'Mulberry silk spools on traditional wooden handloom',
        caption: 'Silk Yarn Craft',
      },
    ],
  },
  {
    id: 'vstr-11',
    slug: 'peacock-twilight-banarasi-silk',
    name: 'Peacock Twilight Banarasi Saree',
    collectionSlug: 'banarasi-sarees',
    collectionName: 'Banarasi Sarees',
    occasions: ['festive-celebrations', 'grand-occasions'],
    price: 49800,
    fabric: 'Pure Katan Banarasi Silk',
    weavingDetails: 'Woven Asharfi Gold Buttis & Meandering Border',
    colour: 'Peacock Blue & Gold',
    colourHex: '#0F4D63',
    sareeLength: '5.5 metres (plus 0.85m matching peacock silk blouse)',
    blouseDetails:
      '0.85 metre peacock-blue silk blouse fabric with woven gold sleeve trim.',
    careInstructions: 'Dry clean only.',
    shortDescription:
      'Jewel-toned peacock blue Banarasi silk glowing with evenly spaced gold floral buttis for dusk gatherings.',
    description:
      'Created for lamp-lit courtyard evenings, deep peacock-teal Katan silk catches warm light along spaced gold florals and richly patterned antique borders.',
    craftNote:
      'Crisp supple weft torsion prevents excessive bulk at waist pleats while showcasing vivid pallu radiance.',
    isSignature: false,
    createdAt: '2026-12-05',
    images: [
      {
        src: '/images/occ-festive.jpg',
        alt: 'Woman wearing Peacock Twilight Banarasi Katan silk saree by brass lamps at dusk',
        caption: 'Twilight Festive Edit',
      },
      {
        src: '/images/story-pallu.jpg',
        alt: 'Woven gold floral zari motif macro',
        caption: 'Metallic Pallu Craft',
      },
      {
        src: '/images/craft-handloom.jpg',
        alt: 'Handloom weaving wooden shuttle macro',
        caption: 'Shuttle Weaving',
      },
    ],
  },
  {
    id: 'vstr-12',
    slug: 'lotus-magenta-mor-paithani',
    name: 'Lotus Magenta Mor Paithani',
    collectionSlug: 'paithani-sarees',
    collectionName: 'Paithani Sarees',
    occasions: ['wedding', 'festive-celebrations'],
    price: 68500,
    fabric: 'Handwoven Mulberry Paithani Silk',
    weavingDetails: 'Hand-Interlocked Mor Peacock Pallu & Muniya Border',
    colour: 'Lotus Magenta & Gold',
    colourHex: '#B62458',
    sareeLength: '5.5 metres (plus 0.85m matching magenta blouse)',
    blouseDetails:
      '0.85 metre pure lotus magenta silk blouse piece with woven zari trim.',
    careInstructions:
      'Dry clean strictly. Avoid perfume spray directly onto zari.',
    shortDescription:
      'Vibrant lotus-magenta Paithani silk featuring classic emerald-gold peacock motifs across a woven antique pallu.',
    description:
      'Woven to carry ceremonial brilliance across carved wooden courtyards, the Lotus Magenta Mor Paithani pairs vivid hue saturation with joyful tapestry avian motifs.',
    craftNote:
      'Interlocking tapestry weft passes create sharp peacock details that appear crisp from either face.',
    isSignature: false,
    createdAt: '2026-11-22',
    images: [
      {
        src: '/images/col-paithani.jpg',
        alt: 'Woman wearing Lotus Magenta Mor Paithani silk saree in carved wooden heritage wada courtyard',
        caption: 'Wada Heritage Drape',
      },
      {
        src: '/images/story-pallu.jpg',
        alt: 'Traditional Paithani peacock and floral tapestry motif',
        caption: 'Tapestry Mor Pallu',
      },
      {
        src: '/images/detail-heritage-paithani.jpg',
        alt: 'Archival crimson and saffron silk heritage brocade detail',
        caption: 'Silk Brocade Lineage',
      },
    ],
  },
  {
    id: 'vstr-13',
    slug: 'crimson-checkered-gold-paithani',
    name: 'Archival Crimson Gold Paithani',
    collectionSlug: 'paithani-sarees',
    collectionName: 'Paithani Sarees',
    occasions: ['wedding', 'grand-occasions'],
    price: 71000,
    fabric: 'Pure Silk & Antique Metallic Zari',
    weavingDetails: 'Checkered Gold Grid & Polychrome Floral Tapestry Pallu',
    colour: 'Wine Crimson & Gold',
    colourHex: '#7A2029',
    sareeLength: '5.5 metres (plus 0.85m wine silk blouse)',
    blouseDetails:
      '0.85 metre matching deep wine pure silk blouse fabric included.',
    careInstructions: 'Dry clean only. Keep wrapped flat in acid-free cloth.',
    shortDescription:
      'Classical checkered crimson and gold silk grid crowned by a floral polychrome tapestry border.',
    description:
      'Drawing from museum archival proportions, delicate gold checks punctuate deep wine-crimson silk before opening into fine polychrome floral tapestry motifs.',
    craftNote:
      'High-twist raw mulberry silk warps anchor intricate miniature tapestry inlays smoothly.',
    isSignature: false,
    createdAt: '2026-11-18',
    images: [
      {
        src: '/images/prod-vam-paithani.jpg',
        alt: 'Draped archival crimson and antique gold checkered silk Paithani brocade saree',
        caption: 'Archival Check Grid',
      },
      {
        src: '/images/story-pallu.jpg',
        alt: 'Paithani paisley and floral tapestry woven pallu',
        caption: 'Pallu Tapestry Study',
      },
      {
        src: '/images/craft-silk-threads.jpg',
        alt: 'Deep wine and antique gold silk threads on handloom',
        caption: 'Silk Warp Colouring',
      },
    ],
  },
  {
    id: 'vstr-14',
    slug: 'champagne-sandalwood-soft-silk',
    name: 'Champagne Sandalwood Soft Silk',
    collectionSlug: 'soft-silk-sarees',
    collectionName: 'Soft Silk Sarees',
    occasions: ['everyday-elegance', 'festive-celebrations'],
    price: 33500,
    fabric: 'Pure Mulberry Soft Silk',
    weavingDetails: 'Spaced Gold Teardrop Buttis & Minimalist Border',
    colour: 'Champagne Ivory & Gold',
    colourHex: '#DFD2B8',
    sareeLength: '5.5 metres (plus 0.85m matching champagne blouse)',
    blouseDetails:
      '0.85 metre champagne pure soft silk blouse piece finished cleanly.',
    careInstructions: 'Dry clean only. Iron on reverse at silk setting.',
    shortDescription:
      'Warm sandalwood-champagne soft silk punctuated by spaced antique gold teardrops and fluid drape.',
    description:
      'Quiet morning radiance defines this lightweight mulberry soft silk weave—falling seamlessly over formal sandstone backdrops without stiff starch or bulk.',
    craftNote:
      'Lighter silk warp beat ensures fluid movement across all day celebrations.',
    isSignature: false,
    createdAt: '2026-11-20',
    images: [
      {
        src: '/images/col-soft-silk.jpg',
        alt: 'Woman wearing the Champagne Sandalwood Soft Silk saree in warm morning architectural shadow',
        caption: 'Sanctuary Daylight Drape',
      },
      {
        src: '/images/craft-silk-threads.jpg',
        alt: 'Ivory and champagne raw silk yarns on wooden loom spools',
        caption: 'Natural Silk Yarns',
      },
      {
        src: '/images/story-pallu.jpg',
        alt: 'Subtle metallic zari border weave texture',
        caption: 'Soft Silk Edge',
      },
    ],
  },
  {
    id: 'vstr-15',
    slug: 'ivory-scallop-tissue-organza',
    name: 'Ivory Scallop Tissue Organza',
    collectionSlug: 'organza-sarees',
    collectionName: 'Organza Sarees',
    occasions: ['everyday-elegance', 'festive-celebrations'],
    price: 28900,
    fabric: 'Handwoven Silk Tissue Organza',
    weavingDetails: 'Scalloped Gold Edging & Botanical Sprigs',
    colour: 'Ivory & Antique Gold',
    colourHex: '#EFE6D5',
    sareeLength: '5.5 metres (plus 0.85m ivory raw silk blouse)',
    blouseDetails: '0.85 metre warm ivory raw silk unstitched blouse.',
    careInstructions: 'Dry clean only. Steam through muslin barrier.',
    shortDescription:
      'Crisp warm ivory silk organza finished in delicately embroidered gold scalloped borders.',
    description:
      'Effortlessly sheer and luminous, the Ivory Scallop Tissue Organza catches golden veranda sunlight across delicate hand-guided scalloped zari edges.',
    craftNote:
      'Twisted fine silk filaments create natural structure that keeps pleats neat throughout the evening.',
    isSignature: false,
    createdAt: '2026-11-16',
    images: [
      {
        src: '/images/col-organza.jpg',
        alt: 'Woman wearing the Ivory Scallop Tissue Organza saree on a sunlit stone veranda',
        caption: 'Sunlit Organza Drape',
      },
      {
        src: '/images/detail-cotton-jamdani.jpg',
        alt: 'Translucent handwoven botanical textile weave close-up',
        caption: 'Translucent Ground',
      },
      {
        src: '/images/craft-silk-threads.jpg',
        alt: 'Fine silk warp bobbins on wooden loom',
        caption: 'Silk Filaments',
      },
    ],
  },
  {
    id: 'vstr-16',
    slug: 'rosewood-ashrafi-chanderi-saree',
    name: 'Rosewood Ashrafi Chanderi',
    collectionSlug: 'chanderi-sarees',
    collectionName: 'Chanderi Sarees',
    occasions: ['everyday-elegance', 'festive-celebrations'],
    price: 22500,
    fabric: 'Handwoven Chanderi Silk-Cotton',
    weavingDetails: 'Woven Zari Coin Motifs & Tissue Zari Border',
    colour: 'Muted Rosewood & Gold',
    colourHex: '#B68A82',
    sareeLength: '5.5 metres (plus 0.85m cream Chanderi blouse)',
    blouseDetails:
      '0.85 metre cream Chanderi silk-cotton running blouse piece included.',
    careInstructions: 'Dry clean recommended. Store wrapped in soft cotton.',
    shortDescription:
      'Airy muted rosewood Chanderi silk-cotton speckled with tiny gold ashrafi buttis and luminous tissue borders.',
    description:
      'Woven where pure silk warp meets breathable fine cotton weft, the Rosewood Ashrafi Chanderi brings poetic weightlessness to intimate courtyard afternoons.',
    craftNote:
      'Iconic Chanderi silk-cotton construction preserves delicate transparency alongside natural daytime breathability.',
    isSignature: false,
    createdAt: '2026-11-28',
    images: [
      {
        src: '/images/col-chanderi.jpg',
        alt: 'Woman wearing Rosewood Ashrafi Chanderi silk-cotton saree with cream blouse in sunny lime-plaster courtyard',
        caption: 'Airy Chanderi Drape',
      },
      {
        src: '/images/prod-vam-chanderi.jpg',
        alt: 'Translucent museum Chanderi weave illustrating gossamer silk-cotton translucency',
        caption: 'Silk-Cotton Sheerness',
      },
      {
        src: '/images/craft-handloom.jpg',
        alt: 'Traditional handloom shuttle and silk warp',
        caption: 'Handloom Interlacing',
      },
    ],
  },
  {
    id: 'vstr-17',
    slug: 'vermilion-tissue-chanderi-saree',
    name: 'Vermilion Sunburst Chanderi',
    collectionSlug: 'chanderi-sarees',
    collectionName: 'Chanderi Sarees',
    occasions: ['festive-celebrations'],
    price: 24800,
    fabric: 'Pure Silk-Cotton Chanderi',
    weavingDetails: 'Woven Avian Pallu Motifs & Contrast Zari Border',
    colour: 'Vermilion Coral & Saffron Gold',
    colourHex: '#D8432E',
    sareeLength: '5.5 metres (plus 0.85m vermilion silk-cotton blouse)',
    blouseDetails: '0.85 metre matching vermilion silk-cotton blouse fabric.',
    careInstructions: 'Dry clean only. Keep folded inside dry muslin.',
    shortDescription:
      'Luminous coral-vermilion Chanderi silk-cotton finished with sunlit saffron borders and playful woven pallu motifs.',
    description:
      'Celebrating crisp museum-grade Chanderi transparency, translucent coral yarns reveal subtle woven motifs across a contrasting warm saffron gold selvedge.',
    craftNote:
      'Fine handloom reed spacing imparts characteristic crispness across the diaphanous pallu.',
    isSignature: false,
    createdAt: '2026-11-12',
    images: [
      {
        src: '/images/prod-vam-chanderi.jpg',
        alt: 'Sheer vermilion and saffron gold Chanderi silk-cotton saree displaying translucent pallu motifs',
        caption: 'Sheer Pallu Transparency',
      },
      {
        src: '/images/detail-heritage-paithani.jpg',
        alt: 'Traditional saffron and crimson woven textile motif border',
        caption: 'Zari Selvedge Study',
      },
      {
        src: '/images/craft-silk-threads.jpg',
        alt: 'Dyed silk warp threads arranged on wooden beam',
        caption: 'Chanderi Warp Threads',
      },
    ],
  },
  {
    id: 'vstr-18',
    slug: 'unbleached-ivory-border-cotton',
    name: 'Unbleached Ivory Jamdani Cotton',
    collectionSlug: 'cotton-sarees',
    collectionName: 'Cotton Sarees',
    occasions: ['everyday-elegance'],
    price: 14500,
    fabric: 'Pure Handloom Unbleached Cotton',
    weavingDetails: 'Charcoal Geometric Border & Spaced Floral Butta',
    colour: 'Warm Ivory & Charcoal Indigo',
    colourHex: '#EAE1D3',
    sareeLength: '5.5 metres (plus 0.85m unbleached cotton blouse)',
    blouseDetails:
      '0.85 metre matching unbleached ivory handloom cotton blouse piece.',
    careInstructions:
      'Gentle cold hand wash using mild cleanser; dry out of harsh direct glare.',
    shortDescription:
      'Unbleached natural cotton woven with charcoal geometric borders for effortless understated days.',
    description:
      'Pure, honest texture defines the Unbleached Ivory Jamdani Cotton Saree—breathable handspun cotton framed along every border in rhythmic charcoal indigo geometry.',
    craftNote:
      'Woven from unbleached handspun yarns that soften naturally with each gentle laundering.',
    isSignature: false,
    createdAt: '2026-11-25',
    images: [
      {
        src: '/images/col-cotton.jpg',
        alt: 'Woman wearing an unbleached ivory handloom cotton saree with charcoal geometric borders',
        caption: 'Daylight Natural Drape',
      },
      {
        src: '/images/detail-cotton-jamdani.jpg',
        alt: 'Archival Bengal handspun cotton paisley Jamdani close-up',
        caption: 'Jamdani Paisley Motif',
      },
      {
        src: '/images/detail-indigo-jamdani.jpg',
        alt: 'Close-up geometric handloom cotton weave pattern',
        caption: 'Geometric Edge Weave',
      },
    ],
  },
  {
    id: 'vstr-19',
    slug: 'sand-olive-handloom-cotton-silk',
    name: 'Sand & Olive Striped Cotton-Silk',
    collectionSlug: 'cotton-sarees',
    collectionName: 'Cotton Sarees',
    occasions: ['everyday-elegance', 'festive-celebrations'],
    price: 18900,
    fabric: 'Handloom Mulberry Cotton-Silk Blend',
    weavingDetails: 'Woven Khadi Stripe & Subtle Gold Zari Selvedge',
    colour: 'Warm Sand, Olive & Gold',
    colourHex: '#D8CDB9',
    sareeLength: '5.5 metres (plus 0.85m matching striped blouse)',
    blouseDetails:
      '0.85 metre matching sand cotton-silk running blouse piece.',
    careInstructions: 'Dry clean first wash, gentle cold soak thereafter.',
    shortDescription:
      'Soft sand-ivory cotton-silk woven with olive linear stripes and an understated gold zari selvedge.',
    description:
      'Tailored for daytime architecture, art previews, and sunlit family luncheons, natural silk-cotton yarn creates crisp linear movement trimmed quietly with antique gold.',
    craftNote:
      'Balanced silk warp-to-cotton weft ratio breathes effortlessly while keeping pleats razor crisp.',
    isSignature: false,
    createdAt: '2026-12-02',
    images: [
      {
        src: '/images/occ-everyday.jpg',
        alt: 'Indian woman wearing a warm sand-ivory and olive striped handloom cotton-silk saree in daylight corridor',
        caption: 'Architectural Striped Weave',
      },
      {
        src: '/images/detail-cotton-jamdani.jpg',
        alt: 'Natural handwoven cotton textile specimen study',
        caption: 'Cotton Weave Grain',
      },
      {
        src: '/images/craft-silk-threads.jpg',
        alt: 'Unbleached ivory and sand yarn bobbins',
        caption: 'Warp Bobbins',
      },
    ],
  },
  {
    id: 'vstr-20',
    slug: 'charcoal-antique-zari-designer',
    name: 'Charcoal Geometric Zari Saree',
    collectionSlug: 'designer-sarees',
    collectionName: 'Designer Sarees',
    occasions: ['grand-occasions'],
    price: 44500,
    fabric: 'Pure Silk Crepe & Metallic Zari',
    weavingDetails: 'Diamond Zari Geometric Border & Wine Contrast Blouse',
    colour: 'Dark Charcoal & Wine',
    colourHex: '#2E2E30',
    sareeLength: '5.5 metres (plus 0.85m deep wine silk blouse)',
    blouseDetails:
      '0.85 metre deep wine raw silk blouse piece with geometric border cuff.',
    careInstructions: 'Dry clean only.',
    shortDescription:
      'Architectural dark charcoal silk crepe bordered in rhythmic antique gold diamonds with deep wine pairing.',
    description:
      'Composing bold shadow against antique warmth, dark charcoal-slate silk falls with liquid fluidity into finely patterned metallic diamond borders and deep wine pairing.',
    craftNote:
      'Precision weave density achieves graceful ankle-length sweep for formal evening receptions.',
    isSignature: false,
    createdAt: '2026-12-04',
    images: [
      {
        src: '/images/occ-grand.jpg',
        alt: 'Indian woman wearing a charcoal-slate silk crepe designer saree with antique gold geometric border and wine blouse',
        caption: 'Evening Reception Drape',
      },
      {
        src: '/images/craft-zari-border.jpg',
        alt: 'Macro detail of geometric gold metallic border craft',
        caption: 'Geometric Zari Edge',
      },
      {
        src: '/images/craft-handloom.jpg',
        alt: 'Handloom wooden shuttle weave crafting metallic borders',
        caption: 'Border Weave Detail',
      },
    ],
  },
  {
    id: 'vstr-21',
    slug: 'espresso-bronze-zardozi-saree',
    name: 'Espresso Bronze Zardozi Saree',
    collectionSlug: 'designer-sarees',
    collectionName: 'Designer Sarees',
    occasions: ['grand-occasions', 'wedding'],
    price: 49200,
    fabric: 'Pure Silk Crepe & Hand Zardozi',
    weavingDetails: 'Narrow Bronze Zardozi Embroidery & Wine Contrast',
    colour: 'Deep Espresso Bronze & Wine',
    colourHex: '#3A2721',
    sareeLength: '5.5 metres (plus 0.85m deep wine silk blouse)',
    blouseDetails: '0.85 metre contrasting deep wine pure silk blouse fabric.',
    careInstructions: 'Dry clean exclusively. Store wrapped in unbleached muslin.',
    shortDescription:
      'Dark espresso silk crepe finished with delicate bronze zardozi hand-work and rich wine tones.',
    description:
      'Quietly commanding in warm espresso pigment aligned with our signature VASTRAM palette, fluid silk drapes across architectural limestone lines with bronze embroidered edges.',
    craftNote:
      'Intricate antique bronze bead and thread zardozi border sits cleanly along lightweight silk crepe.',
    isSignature: false,
    createdAt: '2026-11-15',
    images: [
      {
        src: '/images/col-designer.jpg',
        alt: 'Indian woman wearing the Espresso Bronze Zardozi Saree with wine blouse inside serene limestone colonnade',
        caption: 'Minimalist Couture Drape',
      },
      {
        src: '/images/craft-zari-border.jpg',
        alt: 'Macro detail of deep wine silk and antique bronze-gold metallic craft',
        caption: 'Metallic Detailing',
      },
      {
        src: '/images/craft-silk-threads.jpg',
        alt: 'Deep wine and gold mulberry silk bobbins on wooden handloom',
        caption: 'Silk Yarn Dyeing',
      },
    ],
  },
];
