import {
  Activity,
  BadgeCheck,
  Box,
  CalendarCheck,
  CalendarClock,
  CopyCheck,
  FileSpreadsheet,
  FileUp,
  Landmark,
  Layers,
  Network,
  PackageCheck,
  ReceiptText,
  Shield,
  ShieldCheck,
  TrendingUp,
  Truck,
  UserSearch,
  Wallet,
} from 'lucide-react';

export function ModuleIcon({
  name,
  className = 'w-5 h-5',
}: {
  name: string;
  className?: string;
}) {
  switch (name) {
    case 'UserSearch':
      return <UserSearch className={className} aria-hidden="true" />;
    case 'TrendingUp':
      return <TrendingUp className={className} aria-hidden="true" />;
    case 'FileSpreadsheet':
      return <FileSpreadsheet className={className} aria-hidden="true" />;
    case 'PackageCheck':
      return <PackageCheck className={className} aria-hidden="true" />;
    case 'ReceiptText':
      return <ReceiptText className={className} aria-hidden="true" />;
    case 'Wallet':
      return <Wallet className={className} aria-hidden="true" />;
    case 'CalendarClock':
      return <CalendarClock className={className} aria-hidden="true" />;
    case 'ShieldCheck':
    default:
      return <ShieldCheck className={className} aria-hidden="true" />;
  }
}

export function PartnerIcon({
  name,
  className = 'w-5 h-5',
}: {
  name: string;
  className?: string;
}) {
  switch (name) {
    case 'Hub':
      return <Network className={className} aria-hidden="true" />;
    case 'Box':
      return <Box className={className} aria-hidden="true" />;
    case 'Shield':
      return <Shield className={className} aria-hidden="true" />;
    case 'Landmark':
      return <Landmark className={className} aria-hidden="true" />;
    case 'Truck':
      return <Truck className={className} aria-hidden="true" />;
    case 'Activity':
    default:
      return <Activity className={className} aria-hidden="true" />;
  }
}

export function ReadinessIcon({
  name,
  className = 'w-7 h-7',
}: {
  name: string;
  className?: string;
}) {
  switch (name) {
    case 'Layers':
      return <Layers className={className} aria-hidden="true" />;
    case 'CopyCheck':
      return <CopyCheck className={className} aria-hidden="true" />;
    case 'CalendarCheck':
      return <CalendarCheck className={className} aria-hidden="true" />;
    case 'BadgeCheck':
      return <BadgeCheck className={className} aria-hidden="true" />;
    case 'FileUp':
      return <FileUp className={className} aria-hidden="true" />;
    case 'ShieldCheck':
    default:
      return <ShieldCheck className={className} aria-hidden="true" />;
  }
}
