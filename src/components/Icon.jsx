import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronDown,
  Clock,
  HandHeart,
  Heart,
  HeartHandshake,
  Lamp,
  Leaf,
  Link2,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Mic2,
  Minus,
  MoonStar,
  Network,
  Phone,
  Plus,
  Quote,
  Send,
  Soup,
  Sparkles,
  Sprout,
  Star,
  Ticket,
  Users,
  X,
} from 'lucide-react'

const iconMap = {
  arrow: ArrowRight,
  arrowRight: ArrowRight,
  arrowUp: ArrowUp,
  arrowUpRight: ArrowUpRight,
  calendar: CalendarDays,
  check: Check,
  chevronDown: ChevronDown,
  clock: Clock,
  heart: Heart,
  heartHand: HandHeart,
  heartHandshake: HeartHandshake,
  lamp: Lamp,
  lantern: MoonStar,
  leaf: Leaf,
  link: Link2,
  mail: Mail,
  map: MapPin,
  menu: Menu,
  message: MessageCircle,
  chat: MessageCircle,
  mic: Mic2,
  minus: Minus,
  network: Network,
  phone: Phone,
  plus: Plus,
  quote: Quote,
  seed: Sprout,
  seedling: Sprout,
  send: Send,
  soup: Soup,
  spark: Sparkles,
  sprout: Sprout,
  star: Star,
  ticket: Ticket,
  user: Users,
  hands: HandHeart,
  users: Users,
  close: X,
}

function WauIcon({ size = 24, strokeWidth = 1.7, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M12 2 20 11 15.5 20 12 22 8.5 20 4 11Z" />
      <path d="m12 2-2.4 9L12 22l2.4-11Z" />
      <path d="M4 11h16M8.5 20h7" />
      <path d="m12 22 2 2m-2-2-2 2" />
    </svg>
  )
}

export default function Icon({ name, size = 24, className = '', strokeWidth = 1.7 }) {
  if (name === 'kite' || name === 'wau') {
    return <WauIcon size={size} strokeWidth={strokeWidth} className={className} />
  }
  if (name === 'bowl') {
    return <Soup size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" />
  }
  const Component = iconMap[name] ?? ArrowUpRight
  return (
    <Component
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      aria-hidden="true"
    />
  )
}
