import Icon from '../Icon';
import styles from './ToggleButton.module.css';

const options = [
  { id: 'detection', label: 'Detection', icon: 'target' },
  { id: 'bento', label: 'Bento', icon: 'grid' },
  { id: 'cards', label: 'Cards', icon: 'cards' }
];

function ToggleButton({ layout, onChange }) {
  return (
    <div className={styles.toggle} role="group" aria-label="Page layout">
      {options.map(o => (
        <button
          key={o.id}
          className={layout === o.id ? styles.on : undefined}
          aria-pressed={layout === o.id}
          onClick={() => onChange(o.id)}
        >
          <Icon name={o.icon} size={15} />{o.label}
        </button>
      ))}
    </div>
  );
}

export default ToggleButton;
