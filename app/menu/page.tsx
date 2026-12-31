import type { Metadata } from 'next'
import { createPublicClient } from '@/utils/supabase/public'
import MenuContent from './menu-content'
import JsonLd from '@/app/components/JsonLd'
import { getMenuSchema, getBreadcrumbSchema } from '@/lib/schemas'
import { buildPageMetadata } from '@/lib/metadata'

export const metadata: Metadata = buildPageMetadata({
  title: 'Food Menu',
  description:
    'Browse the Reset HTX kitchen food menu in Midtown Houston: Cajun pasta, soft flour tacos, quesadillas, smash burgers, steak truffle fries, wings, add-ons, and Wed to Fri 4 PM to 8 PM specials.',
  path: '/menu',
})

// Refresh the menu every hour automatically
export const revalidate = 3600

export default async function MenuPage() {
  const supabase = createPublicClient()

  // Display food items only in frontend (all other categories remain intact in Supabase)
  const { data: items } = await supabase
    .from('menu_items')
    .select('*')
    .eq('is_available', true)
    .or('category.eq.Bar Bites,and(category.eq.Happy Hour,subcategory.eq.Food Specials)')
    .order('name', { ascending: true })

  const foodItems = (items || []).map((item) => ({
    ...item,
    category:
      item.category === 'Happy Hour' ? 'Early Evening Specials' : item.category,
  }))

  return (
    <main className="min-h-screen bg-black text-white pt-32 pb-20 px-4 md:px-8 selection:bg-[#D4AF37] selection:text-black">
      <JsonLd
        schema={[
          getMenuSchema(foodItems),
          getBreadcrumbSchema([{ name: 'Food Menu', path: '/menu' }]),
        ]}
      />
      <div className="max-w-6xl mx-auto">
        {/* HEADER SECTION */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/20 text-[#D4AF37] text-xs font-bold uppercase tracking-widest mb-4">
            Midtown Rooftop Kitchen
          </div>
          <h1 className="font-heading text-5xl md:text-7xl font-bold uppercase mb-4 leading-tight tracking-tight">
            Food{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#F0DEAA]">
              Menu
            </span>
          </h1>
          <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto font-sans leading-relaxed">
            Cajun pasta, tacos, quesadillas, smash burgers, wings, and shareable kitchen plates overlooking Midtown Houston. Full menu available in venue.
          </p>
        </div>

        {/* CONTENT SECTION */}
        <MenuContent items={foodItems} />
      </div>
    </main>
  )
}
