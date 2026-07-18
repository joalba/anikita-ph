import { Routes, Route } from 'react-router-dom';
import RequireRole from './components/RequireRole.jsx';

import Welcome from './screens/onboarding/Welcome.jsx';
import PhoneEntry from './screens/onboarding/PhoneEntry.jsx';
import OtpEntry from './screens/onboarding/OtpEntry.jsx';

import FarmerHome from './screens/farmer/FarmerHome.jsx';
import ListHarvest from './screens/farmer/ListHarvest.jsx';
import Wallet from './screens/farmer/Wallet.jsx';
import Cashout from './screens/farmer/Cashout.jsx';
import CashoutDone from './screens/farmer/CashoutDone.jsx';
import RateBuyer from './screens/farmer/RateBuyer.jsx';

import Shop from './screens/buyer/Shop.jsx';
import Product from './screens/buyer/Product.jsx';
import FarmerProfile from './screens/buyer/FarmerProfile.jsx';
import Checkout from './screens/buyer/Checkout.jsx';
import OrderConfirmed from './screens/buyer/OrderConfirmed.jsx';
import OrderTracking from './screens/buyer/OrderTracking.jsx';
import Chat from './screens/buyer/Chat.jsx';
import Markets from './screens/buyer/Markets.jsx';
import RateFarmer from './screens/buyer/RateFarmer.jsx';

import CoopOverview from './screens/coop/CoopOverview.jsx';
import CoopPickMember from './screens/coop/CoopPickMember.jsx';
import CoopListing from './screens/coop/CoopListing.jsx';
import CoopDone from './screens/coop/CoopDone.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Welcome />} />
      <Route path="/phone" element={<PhoneEntry />} />
      <Route path="/otp" element={<OtpEntry />} />

      <Route path="/farmer" element={<RequireRole role="farmer"><FarmerHome /></RequireRole>} />
      <Route path="/farmer/list" element={<RequireRole role="farmer"><ListHarvest /></RequireRole>} />
      <Route path="/farmer/rate-buyer" element={<RequireRole role="farmer"><RateBuyer /></RequireRole>} />
      <Route path="/wallet" element={<RequireRole role="farmer"><Wallet /></RequireRole>} />
      <Route path="/wallet/cashout" element={<RequireRole role="farmer"><Cashout /></RequireRole>} />
      <Route path="/wallet/cashout/done" element={<RequireRole role="farmer"><CashoutDone /></RequireRole>} />

      <Route path="/shop" element={<RequireRole role="consumer"><Shop /></RequireRole>} />
      <Route path="/product/:id" element={<RequireRole role="consumer"><Product /></RequireRole>} />
      <Route path="/farmers/:id" element={<RequireRole role="consumer"><FarmerProfile /></RequireRole>} />
      <Route path="/checkout/:id" element={<RequireRole role="consumer"><Checkout /></RequireRole>} />
      <Route path="/order-confirmed/:id" element={<RequireRole role="consumer"><OrderConfirmed /></RequireRole>} />
      <Route path="/orders/:id" element={<RequireRole role="consumer"><OrderTracking /></RequireRole>} />
      <Route path="/orders/:id/chat" element={<RequireRole role="consumer"><Chat /></RequireRole>} />
      <Route path="/orders/:id/rate" element={<RequireRole role="consumer"><RateFarmer /></RequireRole>} />
      <Route path="/markets" element={<RequireRole role="consumer"><Markets /></RequireRole>} />

      <Route path="/coop" element={<RequireRole role="coop"><CoopOverview /></RequireRole>} />
      <Route path="/coop/pick" element={<RequireRole role="coop"><CoopPickMember /></RequireRole>} />
      <Route path="/coop/listing" element={<RequireRole role="coop"><CoopListing /></RequireRole>} />
      <Route path="/coop/done" element={<RequireRole role="coop"><CoopDone /></RequireRole>} />

      <Route path="*" element={<Welcome />} />
    </Routes>
  );
}
