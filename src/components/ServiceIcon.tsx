import React from 'react';
import {
  Apple,
  Armchair,
  ArrowUpDown,
  Baby,
  Bath,
  BatteryCharging,
  Bike,
  BookOpen,
  Brain,
  Briefcase,
  Bug,
  Building2,
  CakeSlice,
  Calculator,
  CalendarCheck,
  Camera,
  Car,
  CarFront,
  Cctv,
  ChefHat,
  Clapperboard,
  Code2,
  Coffee,
  Compass,
  Cpu,
  Droplets,
  Dumbbell,
  FileSignature,
  FileText,
  Flame,
  FlaskConical,
  Flower2,
  Footprints,
  Gem,
  Glasses,
  Globe,
  GraduationCap,
  Hammer,
  HandHeart,
  HardDrive,
  Headphones,
  HeartPulse,
  Home,
  KeyRound,
  Languages,
  Laptop,
  Layers,
  Megaphone,
  Mic2,
  Music,
  PackageCheck,
  Paintbrush,
  Palette,
  PanelTop,
  PartyPopper,
  PawPrint,
  Plane,
  Printer,
  Scale,
  Scissors,
  Shield,
  ShieldCheck,
  Ship,
  Shirt,
  ShoppingBag,
  Smartphone,
  Smile,
  Snowflake,
  Sparkles,
  SprayCan,
  Sprout,
  Stethoscope,
  Sun,
  Tent,
  Tractor,
  Trees,
  TrendingUp,
  Truck,
  Tv,
  Umbrella,
  Users,
  UtensilsCrossed,
  WashingMachine,
  Watch,
  Waves,
  Wheat,
  Wifi,
  Wind,
  Wrench,
  Zap,
  type LucideIcon,
} from 'lucide-react';

interface IconStyle {
  Icon: LucideIcon;
  bg: string;
  color: string;
}

