export interface NavLink { label: string; href: string; }
export interface Stat { value: string; label: string; }
export interface FeaturePoint { icon: string; title: string; desc: string; }
export interface Service { icon: string; name: string; desc: string; price?: string; }
export interface Plan { name: string; price: string; unit?: string; desc: string; features: string[]; featured?: boolean; cta?: string; }
export interface GalleryImage { url: string; alt: string; }
export interface Testimonial { name: string; role: string; quote: string; rating: number; avatar?: string; }
export interface SiteData {
  brand: string; logoMark: string; tagline: string; whatsapp: string; phone: string; email: string; address: string; hours: string;
  social: { instagram?: string; facebook?: string; tiktok?: string };
  nav: NavLink[];
  hero: { eyebrow: string; title: string; highlight: string; subtitle: string; ctaPrimary: string; ctaSecondary: string; image: string; stats: Stat[] };
  about: { eyebrow: string; title: string; paragraphs: string[]; points: FeaturePoint[]; image: string };
  services: { eyebrow: string; title: string; subtitle: string; items: Service[] };
  pricing: { eyebrow: string; title: string; subtitle: string; plans: Plan[] };
  gallery: { eyebrow: string; title: string; subtitle: string; images: GalleryImage[] };
  testimonials: { eyebrow: string; title: string; subtitle: string; items: Testimonial[] };
  contact: { eyebrow: string; title: string; subtitle: string };
}

