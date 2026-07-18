import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import {
  initialWallet, activeListing, coopMembers, initialChatMessages, chatQuickReplies,
} from '../data/mock.js';

const STORAGE_KEY = 'anikita.session.v1';

function loadPersisted() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

const persisted = loadPersisted();

const initialState = {
  role: persisted.role ?? null,
  verified: persisted.verified ?? false,
  phone: persisted.phone ?? '',
  largeText: persisted.largeText ?? false,

  wallet: initialWallet,
  lastCashout: null,

  listing: activeListing,

  coop: {
    members: coopMembers,
    pickedMemberId: null,
    posted: [],
  },

  followedMarkets: [],

  chat: {
    1042: initialChatMessages,
  },

  ratings: {},
};

function reducer(state, action) {
  switch (action.type) {
    case 'SELECT_ROLE':
      return { ...state, role: action.role, verified: false, phone: '' };
    case 'SET_PHONE':
      return { ...state, phone: action.phone };
    case 'VERIFY_OTP':
      return { ...state, verified: true };
    case 'LOGOUT':
      return { ...state, role: null, verified: false, phone: '' };

    case 'POST_LISTING':
      return { ...state, listing: { ...state.listing, ...action.listing } };

    case 'CASH_OUT': {
      const amount = state.wallet.balance;
      if (amount <= 0) return state;
      const methodLabel = { gcash: 'GCash •• 8123', maya: 'Maya •• 4410', bank: 'Landbank •• 2087' }[action.method];
      const entry = {
        id: `co-${Date.now()}`,
        what: `Cash-out to ${methodLabel}`,
        meta: 'Just now · arriving within minutes',
        amount,
        kind: 'out',
      };
      return {
        ...state,
        wallet: { balance: 0, ledger: [entry, ...state.wallet.ledger] },
        lastCashout: { method: action.method, amount },
      };
    }

    case 'PICK_COOP_MEMBER':
      return { ...state, coop: { ...state.coop, pickedMemberId: action.memberId } };

    case 'POST_COOP_LISTING': {
      return { ...state, coop: { ...state.coop, posted: [...state.coop.posted, action.listing] } };
    }

    case 'TOGGLE_FOLLOW_MARKET': {
      const on = state.followedMarkets.includes(action.marketId);
      return {
        ...state,
        followedMarkets: on
          ? state.followedMarkets.filter((id) => id !== action.marketId)
          : [...state.followedMarkets, action.marketId],
      };
    }

    case 'SEND_CHAT_MESSAGE': {
      const orderMsgs = state.chat[action.orderId] || [];
      const msg = {
        id: `m-${Date.now()}`,
        me: true,
        text: action.text,
        meta: 'Just now · Sent',
      };
      return { ...state, chat: { ...state.chat, [action.orderId]: [...orderMsgs, msg] } };
    }

    case 'SUBMIT_RATING':
      return { ...state, ratings: { ...state.ratings, [action.key]: { stars: action.stars, chips: action.chips } } };

    case 'TOGGLE_LARGE_TEXT':
      return { ...state, largeText: !state.largeText };

    default:
      return state;
  }
}

const AppStateContext = createContext(null);
const AppDispatchContext = createContext(null);

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      role: state.role, verified: state.verified, phone: state.phone, largeText: state.largeText,
    }));
  }, [state.role, state.verified, state.phone, state.largeText]);

  useEffect(() => {
    document.documentElement.dataset.textSize = state.largeText ? 'large' : 'normal';
  }, [state.largeText]);

  return (
    <AppStateContext.Provider value={state}>
      <AppDispatchContext.Provider value={dispatch}>
        {children}
      </AppDispatchContext.Provider>
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used within AppProvider');
  return ctx;
}

export function useAppDispatch() {
  const ctx = useContext(AppDispatchContext);
  if (!ctx) throw new Error('useAppDispatch must be used within AppProvider');
  return ctx;
}

export function homeRouteFor(role) {
  if (role === 'farmer') return '/farmer';
  if (role === 'consumer') return '/shop';
  if (role === 'coop') return '/coop';
  return '/';
}

export { chatQuickReplies };
