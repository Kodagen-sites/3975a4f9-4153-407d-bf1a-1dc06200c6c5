/**
 * lib/site-content.ts
 * 
 * The read layer that bridges database CMS data with code-based site config.
 * Public site components import getSiteContent() and pass results to renderers.
 * 
 * Decision rule for every field:
 *   1. site_copy_overrides (database) — owner edited via AI chat
 *   2. site_settings cached fields (database) — original AI generation
 *   3. siteConfig (code) — code defaults from scaffold time
 * 
 * Database wins over code when present. Code is the fallback.
 */

import { createServiceClient } from '@/lib/supabase/server';
import { unstable_cache } from 'next/cache';
import { siteConfig as siteConfigRaw } from '@/content/site-config';
const siteConfig = siteConfigRaw as any;
import { FK_COL, KODAGEN_SCHEMA, withSchema } from '@/lib/db-scope';
import { CURRENCY_CODE } from '@/lib/currency';

// ============================================================================
// Types
// ============================================================================
export type SiteContent = {
  // Settings
  business: {
    name: string;
    legalName: string | null;
    taglineShort: string | null;
    foundedYear: number | null;
    industry: string | null;
    voiceFamily: string;
  };
  
  contact: {
    phone: string | null;
    whatsapp: string | null;
    email: string | null;
    supportEmail: string | null;
  };
  
  operational: {
    currency: string;
    locale: string;
    timezone: string;
  };
  
  // Voice-sensitive (DB override → settings cache → code default)
  copy: {
    heroHeadline: string;
    heroSubhead: string;
    brandNarrative: string;
    footerStatement: string;
    primaryCta: string;
  };
  
  // SEO defaults (page-level overrides applied separately)
  seo: {
    defaultTitle: string;
    defaultDescription: string;
    defaultOgImage: string | null;
  };
  
  // Locations
  locations: Array<{
    id: string;
    slug: string;
    displayName: string;
    address: string;
    city: string;
    state: string | null;
    country: string;
    lat: number | null;
    lng: number | null;
    phone: string | null;
    whatsapp: string | null;
    email: string | null;
    primaryImageUrl: string | null;
    hours: Array<{
      dayOfWeek: number;
      openTime: string | null;
      closeTime: string | null;
      isClosed: boolean;
      notes: string | null;
    }>;
  }>;
  
  // Social
  social: Record<string, { url: string; label: string | null }>;
  
  // Page-level (when page slug provided)
  page?: {
    slug: string;
    metaTitle: string;
    metaDescription: string;
    ogImage: string | null;
    customHeroImage: string | null;
    heroHeadlineOverride: string | null;
    heroSubheadOverride: string | null;
    isPublished: boolean;
    isIndexed: boolean;
  };
};

// ============================================================================
// getSiteContent — main read function (cached per tenant per page)
// ============================================================================

export async function getSiteContent(opts: {
  tenantId: string;
  pageSlug?: string;
}): Promise<SiteContent> {
  const { tenantId, pageSlug } = opts;
  
  // Use Next.js unstable_cache with revalidation tags for invalidation on save
  const fetchContent = unstable_cache(
    async () => fetchSiteContentFromDb(tenantId, pageSlug),
    ['site-content', tenantId, pageSlug ?? 'no-page'],
    {
      tags: [
        'site-content',
        'site-settings',
        ...(pageSlug ? [`page-${pageSlug}`] : []),
      ],
      revalidate: 3600, // 1 hour fallback (mostly invalidated by tags)
    }
  );
  
  return fetchContent();
}