export const site: SiteData = {
  brand: 'Glow',
  logoMark: 'GL',
  tagline: 'Beauty salon & spa — waktunya memanjakan diri',
  whatsapp: '6281234567812',
  phone: '0812-3456-7812',
  email: 'hello@glowsalon.id',
  address: 'Jl. Veteran No. 28, Bogor, Jawa Barat',
  hours: 'Selasa – Minggu 09.00 – 20.00',
  social: { instagram: '@glow.salon', tiktok: '@glowsalon', facebook: 'Glow Beauty Salon' },
  nav: [
    { label: 'Tentang', href: '#about' },
    { label: 'Treatment', href: '#services' },
    { label: 'Paket', href: '#pricing' },
    { label: 'Galeri', href: '#gallery' },
    { label: 'Testimoni', href: '#testimonials' },
    { label: 'Reservasi', href: '#contact' },
  ],
  hero: {
    eyebrow: 'Terapis profesional · Produk premium',
    title: 'Rawat dirimu,',
    highlight: 'pancarkan auramu',
    subtitle:
      'Glow adalah ruang tenang untuk memanjakan diri. Dari perawatan rambut, wajah, sampai spa relaksasi — semua ditangani terapis profesional dengan produk premium.',
    ctaPrimary: 'Reservasi Sekarang',
    ctaSecondary: 'Lihat Treatment',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1200&auto=format&fit=crop',
    stats: [
      { value: '8.000+', label: 'Klien bahagia' },
      { value: 'Premium', label: 'Produk pilihan' },
      { value: '4.9/5', label: 'Rating klien' },
    ],
  },
  about: {
    eyebrow: 'Tentang Glow',
    title: 'Lebih dari salon — sebuah pengalaman',
    paragraphs: [
      'Di Glow, merawat diri bukan kemewahan tapi kebutuhan. Kami menciptakan suasana tenang yang membuatmu benar-benar rileks, ditemani aroma terapi dan sentuhan terapis berpengalaman.',
      'Kami hanya memakai produk berkualitas yang aman dan teruji, memastikan setiap treatment memberi hasil nyata dan rasa nyaman maksimal.',
    ],
    points: [
      { icon: 'spa', title: 'Terapis Profesional', desc: 'Bersertifikat & berpengalaman.' },
      { icon: 'sparkle', title: 'Produk Premium', desc: 'Brand terpercaya & aman.' },
      { icon: 'heart', title: 'Suasana Menenangkan', desc: 'Ruang nyaman dengan aromaterapi.' },
      { icon: 'clock', title: 'Reservasi Mudah', desc: 'Atur jadwal sesuai waktu luangmu.' },
    ],
    image: 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?q=80&w=1200&auto=format&fit=crop',
  },
  services: {
    eyebrow: 'Treatment',
    title: 'Perawatan dari ujung rambut sampai kaki',
    subtitle: 'Pilih treatment favoritmu atau kombinasikan dalam paket.',
    items: [
      { icon: 'scissors', name: 'Hair Treatment', desc: 'Potong, cuci-blow, creambath & hair spa.', price: 'mulai Rp75.000' },
      { icon: 'sparkle', name: 'Facial', desc: 'Facial brightening & acne care.', price: 'mulai Rp150.000' },
      { icon: 'spa', name: 'Body Massage', desc: 'Pijat relaksasi & aromaterapi.', price: 'mulai Rp180.000' },
      { icon: 'heart', name: 'Mani-Pedicure', desc: 'Perawatan kuku tangan & kaki + nail art.', price: 'mulai Rp120.000' },
      { icon: 'flower', name: 'Lulur & Body Scrub', desc: 'Eksfoliasi kulit halus & cerah.', price: 'mulai Rp200.000' },
      { icon: 'star', name: 'Bridal Package', desc: 'Paket perawatan & makeup untuk pengantin.', price: 'mulai Rp1.500.000' },
    ],
  },
  pricing: {
    eyebrow: 'Paket Perawatan',
    title: 'Paket me-time yang sayang dilewatkan',
    subtitle: 'Lebih hemat untuk perawatan menyeluruh.',
    plans: [
      { name: 'Relax', price: 'Rp250rb', unit: '/sesi', desc: 'Penyegaran singkat', features: ['Cuci-blow + creambath', 'Pijat kepala & pundak', 'Free welcome drink', 'Durasi ±90 menit'], cta: 'Reservasi' },
      { name: 'Glow Up', price: 'Rp450rb', unit: '/sesi', desc: 'Paling diminati', features: ['Facial brightening', 'Hair spa', 'Mani-pedicure', 'Durasi ±3 jam'], featured: true, cta: 'Reservasi' },
      { name: 'Royal Spa', price: 'Rp750rb', unit: '/sesi', desc: 'Pampering total', features: ['Body massage + lulur', 'Facial premium', 'Hair & nail treatment', 'Aromaterapi & teh herbal'], cta: 'Reservasi' },
    ],
  },
  gallery: {
    eyebrow: 'Galeri',
    title: 'Suasana & treatment Glow',
    subtitle: 'Ruang yang dirancang untuk ketenangan dan kecantikan.',
    images: [
      { url: 'https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?q=80&w=800&auto=format&fit=crop', alt: 'Interior salon yang elegan' },
      { url: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=800&auto=format&fit=crop', alt: 'Perawatan spa relaksasi' },
      { url: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=800&auto=format&fit=crop', alt: 'Perawatan wajah facial' },
      { url: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?q=80&w=800&auto=format&fit=crop', alt: 'Penataan rambut di salon' },
      { url: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=800&auto=format&fit=crop', alt: 'Suasana spa yang menenangkan' },
      { url: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=800&auto=format&fit=crop', alt: 'Perawatan kuku mani-pedi' },
    ],
  },
  testimonials: {
    eyebrow: 'Testimoni',
    title: 'Kata klien Glow',
    subtitle: 'Tempat favorit untuk me-time dan tampil maksimal.',
    items: [
      { name: 'Anindya Sari', role: 'Pelanggan setia', rating: 5, quote: 'Facial-nya bikin kulit cerah dan terapisnya lembut banget. Suasananya bikin lupa stres kerja.' },
      { name: 'Bella Kusuma', role: 'Klien bridal', rating: 5, quote: 'Paket bridal-nya juara! Makeup tahan seharian dan timnya sabar. Hari pernikahan saya sempurna.' },
      { name: 'Rina Oktaviani', role: 'Member spa', rating: 5, quote: 'Royal spa-nya worth it banget. Badan jadi enteng, pikiran tenang. Langganan tiap bulan deh.' },
    ],
  },
  contact: {
    eyebrow: 'Reservasi & Kontak',
    title: 'Jadwalkan waktu untuk dirimu',
    subtitle: 'Reservasi treatment favoritmu lewat WhatsApp. Slot terbatas, amankan jadwalmu sekarang.',
  },
};
