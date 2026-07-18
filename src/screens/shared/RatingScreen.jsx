import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ScreenShell from '../../components/ScreenShell.jsx';
import BackLink from '../../components/BackLink.jsx';
import Button from '../../components/Button.jsx';
import SectionLabel from '../../components/SectionLabel.jsx';
import InfoNote from '../../components/InfoNote.jsx';
import { useAppDispatch } from '../../state/AppContext.jsx';
import { starLabels } from '../../data/mock.js';
import doneStyles from '../../styles/done.module.css';
import styles from './RatingScreen.module.css';

export default function RatingScreen({
  ratingKey, title, avatar, who, whoMeta, chipPrompt, chipOptions, noteText, doneCopy, backTo,
}) {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [stars, setStars] = useState(0);
  const [chips, setChips] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  const toggleChip = (label) => {
    setChips((cur) => (cur.includes(label) ? cur.filter((c) => c !== label) : [...cur, label]));
  };

  const submit = () => {
    if (stars === 0) return;
    dispatch({ type: 'SUBMIT_RATING', key: ratingKey, stars, chips });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <ScreenShell center>
        <div className={doneStyles.check} aria-hidden="true">★</div>
        <h1 className={doneStyles.title}>Thanks — rating posted</h1>
        <p className={doneStyles.body}>{doneCopy}</p>
        <Button variant="dark" onClick={() => navigate(backTo)} className={doneStyles.cta}>Done</Button>
      </ScreenShell>
    );
  }

  return (
    <ScreenShell>
      <BackLink to={backTo} />
      <h1 className={styles.title}>{title}</h1>
      <div className={styles.who}>
        <span className={styles.avatar} aria-hidden="true">{avatar}</span>
        <span className={styles.whoBody}>
          <span className={styles.whoName}>{who}</span>
          <span className={styles.whoMeta}>{whoMeta}</span>
        </span>
      </div>

      <SectionLabel>Tap a star</SectionLabel>
      <div className={styles.stars}>
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            className={[styles.star, stars >= n ? styles.starOn : ''].join(' ')}
            onClick={() => setStars(n)}
            aria-label={`${n} star${n > 1 ? 's' : ''}`}
            aria-pressed={stars === n}
          >★</button>
        ))}
      </div>
      <div className={styles.starLabel}>{starLabels[stars] || 'Tap 1–5 stars'}</div>

      <SectionLabel>{chipPrompt}</SectionLabel>
      <div className={styles.chips}>
        {chipOptions.map((label) => {
          const selected = chips.includes(label);
          return (
            <button
              key={label}
              type="button"
              className={[styles.chip, selected ? styles.chipOn : ''].join(' ')}
              onClick={() => toggleChip(label)}
              aria-pressed={selected}
            >{label}</button>
          );
        })}
      </div>

      <InfoNote>{noteText}</InfoNote>
      <div className={styles.spacer} />
      <Button onClick={submit} disabled={stars === 0}>Submit rating</Button>
    </ScreenShell>
  );
}
