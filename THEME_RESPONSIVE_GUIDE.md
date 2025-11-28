# 🎨 Theme & Responsive Guide - QRATEX

## 📋 Genel Bakış

Bu proje **tam responsive** ve **light/dark theme** desteği ile tasarlanmıştır. Tüm componentler ve sayfalar her iki temada ve tüm ekran boyutlarında mükemmel çalışır.

---

## 🎯 Önemli Prensipler

### ✅ **HER ZAMAN Kullanılması Gerekenler:**

1. **Theme-aware class'lar**: `dark:` prefix ile her stil için dark mode versiyonu
2. **Responsive class'lar**: `sm:`, `md:`, `lg:`, `xl:` breakpoint'leri
3. **Utility components**: `ThemeCard`, `ThemeButton`, `ResponsiveContainer`
4. **CSS Variables**: `--color-*` değişkenleri

### ❌ **ASLA Yapılmaması Gerekenler:**

1. ❌ Sabit renk kodları (örn: `#FFFFFF`) kullanmak
2. ❌ Tek bir ekran boyutuna göre tasarım yapmak
3. ❌ Theme-aware olmayan componentler oluşturmak
4. ❌ `!important` kullanarak override yapmak

---

## 🛠️ Utility Components

### 1. **ThemeCard**

Otomatik light/dark mode destekli card component.

```tsx
import { ThemeCard } from '@/components/ui/ThemeCard'

<ThemeCard 
  hover={true}
  gradient={true}
  padding="md"
  header={<h3>Başlık</h3>}
  footer={<Button>Action</Button>}
>
  İçerik buraya
</ThemeCard>
```

**Props:**
- `hover`: Hover efekti (default: false)
- `gradient`: Gradient arkaplan (default: false)
- `padding`: 'none' | 'sm' | 'md' | 'lg' (default: 'md')
- `header`: Card başlığı
- `footer`: Card footer'ı

### 2. **ThemeButton**

Otomatik light/dark mode destekli button component.

```tsx
import { ThemeButton } from '@/components/ui/ThemeButton'

<ThemeButton 
  variant="primary"
  size="lg"
  fullWidth={true}
  startIcon={<Icon />}
>
  Gönder
</ThemeButton>
```

**Variants:**
- `primary`: Gradient button (cyan → purple → magenta)
- `secondary`: White/Dark button
- `outline`: Border only
- `ghost`: Transparent

### 3. **ResponsiveContainer**

Responsive container component.

```tsx
import { ResponsiveContainer } from '@/components/ui/ResponsiveContainer'

<ResponsiveContainer maxWidth="xl" padding={true}>
  {children}
</ResponsiveContainer>
```

---

## 🎨 CSS Utility Classes

### Theme-aware Classes

```css
/* Card */
.theme-card
.theme-card-hover

/* Text */
.theme-text              /* Main text */
.theme-text-secondary    /* Secondary text */
.theme-text-muted        /* Muted text */

/* Background */
.theme-bg                /* Main background */
.theme-bg-surface        /* Surface background */
.theme-bg-hover          /* Hover background */

/* Border */
.theme-border
.theme-border-hover

/* Input */
.theme-input

/* Button */
.theme-button-primary
.theme-button-secondary
```

### Responsive Classes

```css
/* Padding */
.responsive-padding       /* All sides */
.responsive-padding-x     /* Horizontal */
.responsive-padding-y     /* Vertical */

/* Text */
.responsive-text          /* sm:base, md:lg */
.responsive-heading       /* 2xl:3xl:4xl:5xl */

/* Layout */
.responsive-gap
.responsive-flex-col
.responsive-flex-center

/* Visibility */
.mobile-only             /* Show only on mobile */
.desktop-only            /* Show only on desktop */
.tablet-up               /* Show on tablet and up */
```

---

## 📐 Breakpoints

```javascript
xs:  < 640px   // Mobile
sm:  640px     // Mobile landscape / Small tablet
md:  768px     // Tablet
lg:  1024px    // Desktop
xl:  1280px    // Large desktop
2xl: 1536px    // Extra large desktop
```

---

## 🎨 Renk Paleti

### Primary Colors

```css
--qratex-cyan: #1FB7FF
--qratex-purple: #7A3BFF
--qratex-magenta: #C840FF
--qratex-dark: #0A0A0F
--qratex-surface: #1A1A24
```

### Tailwind Classes

```tsx
// Cyan
text-qratex-cyan
bg-qratex-cyan
border-qratex-cyan

// Purple
text-qratex-purple
bg-qratex-purple
border-qratex-purple

// Magenta
text-qratex-magenta
bg-qratex-magenta
border-qratex-magenta

// Gradients
bg-gradient-to-r from-qratex-cyan via-qratex-purple to-qratex-magenta
```

