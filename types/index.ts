export interface NavItem { label: string; href: string; }
export interface Service { id: string; phase: string; phaseLabel: string; title: string; description: string; bullets: string[]; icon: string; }
export interface Project { id: string; slug: string; client: string; duration: string; tags: string[]; title: string; tagline: string; outcome: string; outcomeLabel: string; image: string; color: string; }
export interface Testimonial { quote: string; author: string; role: string; company: string; }
export interface Metric { value: string; label: string; }
export interface ProcessStep { number: string; title: string; description: string; }
export interface TeamMember { initial: string; role: string; name: string; bio: string; }
export interface JobListing { id: string; title: string; type: string; location: string; description: string; featured?: boolean; }
export interface JournalPost { id: string; slug: string; tag: string; title: string; excerpt: string; date: string; readTime: string; }
export interface PricingItem { service: string; price: string; note: string; highlight?: boolean; }