const BY_CATEGORY_ID: Record<string, IconStyle> = {
  // 1. البناء والصيانة المنزلية
  'group-home-maintenance': { Icon: Building2, bg: 'bg-orange-50', color: 'text-orange-600' },
  'wood-carpenter': { Icon: Hammer, bg: 'bg-amber-50', color: 'text-amber-700' },
  carpentry: { Icon: Hammer, bg: 'bg-amber-50', color: 'text-amber-700' },
  'aluminum-pvc': { Icon: PanelTop, bg: 'bg-sky-50', color: 'text-sky-700' },
  'plumbing-heating': { Icon: Droplets, bg: 'bg-cyan-50', color: 'text-cyan-600' },
  electrical: { Icon: Zap, bg: 'bg-amber-50', color: 'text-amber-500' },
  hvac: { Icon: Snowflake, bg: 'bg-sky-50', color: 'text-sky-500' },
  'water-heater-gas': { Icon: Flame, bg: 'bg-orange-50', color: 'text-orange-500' },
  'appliance-repair': { Icon: WashingMachine, bg: 'bg-indigo-50', color: 'text-indigo-600' },
  'satellite-tv': { Icon: Tv, bg: 'bg-violet-50', color: 'text-violet-600' },
  'welding-ironwork': { Icon: Flame, bg: 'bg-red-50', color: 'text-red-600' },
  'welding-stainless': { Icon: Shield, bg: 'bg-slate-100', color: 'text-slate-700' },
  'glass-glazing': { Icon: Sparkles, bg: 'bg-sky-50', color: 'text-sky-600' },
  'painting-decor': { Icon: Paintbrush, bg: 'bg-fuchsia-50', color: 'text-fuchsia-600' },
  'gypsum-plaster': { Icon: Layers, bg: 'bg-purple-50', color: 'text-purple-600' },
  construction: { Icon: Building2, bg: 'bg-orange-50', color: 'text-orange-700' },
  'tiling-insulation': { Icon: Layers, bg: 'bg-stone-100', color: 'text-stone-700' },
  'sanitary-marble': { Icon: Gem, bg: 'bg-slate-100', color: 'text-slate-600' },
  'solar-energy': { Icon: Sun, bg: 'bg-yellow-50', color: 'text-yellow-600' },
  'curtains-blinds': { Icon: Home, bg: 'bg-rose-50', color: 'text-rose-600' },
  'pool-maintenance': { Icon: Waves, bg: 'bg-cyan-50', color: 'text-cyan-500' },

  // 2. التنظيف والمنزل والحدائق
  'group-cleaning-home': { Icon: Sparkles, bg: 'bg-teal-50', color: 'text-teal-600' },
  cleaning: { Icon: SprayCan, bg: 'bg-cyan-50', color: 'text-cyan-600' },
  'carpet-sofa-cleaning': { Icon: Sparkles, bg: 'bg-teal-50', color: 'text-teal-600' },
  'water-tank-cleaning': { Icon: Droplets, bg: 'bg-blue-50', color: 'text-blue-600' },
  'pest-control': { Icon: Bug, bg: 'bg-lime-50', color: 'text-lime-700' },
  gardening: { Icon: Sprout, bg: 'bg-emerald-50', color: 'text-emerald-600' },
  'home-help': { Icon: Home, bg: 'bg-teal-50', color: 'text-teal-700' },
  'ironing-laundry': { Icon: Shirt, bg: 'bg-sky-50', color: 'text-sky-600' },
  'house-moving-packing': { Icon: PackageCheck, bg: 'bg-amber-50', color: 'text-amber-600' },

  // 3. السيارات والنقل والتوصيل
  'group-auto-transport': { Icon: Car, bg: 'bg-blue-50', color: 'text-blue-600' },
  'auto-service': { Icon: Wrench, bg: 'bg-blue-50', color: 'text-blue-700' },
  'auto-body-paint': { Icon: Paintbrush, bg: 'bg-indigo-50', color: 'text-indigo-600' },
  'tire-wheel-service': { Icon: Car, bg: 'bg-slate-100', color: 'text-slate-700' },
  'auto-glass': { Icon: CarFront, bg: 'bg-sky-50', color: 'text-sky-600' },
  'auto-ac': { Icon: Wind, bg: 'bg-cyan-50', color: 'text-cyan-600' },
  'motorcycle-repair': { Icon: Bike, bg: 'bg-red-50', color: 'text-red-600' },
  'car-wash': { Icon: Droplets, bg: 'bg-blue-50', color: 'text-blue-500' },
  'roadside-towing': { Icon: Truck, bg: 'bg-orange-50', color: 'text-orange-600' },
  'moving-transport': { Icon: Truck, bg: 'bg-indigo-50', color: 'text-indigo-600' },
  'truck-rental': { Icon: Truck, bg: 'bg-amber-50', color: 'text-amber-700' },
  'courier-delivery': { Icon: PackageCheck, bg: 'bg-emerald-50', color: 'text-emerald-600' },
  'private-driver': { Icon: CarFront, bg: 'bg-blue-50', color: 'text-blue-600' },

  // 4. الخدمات الرقمية والتقنية
  'group-digital-tech': { Icon: Laptop, bg: 'bg-violet-50', color: 'text-violet-600' },
  'digital-it': { Icon: Code2, bg: 'bg-indigo-50', color: 'text-indigo-600' },
  'computer-phone-repair': { Icon: Smartphone, bg: 'bg-blue-50', color: 'text-blue-600' },
  'printer-copier-repair': { Icon: Printer, bg: 'bg-slate-100', color: 'text-slate-700' },
  'networks-cctv': { Icon: Cctv, bg: 'bg-violet-50', color: 'text-violet-700' },
  'smart-home-intercom': { Icon: Wifi, bg: 'bg-cyan-50', color: 'text-cyan-700' },
  'marketing-social': { Icon: Megaphone, bg: 'bg-pink-50', color: 'text-pink-600' },
  'design-media': { Icon: Palette, bg: 'bg-fuchsia-50', color: 'text-fuchsia-600' },
  'video-editing-content': { Icon: Clapperboard, bg: 'bg-purple-50', color: 'text-purple-600' },

  // 5. الصحة والرعاية الشخصية
  'group-health-care': { Icon: HeartPulse, bg: 'bg-rose-50', color: 'text-rose-600' },
  'health-care': { Icon: HeartPulse, bg: 'bg-rose-50', color: 'text-rose-600' },
  'elderly-child-care': { Icon: Baby, bg: 'bg-pink-50', color: 'text-pink-600' },
  'hijama-massage': { Icon: HandHeart, bg: 'bg-teal-50', color: 'text-teal-600' },
  'nutrition-coach': { Icon: Apple, bg: 'bg-emerald-50', color: 'text-emerald-600' },
  'barber-beauty': { Icon: Scissors, bg: 'bg-pink-50', color: 'text-pink-600' },
  'brides-makeup-henna': { Icon: Gem, bg: 'bg-fuchsia-50', color: 'text-fuchsia-600' },
  'fitness-coaching': { Icon: Dumbbell, bg: 'bg-orange-50', color: 'text-orange-600' },

  // 6. التعليم والتكوين
  'group-education': { Icon: GraduationCap, bg: 'bg-indigo-50', color: 'text-indigo-600' },
  education: { Icon: GraduationCap, bg: 'bg-indigo-50', color: 'text-indigo-600' },
  'languages-training': { Icon: Languages, bg: 'bg-blue-50', color: 'text-blue-600' },
  'quran-arabic': { Icon: BookOpen, bg: 'bg-emerald-50', color: 'text-emerald-700' },
  'music-arts': { Icon: Music, bg: 'bg-purple-50', color: 'text-purple-600' },
  'kids-daycare': { Icon: Smile, bg: 'bg-amber-50', color: 'text-amber-600' },
  'driving-school': { Icon: CarFront, bg: 'bg-sky-50', color: 'text-sky-700' },

  // 7. الأعمال والقانون والمحاسبة
  'group-business-legal': { Icon: Scale, bg: 'bg-slate-100', color: 'text-slate-700' },
  accounting: { Icon: Calculator, bg: 'bg-emerald-50', color: 'text-emerald-700' },
  legal: { Icon: Scale, bg: 'bg-slate-100', color: 'text-slate-800' },
  'bailiff-notary': { Icon: FileSignature, bg: 'bg-indigo-50', color: 'text-indigo-700' },
  'translation-writing': { Icon: FileText, bg: 'bg-blue-50', color: 'text-blue-700' },
  'architect-engineering': { Icon: Compass, bg: 'bg-orange-50', color: 'text-orange-700' },
  'customs-import': { Icon: Ship, bg: 'bg-sky-50', color: 'text-sky-700' },
  'insurance-broker': { Icon: ShieldCheck, bg: 'bg-teal-50', color: 'text-teal-700' },
  'real-estate': { Icon: KeyRound, bg: 'bg-amber-50', color: 'text-amber-700' },

  // 8. المناسبات والطبخ والضيافة
  'group-events-food': { Icon: CalendarCheck, bg: 'bg-pink-50', color: 'text-pink-600' },
  events: { Icon: PartyPopper, bg: 'bg-pink-50', color: 'text-pink-600' },
  'wedding-hall-tents': { Icon: Tent, bg: 'bg-rose-50', color: 'text-rose-600' },
  'catering-pastry': { Icon: UtensilsCrossed, bg: 'bg-orange-50', color: 'text-orange-600' },
  'home-baker-cakes': { Icon: CakeSlice, bg: 'bg-pink-50', color: 'text-pink-500' },
  'waiters-serving': { Icon: Coffee, bg: 'bg-amber-50', color: 'text-amber-700' },
  'sound-video-events': { Icon: Mic2, bg: 'bg-violet-50', color: 'text-violet-600' },
  'traditional-band-dj': { Icon: Headphones, bg: 'bg-purple-50', color: 'text-purple-600' },

  // 9. الفلاحة والخدمات المتخصصة
  'group-agriculture-other': { Icon: Trees, bg: 'bg-emerald-50', color: 'text-emerald-700' },
  'agriculture-services': { Icon: Trees, bg: 'bg-emerald-50', color: 'text-emerald-700' },
  'olive-press-harvest': { Icon: Wheat, bg: 'bg-lime-50', color: 'text-lime-700' },
  'tractor-farm-equipment': { Icon: Tractor, bg: 'bg-green-50', color: 'text-green-700' },
  'furniture-upholstery': { Icon: Armchair, bg: 'bg-amber-50', color: 'text-amber-700' },
  'tailoring-sewing': { Icon: Scissors, bg: 'bg-fuchsia-50', color: 'text-fuchsia-600' },
  'shoe-bag-repair': { Icon: Footprints, bg: 'bg-stone-100', color: 'text-stone-700' },
  'watch-jewelry-repair': { Icon: Watch, bg: 'bg-yellow-50', color: 'text-yellow-700' },
  'locksmith-security': { Icon: KeyRound, bg: 'bg-slate-100', color: 'text-slate-700' },
  'pet-care': { Icon: PawPrint, bg: 'bg-rose-50', color: 'text-rose-500' },

  // Additional high-demand global services
  'elevator-maintenance': { Icon: ArrowUpDown, bg: 'bg-slate-100', color: 'text-slate-700' },
  'generator-ups': { Icon: BatteryCharging, bg: 'bg-amber-50', color: 'text-amber-600' },
  'handyman-general': { Icon: Hammer, bg: 'bg-orange-50', color: 'text-orange-600' },
  'roof-gutter-repair': { Icon: Umbrella, bg: 'bg-sky-50', color: 'text-sky-700' },
  'kitchen-bathroom-remodel': { Icon: Bath, bg: 'bg-cyan-50', color: 'text-cyan-600' },
  'facade-window-clean': { Icon: Sparkles, bg: 'bg-sky-50', color: 'text-sky-600' },
  'post-construction-clean': { Icon: SprayCan, bg: 'bg-teal-50', color: 'text-teal-700' },
  'tree-trimming': { Icon: Trees, bg: 'bg-green-50', color: 'text-green-700' },
  'car-rental': { Icon: KeyRound, bg: 'bg-blue-50', color: 'text-blue-600' },
  'ev-charger-install': { Icon: BatteryCharging, bg: 'bg-emerald-50', color: 'text-emerald-600' },
  'heavy-equipment': { Icon: Truck, bg: 'bg-amber-50', color: 'text-amber-700' },
  'intl-shipping': { Icon: Ship, bg: 'bg-indigo-50', color: 'text-indigo-600' },
  'cybersecurity-backup': { Icon: ShieldCheck, bg: 'bg-emerald-50', color: 'text-emerald-700' },
  'seo-analytics': { Icon: TrendingUp, bg: 'bg-blue-50', color: 'text-blue-600' },
  'ecommerce-setup': { Icon: ShoppingBag, bg: 'bg-violet-50', color: 'text-violet-600' },
  'data-recovery': { Icon: HardDrive, bg: 'bg-slate-100', color: 'text-slate-700' },
  'home-doctor': { Icon: Stethoscope, bg: 'bg-rose-50', color: 'text-rose-600' },
  'dental-care': { Icon: Smile, bg: 'bg-cyan-50', color: 'text-cyan-600' },
  'lab-tests-home': { Icon: FlaskConical, bg: 'bg-violet-50', color: 'text-violet-600' },
  'mental-health': { Icon: Brain, bg: 'bg-purple-50', color: 'text-purple-600' },
  'optical-glasses': { Icon: Glasses, bg: 'bg-indigo-50', color: 'text-indigo-600' },
  'programming-courses': { Icon: Code2, bg: 'bg-violet-50', color: 'text-violet-600' },
  'university-thesis': { Icon: BookOpen, bg: 'bg-blue-50', color: 'text-blue-700' },
  'visa-immigration': { Icon: Globe, bg: 'bg-sky-50', color: 'text-sky-600' },
  'company-formation': { Icon: Briefcase, bg: 'bg-indigo-50', color: 'text-indigo-700' },
  'hr-recruitment': { Icon: Users, bg: 'bg-teal-50', color: 'text-teal-700' },
  'floral-balloon-decor': { Icon: Flower2, bg: 'bg-pink-50', color: 'text-pink-600' },
  'chef-at-home': { Icon: ChefHat, bg: 'bg-orange-50', color: 'text-orange-600' },
  'travel-tourism': { Icon: Plane, bg: 'bg-sky-50', color: 'text-sky-600' },
  'water-delivery': { Icon: Droplets, bg: 'bg-blue-50', color: 'text-blue-600' },
};

