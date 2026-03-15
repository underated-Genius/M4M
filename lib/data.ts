import africanData   from '@/data/african.json';
import easternData   from '@/data/eastern.json';
import modernData    from '@/data/modern.json';
import nutritionData from '@/data/nutrition.json';

export interface WisdomItem {
  slug: string; title: string; region: string; category: string;
  icon: string; description: string; culturalContext: string;
  instructions: string[]; benefits: string[]; scienceNote: string; disclaimer: string;
}
export interface NutritionItem {
  slug: string; title: string; emoji: string; category: string[];
  origin: string; description: string; nutrients: string[];
  howToEat: string; scienceNote: string; rating: number;
}
export type Pillar = 'african' | 'eastern' | 'modern';

const DATA: Record<Pillar, WisdomItem[]> = {
  african: africanData as WisdomItem[],
  eastern: easternData as WisdomItem[],
  modern:  modernData  as WisdomItem[],
};

export const pillars = [
  { slug:'african',   label:'African Wisdom',     icon:'🌍', color:'#C0832A', rgb:'192,131,42', description:'Herbal traditions, Ubuntu philosophy, and ancestral practices from across the African continent.', count: africanData.length   },
  { slug:'eastern',   label:'Eastern Traditions', icon:'🏯', color:'#C44B4B', rgb:'196,75,75',  description:'Taoist, Tantric, Ayurvedic and Asian healing arts refined over thousands of years.',            count: easternData.length   },
  { slug:'modern',    label:'Modern Science',      icon:'🔬', color:'#2A7FC0', rgb:'42,127,192', description:'Evidence-based protocols from sexual medicine, endocrinology, and sports science.',              count: modernData.length    },
  { slug:'nutrition', label:'Power Nutrition',     icon:'🥗', color:'#5C8050', rgb:'92,128,80',  description:'20 foods proven to support testosterone, blood flow, and male vitality.',                       count: nutritionData.length },
  { slug:'guide',     label:'Wellness Guide',      icon:'🩺', color:'#7A4FC0', rgb:'122,79,192', description:'IIEF-5 symptom checker, red flag guide, and interactive breath pacer.',                         count: 3                    },
];

export const nutritionCategories = [
  { value:'all',          label:'All Foods'    },
  { value:'testosterone', label:'Testosterone' },
  { value:'blood-flow',   label:'Blood Flow'   },
  { value:'libido',       label:'Libido'       },
  { value:'energy',       label:'Energy'       },
  { value:'omega-3',      label:'Omega-3'      },
  { value:'zinc',         label:'Zinc-Rich'    },
  { value:'nitric-oxide', label:'Nitric Oxide' },
];

export const getAllForPillar    = (p: Pillar): WisdomItem[]  => DATA[p] ?? [];
export const getItemBySlug      = (p: Pillar, slug: string)  => DATA[p]?.find(i => i.slug === slug);
export const getAllNutrition    = (): NutritionItem[]        => nutritionData as NutritionItem[];
export const getNutritionBySlug = (slug: string)             => (nutritionData as NutritionItem[]).find(i => i.slug === slug);
export const getAllPillarSlugs  = ()                         => (['african','eastern','modern'] as Pillar[]).map(p => ({ pillar: p }));
export const getAllItemSlugs    = ()                         => (['african','eastern','modern'] as Pillar[]).flatMap(p => DATA[p].map(i => ({ pillar: p, slug: i.slug })));
export const getAllNutritionSlugs = ()                       => (nutritionData as NutritionItem[]).map(i => ({ slug: i.slug }));
export const getPillarMeta      = (slug: string)             => pillars.find(p => p.slug === slug);
