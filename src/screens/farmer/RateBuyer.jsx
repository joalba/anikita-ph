import RatingScreen from '../shared/RatingScreen.jsx';
import { ratingChipOptions } from '../../data/mock.js';

export default function RateBuyer() {
  return (
    <RatingScreen
      ratingKey="farmer-1042"
      title="How was this buyer?"
      avatar="🧺"
      who="Andrea R."
      whoMeta="Quezon City · Order #1042 · ₱120"
      chipPrompt="Anything to note? (optional)"
      chipOptions={ratingChipOptions.farmer}
      noteText="Andrea rates you too. Your rating shows on your profile next to your verified badge."
      doneCopy="Your rating is on Andrea's buyer profile. She'll see it the same way buyers see yours."
      backTo="/farmer"
    />
  );
}