const BY_ICON_KEY: Record<string, IconStyle> = {
  building: { Icon: Building2, bg: 'bg-orange-50', color: 'text-orange-600' },
  hammer: { Icon: Hammer, bg: 'bg-amber-50', color: 'text-amber-700' },
  wrench: { Icon: Wrench, bg: 'bg-cyan-50', color: 'text-cyan-700' },
  zap: { Icon: Zap, bg: 'bg-amber-50', color: 'text-amber-500' },
  wind: { Icon: Wind, bg: 'bg-sky-50', color: 'text-sky-600' },
  cpu: { Icon: Cpu, bg: 'bg-indigo-50', color: 'text-indigo-600' },
  paintbrush: { Icon: Paintbrush, bg: 'bg-fuchsia-50', color: 'text-fuchsia-600' },
  sparkles: { Icon: Sparkles, bg: 'bg-teal-50', color: 'text-teal-600' },
  trees: { Icon: Trees, bg: 'bg-emerald-50', color: 'text-emerald-700' },
  car: { Icon: Car, bg: 'bg-blue-50', color: 'text-blue-600' },
  truck: { Icon: Truck, bg: 'bg-indigo-50', color: 'text-indigo-600' },
  laptop: { Icon: Laptop, bg: 'bg-violet-50', color: 'text-violet-600' },
  camera: { Icon: Camera, bg: 'bg-purple-50', color: 'text-purple-600' },
  'heart-pulse': { Icon: HeartPulse, bg: 'bg-rose-50', color: 'text-rose-600' },
  'graduation-cap': { Icon: GraduationCap, bg: 'bg-indigo-50', color: 'text-indigo-600' },
  scale: { Icon: Scale, bg: 'bg-slate-100', color: 'text-slate-700' },
  calculator: { Icon: Calculator, bg: 'bg-emerald-50', color: 'text-emerald-700' },
  'calendar-check': { Icon: CalendarCheck, bg: 'bg-pink-50', color: 'text-pink-600' },
};

