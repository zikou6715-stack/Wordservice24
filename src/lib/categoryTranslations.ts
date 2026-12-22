import { AppLanguage, VerificationStatus } from '../types';
import { DEFAULT_CATEGORIES } from '../data/defaultCategories';

const ARABIC_MSA_CATEGORY_NAMES = new Map<string, string>(
  DEFAULT_CATEGORIES.map((c) => [c.id, c.name])
);

export const CATEGORY_TRANSLATIONS: Record<string, { fr: string; en: string }> = {
  // 1. Building & Home Maintenance
  'group-home-maintenance': {
    fr: 'Bâtiment et maintenance',
    en: 'Construction & Home Maintenance',
  },
  'wood-carpenter': {
    fr: 'Menuisier (bois et meubles)',
    en: 'Carpenter (Wood & Furniture)',
  },
  carpentry: {
    fr: 'Menuiserie et aluminium',
    en: 'Carpentry & Aluminum',
  },
  'aluminum-pvc': {
    fr: 'Aluminium, PVC et fenêtres',
    en: 'Aluminum, PVC & Windows',
  },
  'plumbing-heating': {
    fr: 'Plomberie et chauffage',
    en: 'Plumbing & Heating',
  },
  electrical: {
    fr: 'Électricité et maintenance',
    en: 'Electrical Services',
  },
  hvac: {
    fr: 'Climatisation et froid',
    en: 'AC & Refrigeration',
  },
  'water-heater-gas': {
    fr: 'Chauffe-eau et gaz domestique',
    en: 'Water Heaters & Home Gas',
  },
  'appliance-repair': {
    fr: 'Réparation électroménager',
    en: 'Home Appliance Repair',
  },
  'satellite-tv': {
    fr: 'Installation parabole et TV',
    en: 'Satellite Dish & TV Setup',
  },
  'welding-ironwork': {
    fr: 'Soudure et ferronnerie',
    en: 'Welding & Iron Doors',
  },
  'welding-stainless': {
    fr: 'Ferronnerie d’art et inox',
    en: 'Artistic Ironwork & Stainless Steel',
  },
  'glass-glazing': {
    fr: 'Vitrerie et miroirs',
    en: 'Glass & Mirrors',
  },
  'painting-decor': {
    fr: 'Peinture, décor et plâtre',
    en: 'Painting, Decor & Plaster',
  },
  'gypsum-plaster': {
    fr: 'Plâtre et faux plafonds',
    en: 'Gypsum & False Ceilings',
  },
  construction: {
    fr: 'Bâtiment et travaux généraux',
    en: 'Construction & General Works',
  },
  'tiling-insulation': {
    fr: 'Carrelage et étanchéité',
    en: 'Tiling & Waterproofing',
  },
  'sanitary-marble': {
    fr: 'Marbre et granit',
    en: 'Marble & Granite',
  },
  'solar-energy': {
    fr: 'Énergie solaire',
    en: 'Solar Energy',
  },
  'curtains-blinds': {
    fr: 'Rideaux, stores et voilages',
    en: 'Curtains & Blinds',
  },
  'pool-maintenance': {
    fr: 'Construction et entretien piscines',
    en: 'Pool Building & Maintenance',
  },

  // 2. Cleaning, Home & Gardens
  'group-cleaning-home': {
    fr: 'Nettoyage, maison et jardins',
    en: 'Cleaning, Home & Gardens',
  },
  cleaning: {
    fr: 'Nettoyage et désinfection',
    en: 'Cleaning & Sanitization',
  },
  'carpet-sofa-cleaning': {
    fr: 'Lavage tapis, salons et canapés',
    en: 'Carpet & Sofa Steam Cleaning',
  },
  'water-tank-cleaning': {
    fr: 'Nettoyage citernes et réservoirs',
    en: 'Water Tank Cleaning',
  },
  'pest-control': {
    fr: 'Lutte anti-nuisibles',
    en: 'Pest Control',
  },
  gardening: {
    fr: 'Jardinage et espaces verts',
    en: 'Gardening & Landscaping',
  },
  'home-help': {
    fr: 'Aide ménagère et familiale',
    en: 'Home Help & Housekeeping',
  },
  'ironing-laundry': {
    fr: 'Pressing, lavage et repassage',
    en: 'Laundry & Ironing',
  },
  'house-moving-packing': {
    fr: 'Démontage, montage et emballage',
    en: 'Furniture Assembly & Packing',
  },

  // 3. Auto, Transport & Delivery
  'group-auto-transport': {
    fr: 'Auto, transport et livraison',
    en: 'Auto, Transport & Delivery',
  },
  'auto-service': {
    fr: 'Mécanique et électricité auto',
    en: 'Auto Mechanics & Electrical',
  },
  'auto-body-paint': {
    fr: 'Tôlerie et peinture auto',
    en: 'Auto Body & Paint',
  },
  'tire-wheel-service': {
    fr: 'Pneus, équilibrage et parallélisme',
    en: 'Tires & Wheel Alignment',
  },
  'auto-glass': {
    fr: 'Pare-brise et vitrage auto',
    en: 'Auto Glass & Windshields',
  },
  'auto-ac': {
    fr: 'Climatisation automobile',
    en: 'Auto Air Conditioning',
  },
  'motorcycle-repair': {
    fr: 'Réparation motos et scooters',
    en: 'Motorcycle & Scooter Repair',
  },
  'car-wash': {
    fr: 'Lavage et polissage auto',
    en: 'Car Wash & Detailing',
  },
  'roadside-towing': {
    fr: 'Dépannage et remorquage',
    en: 'Roadside Assistance & Towing',
  },
  'moving-transport': {
    fr: 'Déménagement et fret',
    en: 'Moving & Freight',
  },
  'truck-rental': {
    fr: 'Location camions avec chauffeur',
    en: 'Truck & Van Rental with Driver',
  },
  'courier-delivery': {
    fr: 'Livraison express et colis',
    en: 'Express Courier & Delivery',
  },
  'private-driver': {
    fr: 'Chauffeur privé et transferts',
    en: 'Private Driver & Airport Transfers',
  },

  // 4. Digital & Tech Services
  'group-digital-tech': {
    fr: 'Services numériques et tech',
    en: 'Digital & Tech Services',
  },
  'digital-it': {
    fr: 'Développement web et mobile',
    en: 'Web & App Development',
  },
  'computer-phone-repair': {
    fr: 'Réparation PC et téléphones',
    en: 'Computer & Phone Repair',
  },
  'printer-copier-repair': {
    fr: 'Réparation imprimantes et copieurs',
    en: 'Printer & Copier Repair',
  },
  'networks-cctv': {
    fr: 'Réseaux et caméras de surveillance',
    en: 'Networks & CCTV Cameras',
  },
  'smart-home-intercom': {
    fr: 'Interphone et portes automatiques',
    en: 'Intercom & Automatic Gates',
  },
  'marketing-social': {
    fr: 'Marketing digital et réseaux sociaux',
    en: 'Digital Marketing & Social Media',
  },
  'design-media': {
    fr: 'Design graphique, impression et photo',
    en: 'Graphic Design, Print & Photo',
  },
  'video-editing-content': {
    fr: 'Montage vidéo et création contenu',
    en: 'Video Editing & Content Creation',
  },

  // 5. Health & Personal Care
  'group-health-care': {
    fr: 'Santé et soins personnels',
    en: 'Health & Personal Care',
  },
  'health-care': {
    fr: 'Soins infirmiers et kinésithérapie',
    en: 'Home Nursing & Physiotherapy',
  },
  'elderly-child-care': {
    fr: 'Garde d’enfants et aide aux seniors',
    en: 'Elderly & Child Care',
  },
  'hijama-massage': {
    fr: 'Massage thérapeutique et hijama',
    en: 'Therapeutic Massage & Cupping',
  },
  'nutrition-coach': {
    fr: 'Nutritionniste et diététique',
    en: 'Nutrition & Diet Coaching',
  },
  'barber-beauty': {
    fr: 'Coiffure, barbier et beauté',
    en: 'Barber, Hair & Beauty',
  },
  'brides-makeup-henna': {
    fr: 'Maquillage mariée et henné',
    en: 'Bridal Makeup & Henna',
  },
  'fitness-coaching': {
    fr: 'Coaching sportif et fitness',
    en: 'Personal Training & Fitness',
  },

  // 6. Education & Training
  'group-education': {
    fr: 'Éducation et formation',
    en: 'Education & Training',
  },
  education: {
    fr: 'Cours particuliers et soutien scolaire',
    en: 'Private Tutoring & Support',
  },
  'languages-training': {
    fr: 'Langues et formation pro',
    en: 'Languages & Vocational Training',
  },
  'quran-arabic': {
    fr: 'Coran et langue arabe',
    en: 'Quran & Arabic Lessons',
  },
  'music-arts': {
    fr: 'Musique et arts',
    en: 'Music & Arts Lessons',
  },
  'kids-daycare': {
    fr: 'Crèches et jardins d’enfants',
    en: 'Daycare & Preschool',
  },
  'driving-school': {
    fr: 'Auto-école',
    en: 'Driving School',
  },

  // 7. Business, Legal & Accounting
  'group-business-legal': {
    fr: 'Affaires, droit et comptabilité',
    en: 'Business, Legal & Accounting',
  },
  accounting: {
    fr: 'Comptabilité et fiscalité',
    en: 'Accounting & Tax Filing',
  },
  legal: {
    fr: 'Services juridiques et avocats',
    en: 'Legal Services & Lawyers',
  },
  'bailiff-notary': {
    fr: 'Notaire et huissier de justice',
    en: 'Notary & Bailiff',
  },
  'translation-writing': {
    fr: 'Traduction assermentée et rédaction',
    en: 'Sworn Translation & Writing',
  },
  'architect-engineering': {
    fr: 'Architecte et bureaux d’études',
    en: 'Architect & Engineering',
  },
  'customs-import': {
    fr: 'Dédouanement et import-export',
    en: 'Customs & Import-Export',
  },
  'insurance-broker': {
    fr: 'Courtage en assurance',
    en: 'Insurance Broker',
  },
  'real-estate': {
    fr: 'Immobilier et gestion de biens',
    en: 'Real Estate & Property Management',
  },

  // 8. Events, Food & Hospitality
  'group-events-food': {
    fr: 'Événements, cuisine et réception',
    en: 'Events, Catering & Hospitality',
  },
  events: {
    fr: 'Organisation d’événements et mariages',
    en: 'Event & Wedding Planning',
  },
  'wedding-hall-tents': {
    fr: 'Salles des fêtes, tentes et chaises',
    en: 'Event Halls, Tents & Seating',
  },
  'catering-pastry': {
    fr: 'Traiteur et pâtisserie traditionnelle',
    en: 'Catering & Traditional Pastry',
  },
  'home-baker-cakes': {
    fr: 'Gâteaux et pâtisserie maison',
    en: 'Custom Cakes & Home Baking',
  },
  'waiters-serving': {
    fr: 'Serveurs et service traiteur',
    en: 'Waiters & Hospitality Staff',
  },
  'sound-video-events': {
    fr: 'Son, éclairage et vidéo événementielle',
    en: 'Event Sound, Lighting & Video',
  },
  'traditional-band-dj': {
    fr: 'DJ et groupes musicaux',
    en: 'DJ & Live Bands',
  },

  // 9. Agriculture & Specialized Services
  'group-agriculture-other': {
    fr: 'Agriculture et services spécialisés',
    en: 'Agriculture & Specialized',
  },
  'agriculture-services': {
    fr: 'Travaux agricoles et forage',
    en: 'Agriculture & Well Drilling',
  },
  'olive-press-harvest': {
    fr: 'Récolte olives, dattes et saisons',
    en: 'Olive, Date & Seasonal Harvest',
  },
  'tractor-farm-equipment': {
    fr: 'Location tracteurs et matériel agricole',
    en: 'Tractor & Farm Equipment Rental',
  },
  'furniture-upholstery': {
    fr: 'Tapisserie et rembourrage meubles',
    en: 'Furniture Upholstery',
  },
  'tailoring-sewing': {
    fr: 'Couture et confection',
    en: 'Tailoring & Sewing',
  },
  'shoe-bag-repair': {
    fr: 'Cordonnerie et réparation sacs',
    en: 'Shoe & Bag Repair',
  },
  'watch-jewelry-repair': {
    fr: 'Réparation montres et bijoux',
    en: 'Watch & Jewelry Repair',
  },
  'locksmith-security': {
    fr: 'Serrurerie, clés et gardiennage',
    en: 'Locksmith, Keys & Security',
  },
  'pet-care': {
    fr: 'Soins animaux et vétérinaire',
    en: 'Pet Care & Veterinary',
  },
  // Added global high-demand services
  'elevator-maintenance': {
    fr: 'Maintenance ascenseurs et escalators',
    en: 'Elevator & Escalator Maintenance',
  },
  'generator-ups': {
    fr: 'Groupes électrogènes et onduleurs',
    en: 'Generators & UPS Repair',
  },
  'handyman-general': {
    fr: 'Bricolage et petits travaux',
    en: 'General Handyman',
  },
  'roof-gutter-repair': {
    fr: 'Toiture, gouttières et fuites',
    en: 'Roof, Gutter & Leak Repair',
  },
  'kitchen-bathroom-remodel': {
    fr: 'Rénovation cuisines et salles de bain',
    en: 'Kitchen & Bath Remodeling',
  },
  'facade-window-clean': {
    fr: 'Nettoyage vitres et façades',
    en: 'Window & Facade Cleaning',
  },
  'post-construction-clean': {
    fr: 'Nettoyage après chantier',
    en: 'Post-Construction Cleaning',
  },
  'tree-trimming': {
    fr: 'Élagage et évacuation déchets',
    en: 'Tree Trimming & Waste Removal',
  },
  'car-rental': {
    fr: 'Location de voitures',
    en: 'Car Rental',
  },
  'ev-charger-install': {
    fr: 'Installation bornes de recharge VE',
    en: 'EV Charger Installation',
  },
  'heavy-equipment': {
    fr: 'Location engins de chantier',
    en: 'Heavy Equipment Rental',
  },
  'intl-shipping': {
    fr: 'Fret et expédition internationale',
    en: 'International Shipping & Cargo',
  },
  'cybersecurity-backup': {
    fr: 'Cybersécurité et sauvegarde',
    en: 'Cybersecurity & Data Backup',
  },
  'seo-analytics': {
    fr: 'SEO et publicité en ligne',
    en: 'SEO & Paid Ads',
  },
  'ecommerce-setup': {
    fr: 'Création boutiques en ligne',
    en: 'E-commerce Store Setup',
  },
  'data-recovery': {
    fr: 'Récupération de données',
    en: 'Data Recovery',
  },
  'home-doctor': {
    fr: 'Médecin à domicile',
    en: 'Home Visit Doctor',
  },
  'dental-care': {
    fr: 'Soins et esthétique dentaire',
    en: 'Dental Care',
  },
  'lab-tests-home': {
    fr: 'Analyses médicales à domicile',
    en: 'Home Lab Tests',
  },
  'mental-health': {
    fr: 'Soutien psychologique et thérapie',
    en: 'Therapy & Counseling',
  },
  'optical-glasses': {
    fr: 'Optique et lunettes médicales',
    en: 'Optician & Eyeglasses',
  },
  'programming-courses': {
    fr: 'Cours de programmation et IA',
    en: 'Coding & AI Courses',
  },
  'university-thesis': {
    fr: 'Soutien universitaire et mémoires',
    en: 'Academic Tutoring & Thesis Help',
  },
  'visa-immigration': {
    fr: 'Visas et immigration',
    en: 'Visa & Immigration Services',
  },
  'company-formation': {
    fr: 'Création d’entreprises et licences',
    en: 'Business Setup & Licensing',
  },
  'hr-recruitment': {
    fr: 'Recrutement et ressources humaines',
    en: 'Recruitment & HR Services',
  },
  'floral-balloon-decor': {
    fr: 'Fleurs, ballons et décor de fête',
    en: 'Flowers, Balloons & Event Decor',
  },
  'chef-at-home': {
    fr: 'Chef cuisinier à domicile',
    en: 'Private Chef at Home',
  },
  'travel-tourism': {
    fr: 'Agence de voyages et excursions',
    en: 'Travel Agency & Tours',
  },
  'water-delivery': {
    fr: 'Livraison d’eau et citernes',
    en: 'Water Tanker & Delivery',
  },
};