async function fetchSiteContentFromDb(
  tenantId: string,
  pageSlug?: string
): Promise<SiteContent> {
  const supabase = createServiceClient();
  
  // Fetch all in parallel
  const [
    settingsResult,
    locationsResult,
    socialResult,
    overridesResult,
    pageResult,
  ] = await Promise.all([
    withSchema(supabase, KODAGEN_SCHEMA).from('site_settings').select('*').eq(FK_COL, tenantId).single(),
    supabase
      .from('site_locations')
      .select('*, hours:site_hours(*)')
      .eq(FK_COL, tenantId)
      .eq('is_active', true)
      .order('display_order'),
    supabase
      .from('site_social_links')
      .select('*')
      .eq(FK_COL, tenantId)
      .eq('is_active', true)
      .order('display_order'),
    supabase
      .from('site_copy_overrides')
      .select('copy_key,copy_value')
      .eq(FK_COL, tenantId),
    pageSlug
      ? supabase
          .from('site_pages')
          .select('*')
          .eq(FK_COL, tenantId)
          .eq('slug', pageSlug)
          .maybeSingle()
      : Promise.resolve({ data: null, error: null } as { data: null; error: null }),
  ]);
  
  const settings = settingsResult.data;
  const locations = locationsResult.data ?? [];
  const social = socialResult.data ?? [];
  const overrides = overridesResult.data ?? [];
  const page = pageResult.data;
  
  // Build override lookup
  const overrideMap = new Map(overrides.map(o => [o.copy_key, o.copy_value]));
  
  // Resolve copy fields with priority: override → settings cache → code default
  const resolveCopy = (key: string, settingsValue: string | null | undefined, codeDefault: string): string => {
    return overrideMap.get(key) ?? settingsValue ?? codeDefault;
  };
  
  return {
    business: {
      name: settings?.business_name ?? siteConfig.brand?.name ?? 'Business',
      legalName: settings?.legal_name ?? null,
      taglineShort: settings?.tagline_short ?? null,
      foundedYear: settings?.founded_year ?? null,
      industry: settings?.industry_classification ?? null,
      voiceFamily: settings?.voice_family ?? 'V1',
    },
    
    contact: {
      phone: settings?.primary_phone ?? null,
      whatsapp: settings?.whatsapp_phone ?? null,
      email: settings?.primary_email ?? null,
      supportEmail: settings?.support_email ?? null,
    },
    
    operational: {
      currency: settings?.default_currency ?? CURRENCY_CODE,
      locale: settings?.default_locale ?? 'en-NG',
      timezone: settings?.default_timezone ?? 'Africa/Lagos',
    },
    
    copy: {
      heroHeadline: resolveCopy(
        'hero.headline',
        settings?.hero_headline,
        siteConfig.hero?.headline ?? 'Your business'
      ),
      heroSubhead: resolveCopy(
        'hero.subhead',
        settings?.hero_subhead,
        siteConfig.hero?.subhead ?? ''
      ),
      brandNarrative: resolveCopy(
        'about.narrative',
        settings?.brand_narrative,
        siteConfig.about?.narrative ?? ''
      ),
      footerStatement: resolveCopy(
        'footer.statement',
        settings?.footer_statement,
        siteConfig.footer?.statement ?? ''
      ),
      primaryCta: resolveCopy(
        'cta.primary',
        null,
        siteConfig.cta?.primary ?? 'Get in touch'
      ),
    },
    
    seo: {
      defaultTitle: settings?.default_meta_title ?? `${settings?.business_name ?? 'Business'}`,
      defaultDescription: settings?.default_meta_description ?? '',
      defaultOgImage: settings?.default_og_image_url ?? null,
    },
    
    locations: locations.map((loc: any) => ({
      id: loc.id,
      slug: loc.slug,
      displayName: loc.display_name,
      address: [loc.address_line_1, loc.address_line_2].filter(Boolean).join(', '),
      city: loc.city,
      state: loc.state,
      country: loc.country,
      lat: loc.latitude,
      lng: loc.longitude,
      phone: loc.primary_phone ?? settings?.primary_phone ?? null,
      whatsapp: loc.whatsapp_phone ?? settings?.whatsapp_phone ?? null,
      email: loc.email ?? settings?.primary_email ?? null,
      primaryImageUrl: loc.primary_image_url,
      hours: (loc.hours ?? []).map((h: any) => ({
        dayOfWeek: h.day_of_week,
        openTime: h.open_time,
        closeTime: h.close_time,
        isClosed: h.is_closed,
        notes: h.notes,
      })),
    })),
    
    social: Object.fromEntries(
      social.map(s => [s.platform, { url: s.url, label: s.display_label }])
    ),
    
    page: page ? {
      slug: page.slug,
      metaTitle: page.meta_title ?? settings?.default_meta_title ?? '',
      metaDescription: page.meta_description ?? settings?.default_meta_description ?? '',
      ogImage: page.og_image_url ?? settings?.default_og_image_url ?? null,
      customHeroImage: page.custom_hero_image_url,
      heroHeadlineOverride: page.hero_headline_override,
      heroSubheadOverride: page.hero_subhead_override,
      isPublished: page.is_published,
      isIndexed: page.is_indexed,
    } : undefined,
  };
}

// ============================================================================
// Helper: format hours for display
// ============================================================================
export function formatHours(hours: SiteContent['locations'][0]['hours']): string[] {
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  
  return hours
    .sort((a, b) => a.dayOfWeek - b.dayOfWeek)
    .map(h => {
      const day = dayNames[h.dayOfWeek];
      if (h.isClosed) return `${day}: Closed`;
      if (!h.openTime || !h.closeTime) return `${day}: —`;
      
      const open = h.openTime.slice(0, 5); // HH:MM
      const close = h.closeTime.slice(0, 5);
      const notes = h.notes ? ` (${h.notes})` : '';
      
      return `${day}: ${open}–${close}${notes}`;
    });
}