const DEFAULT_STYLE: IconStyle = {
  Icon: Wrench,
  bg: 'bg-violet-50',
  color: 'text-violet-600',
};

export function ServiceIcon({
  categoryId,
  iconKey,
  size = 'sm',
}: {
  categoryId?: string;
  iconKey?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
}) {
  const style =
    (categoryId && BY_CATEGORY_ID[categoryId]) ||
    (iconKey && BY_ICON_KEY[iconKey]) ||
    DEFAULT_STYLE;
  const { Icon, bg, color } = style;

  const boxClass =
    size === 'xs'
      ? 'w-7 h-7 rounded-lg'
      : size === 'md'
        ? 'w-10 h-10 rounded-xl'
        : size === 'lg'
          ? 'w-12 h-12 rounded-2xl'
          : 'w-8 h-8 rounded-lg';

  const iconClass =
    size === 'xs'
      ? 'w-4 h-4'
      : size === 'md'
        ? 'w-5 h-5'
        : size === 'lg'
          ? 'w-6 h-6'
          : 'w-4 h-4';

  return (
    <span
      className={`${boxClass} ${bg} ${color} inline-flex items-center justify-center shrink-0`}
      aria-hidden="true"
    >
      <Icon className={iconClass} strokeWidth={2.1} />
    </span>
  );
}

/** Official 4-color Google "G" mark */
export function GoogleColorIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`${className} shrink-0`} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.52 12.27c0-.85-.08-1.68-.22-2.48H12v4.69h6.46a5.52 5.52 0 0 1-2.4 3.62v3.01h3.88c2.27-2.09 3.58-5.17 3.58-8.84Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.94-2.91l-3.88-3.01c-1.07.72-2.45 1.15-4.06 1.15-3.13 0-5.78-2.11-6.72-4.96H1.27v3.11A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.27a7.2 7.2 0 0 1 0-4.54V6.62H1.27a12 12 0 0 0 0 10.76l4.01-3.11Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.77c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.27 6.62l4.01 3.11c.94-2.85 3.59-4.96 6.72-4.96Z"
      />
    </svg>
  );
}
