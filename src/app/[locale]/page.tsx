import HeroSlideshow from '@/components/layout/HeroSlideshow';
import { MissionSection } from '@/components/home/MissionSection';
import { FocusAreas } from '@/components/home/FocusAreas';
import StatsSection from '@/components/home/StatsSection';
import { ImpactSection } from '@/components/home/ImpactSection';
import { BlogPreview } from '@/components/home/BlogPreview';
import { client } from '@/lib/sanity/client';
import { VideoFeature } from '@/components/VideoFeature';
import { getTranslations, setRequestLocale } from 'next-intl/server';

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale);
  const t = await getTranslations('HomeVideo');
  const query = `*[_type == "blogPost"] | order(publishedAt desc)[0...3] {
    title,
    slug,
    mainImage,
    publishedAt,
    excerpt,
    body,
    "authorName": author->name,
    "categories": categories[]->title
  }`;

  const posts = await client.fetch(query, {}, { next: { revalidate: 60 } }).catch((error) => {
    console.error('Error fetching home posts:', error);
    return [];
  });

  return (
    <div className="flex flex-col min-h-screen">
      <HeroSlideshow />
      <MissionSection />
      <VideoFeature
        title={t('title')}
        description={t('description')}
        youtubeId="QWU8L6wvrh8"
        iframeTitle={t('iframe_title')}
      />
      <FocusAreas />
      <StatsSection />
      <ImpactSection />
      <BlogPreview posts={posts} />
    </div>
  );
}
