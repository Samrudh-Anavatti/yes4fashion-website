import { ourCollectionCategories } from '@/data/content';
import CollectionPage from '@/components/CollectionPage';

export default function OurCollection() {
  return (
    <CollectionPage
      title="Our Collection"
      gradient="bg-gradient-to-r from-rose-50 via-amber-50 to-rose-50"
      categories={ourCollectionCategories}
    />
  );
}
