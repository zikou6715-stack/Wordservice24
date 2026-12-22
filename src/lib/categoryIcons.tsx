import React from 'react';
import {
  Wrench,
  Zap,
  Wind,
  Sparkles,
  Laptop,
  Truck,
  Hammer,
  Paintbrush,
  Building2,
  Car,
  Cpu,
  GraduationCap,
  Calculator,
  Scale,
  HeartPulse,
  Camera,
  Trees,
  CalendarCheck,
  Briefcase,
} from 'lucide-react';

export function CategoryIcon({
  iconKey,
  className = 'w-5 h-5',
}: {
  iconKey: string;
  className?: string;
}) {
  switch (iconKey) {
    case 'wrench':
      return <Wrench className={className} />;
    case 'zap':
      return <Zap className={className} />;
    case 'wind':
      return <Wind className={className} />;
    case 'sparkles':
      return <Sparkles className={className} />;
    case 'laptop':
      return <Laptop className={className} />;
    case 'truck':
      return <Truck className={className} />;
    case 'hammer':
      return <Hammer className={className} />;
    case 'paintbrush':
      return <Paintbrush className={className} />;
    case 'building':
      return <Building2 className={className} />;
    case 'car':
      return <Car className={className} />;
    case 'cpu':
      return <Cpu className={className} />;
    case 'graduation-cap':
      return <GraduationCap className={className} />;
    case 'calculator':
      return <Calculator className={className} />;
    case 'scale':
      return <Scale className={className} />;
    case 'heart-pulse':
      return <HeartPulse className={className} />;
    case 'camera':
      return <Camera className={className} />;
    case 'trees':
      return <Trees className={className} />;
    case 'calendar-check':
      return <CalendarCheck className={className} />;
    default:
      return <Briefcase className={className} />;
  }
}

export const ICON_KEY_OPTIONS = [
  { key: 'wrench', label: 'سباكة وصيانة' },
  { key: 'zap', label: 'كهرباء' },
  { key: 'wind', label: 'تكييف وتبريد' },
  { key: 'sparkles', label: 'تنظيف' },
  { key: 'laptop', label: 'رقمية وبرمجة' },
  { key: 'truck', label: 'نقل وشحن' },
  { key: 'hammer', label: 'نجارة' },
  { key: 'paintbrush', label: 'دهان وديكور' },
  { key: 'building', label: 'بناء' },
  { key: 'car', label: 'سيارات' },
  { key: 'cpu', label: 'أجهزة منزلية' },
  { key: 'graduation-cap', label: 'تعليم' },
  { key: 'calculator', label: 'محاسبة' },
  { key: 'scale', label: 'قانون' },
  { key: 'heart-pulse', label: 'صحة' },
  { key: 'camera', label: 'تصوير وتصميم' },
  { key: 'trees', label: 'بستنة' },
  { key: 'calendar-check', label: 'مناسبات' },
  { key: 'briefcase', label: 'خدمات عامة' },
];
