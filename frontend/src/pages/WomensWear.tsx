import { womensWearCategories } from '@/data/content';
import CollectionPage from '@/components/CollectionPage';

export default function WomensWear() {
  return (
    <CollectionPage
      title="Women's Wear"
      gradient="bg-gradient-to-r from-rose-100 via-red-50 to-amber-50"
      categories={womensWearCategories}
    />
  );
}