export const TUNISIA_GOVERNORATE_TRANSLATIONS: Record<string, { fr: string; en: string }> = {
  tunis: { fr: 'Tunis', en: 'Tunis' },
  ariana: { fr: 'Ariana', en: 'Ariana' },
  'ben-arous': { fr: 'Ben Arous', en: 'Ben Arous' },
  manouba: { fr: 'La Manouba', en: 'Manouba' },
  nabeul: { fr: 'Nabeul', en: 'Nabeul' },
  zaghouan: { fr: 'Zaghouan', en: 'Zaghouan' },
  bizerte: { fr: 'Bizerte', en: 'Bizerte' },
  beja: { fr: 'Béja', en: 'Beja' },
  jendouba: { fr: 'Jendouba', en: 'Jendouba' },
  kef: { fr: 'Le Kef', en: 'Kef' },
  siliana: { fr: 'Siliana', en: 'Siliana' },
  sousse: { fr: 'Sousse', en: 'Sousse' },
  monastir: { fr: 'Monastir', en: 'Monastir' },
  mahdia: { fr: 'Mahdia', en: 'Mahdia' },
  sfax: { fr: 'Sfax', en: 'Sfax' },
  kairouan: { fr: 'Kairouan', en: 'Kairouan' },
  kasserine: { fr: 'Kasserine', en: 'Kasserine' },
  'sidi-bouzid': { fr: 'Sidi Bouzid', en: 'Sidi Bouzid' },
  gabes: { fr: 'Gabès', en: 'Gabes' },
  medenine: { fr: 'Médenine', en: 'Medenine' },
  tataouine: { fr: 'Tataouine', en: 'Tataouine' },
  gafsa: { fr: 'Gafsa', en: 'Gafsa' },
  tozeur: { fr: 'Tozeur', en: 'Tozeur' },
  kebili: { fr: 'Kébili', en: 'Kebili' },
};

