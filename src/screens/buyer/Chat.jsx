import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAppState, useAppDispatch } from '../../state/AppContext.jsx';
import { chatQuickReplies } from '../../data/mock.js';
import styles from './Chat.module.css';

export default function Chat() {
  const { id } = useParams();
  const navigate = useNavigate();
  const state = useAppState();
  const dispatch = useAppDispatch();
  const [draft, setDraft] = useState('');
  const listRef = useRef(null);

  const messages = state.chat[id] || [];

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages.length]);

  const send = () => {
    const text = draft.trim();
    if (!text) return;
    dispatch({ type: 'SEND_CHAT_MESSAGE', orderId: id, text });
    setDraft('');
  };

  return (
    <div className={styles.shell}>
      <div className={styles.header}>
        <button type="button" className={styles.back} onClick={() => navigate(`/orders/${id}`)} aria-label="Back to order tracking">←</button>
        <span className={styles.avatar} aria-hidden="true">👨‍🌾</span>
        <span className={styles.headerBody}>
          <span className={styles.headerName}>Mang Ric</span>
          <span className={styles.headerSub}>Replies by SMS · Order #{id}</span>
        </span>
        <span className={styles.verified}>✓ Verified</span>
      </div>

      <div className={styles.list} ref={listRef}>
        <div className={styles.pinned}>Chat is for delivery coordination — payment always stays in anikita</div>
        {messages.map((m) => (
          <div key={m.id} className={[styles.bubbleWrap, m.me ? styles.mine : styles.theirs].join(' ')}>
            <div className={[styles.bubble, m.me ? styles.bubbleMine : styles.bubbleTheirs].join(' ')}>{m.text}</div>
            <div className={styles.meta}>{m.meta}</div>
          </div>
        ))}
      </div>

      <div className={styles.composer}>
        <div className={styles.chips}>
          {chatQuickReplies.map((label) => (
            <button key={label} type="button" className={styles.chip} onClick={() => setDraft(label)}>{label}</button>
          ))}
        </div>
        <form
          className={styles.inputRow}
          onSubmit={(e) => { e.preventDefault(); send(); }}
        >
          <input
            className={styles.input}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Type a message…"
            aria-label="Message"
          />
          <button type="submit" className={styles.send} aria-label="Send message" disabled={!draft.trim()}>➤</button>
        </form>
      </div>
    </div>
  );
}
