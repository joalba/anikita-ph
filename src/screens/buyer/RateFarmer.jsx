import { useParams } from 'react-router-dom';
import RatingScreen from '../shared/RatingScreen.jsx';
import { ratingChipOptions } from '../../data/mock.js';

export default function RateFarmer() {
  const { id } = useParams();
  return (
    <RatingScreen
      ratingKey={`consumer-${id}`}
      title="How was your order from Mang Ric?"
      avatar="👨‍🌾"
      who="Mang Ric's Farm"
      whoMeta={`Nueva Ecija · Order #${id} · Tomatoes 5 kg`}
      chipPrompt="What stood out? (optional)"
      chipOptions={ratingChipOptions.consumer}
      noteText="Ric rates you too. Ratings go both ways here — buyers earn trust the same way farmers do."
      doneCopy="Your rating is on Mang Ric's profile. He'll rate this order too — trust runs both ways."
      backTo={`/orders/${id}`}
    />
  );
}