---

## ✅ Best Practices

### 1. **Her Element İçin Dark Mode**

```tsx
// ✅ DOĞRU
<div className="bg-white dark:bg-qratex-surface">
  <h1 className="text-gray-900 dark:text-white">Başlık</h1>
  <p className="text-gray-600 dark:text-white/70">Açıklama</p>
</div>

// ❌ YANLIŞ
<div className="bg-white">
  <h1 className="text-black">Başlık</h1>
</div>
```

### 2. **Her Element İçin Responsive**

```tsx
// ✅ DOĞRU
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
  <Card className="p-4 sm:p-6 md:p-8">
    <h2 className="text-xl sm:text-2xl md:text-3xl">Başlık</h2>
  </Card>
</div>

// ❌ YANLIŞ
<div className="grid grid-cols-4 gap-4">
  <Card className="p-8">
    <h2 className="text-3xl">Başlık</h2>
  </Card>
</div>
```

### 3. **NextUI Components ile Uyum**

```tsx
import { Card, CardBody, Input, Button } from '@nextui-org/react'

<Card className="bg-white dark:bg-qratex-surface">
  <CardBody className="p-4 sm:p-6">
    <Input
      classNames={{
        input: "text-gray-900 dark:text-white",
        inputWrapper: "bg-white dark:bg-white/5 border-gray-200 dark:border-white/10"
      }}
    />
    <Button className="theme-button-primary">
      Submit
    </Button>
  </CardBody>
</Card>
```

---

## 📱 Mobil Öncelikli Tasarım

### Grid Layout

```tsx
// Mobile: 1 column
// Tablet: 2 columns  
// Desktop: 3-4 columns

<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
  {items.map(item => <Card key={item.id}>{item}</Card>)}
</div>
```

### Typography

```tsx
// Mobile: text-sm
// Desktop: text-base
<p className="text-sm sm:text-base md:text-lg">
  Responsive text
</p>

// Headings
<h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold">
  Responsive Heading
</h1>
```

### Spacing

```tsx
// Mobile: p-4
// Desktop: p-8
<div className="p-4 sm:p-6 md:p-8">
  <div className="space-y-4 sm:space-y-6 md:space-y-8">
    {children}
  </div>
</div>
```

---

## 🔍 Test Checklist

Her component/sayfa için kontrol et:

### ✅ Theme Testing

- [ ] Light mode'da doğru görünüyor mu?
- [ ] Dark mode'da doğru görünüyor mu?
- [ ] Theme geçişleri smooth mu?
- [ ] Tüm text'ler okunabilir mi?
- [ ] Tüm border'lar görünüyor mu?
- [ ] Hover state'ler çalışıyor mu?

### ✅ Responsive Testing

- [ ] Mobile (< 640px) uyumlu mu?
- [ ] Tablet (768px) uyumlu mu?
- [ ] Desktop (1024px+) uyumlu mu?
- [ ] Text boyutları okunabilir mi?
- [ ] Grid layout'lar düzgün mü?
- [ ] Scroll bar gerekli mi?
- [ ] Horizontal overflow yok mu?

---

## 🚀 Hızlı Başlangıç

### Yeni Bir Sayfa Oluştururken

```tsx
import { ThemeCard, ResponsiveContainer, ThemeButton } from '@/components/ui/theme-utils'

function MyPage() {
  return (
    <div className="min-h-screen theme-bg">
      <ResponsiveContainer maxWidth="xl">
        <div className="responsive-padding-y">
          <h1 className="responsive-heading theme-text mb-8">
            Sayfa Başlığı
          </h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 responsive-gap">
            <ThemeCard hover={true}>
              <h3 className="theme-text text-xl mb-2">Card Başlık</h3>
              <p className="theme-text-secondary">İçerik</p>
            </ThemeCard>
          </div>
          
          <div className="mt-8">
            <ThemeButton variant="primary" size="lg">
              Action Button
            </ThemeButton>
          </div>
        </div>
      </ResponsiveContainer>
    </div>
  )
}
```

---

## 📚 Daha Fazla Bilgi

- **Tailwind CSS Docs**: https://tailwindcss.com/docs
- **NextUI Docs**: https://nextui.org
- **Framer Motion**: https://www.framer.com/motion/

---

## 🎯 Sonuç

Bu guide'ı takip ederek:
- ✅ **%100 Light/Dark mode** uyumlu
- ✅ **%100 Responsive** (Mobile → Desktop)
- ✅ **Tutarlı tasarım** dili
- ✅ **Kolay maintenance**
- ✅ **Hızlı geliştirme**

sağlanır! 🚀