export function getCategoryName(
  categoryId: string | undefined | null,
  fallbackName: string,
  lang: AppLanguage
): string {
  if (!categoryId) return fallbackName;
  if (lang === 'ar') {
    return ARABIC_MSA_CATEGORY_NAMES.get(categoryId) || fallbackName;
  }
  const entry = CATEGORY_TRANSLATIONS[categoryId];
  if (!entry) return fallbackName;
  return lang === 'fr' ? entry.fr : entry.en;
}

export function getCategorySearchText(
  categoryId: string,
  arabicName: string,
  arabicDesc?: string
): string {
  const msaName = ARABIC_MSA_CATEGORY_NAMES.get(categoryId) || '';
  const entry = CATEGORY_TRANSLATIONS[categoryId];
  return [msaName, arabicName, entry?.fr || '', entry?.en || '', arabicDesc || '']
    .filter(Boolean)
    .join(' ');
}

export function getGovernorateLabel(
  governorateId: string | undefined | null,
  fallbackName: string,
  lang: AppLanguage
): string {
  if (lang === 'ar' || !governorateId) return fallbackName;
  const tn = TUNISIA_GOVERNORATE_TRANSLATIONS[governorateId];
  if (tn) {
    return lang === 'fr' ? tn.fr : tn.en;
  }
  return fallbackName;
}

export function getVerificationLabel(status: VerificationStatus, lang: AppLanguage): string {
  if (lang === 'fr') {
    if (status === 'approved') return 'Vérifié';
    if (status === 'rejected') return 'Refusé';
    return 'En cours de vérification';
  }
  if (lang === 'en') {
    if (status === 'approved') return 'Verified';
    if (status === 'rejected') return 'Rejected';
    return 'Pending review';
  }
  if (status === 'approved') return 'معتمد';
  if (status === 'rejected') return 'مرفوض';
  return 'قيد المراجعة';
}
