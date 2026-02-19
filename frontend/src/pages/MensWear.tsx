import { mensWearCategories } from '@/data/content';
import CollectionPage from '@/components/CollectionPage';

export default function MensWear() {
  return (
    <CollectionPage
      title="Men's Wear"
      gradient="bg-gradient-to-r from-amber-100 via-yellow-50 to-orange-50"
      categories={mensWearCategories}
    />
  );
}
