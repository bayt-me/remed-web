import { ArrowRightIcon } from './icons';

export default function PromoBar({ onDismiss }) {
  return (
    <div className="remed-promo" role="region" aria-label="Launch announcement">
      <div className="remed-promo-main">
        <span className="remed-promo-text">
          <b>Final MVP</b>
          <span className="remed-promo-more">
            {' '}
            · lands Dec 3 with offline reminders, label scanning and drug-safety
            checks
          </span>
          <span className="remed-promo-short"> · Dec 3</span>
        </span>
        <a href="#download" className="remed-promo-cta">
          See the build
          <ArrowRightIcon className="h-3.5 w-3.5" />
        </a>
      </div>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss announcement"
        className="remed-promo-x"
      >
        ×
      </button>
    </div>
  );
}
