import { kidsWearCategories } from '@/data/content';
import CollectionPage from '@/components/CollectionPage';

export default function KidsWear() {
  return (
    <CollectionPage
      title="Kids' Wear"
      gradient="bg-gradient-to-r from-red-100 via-pink-50 to-yellow-50"
      categories={kidsWearCategories}
    />
  );
}
