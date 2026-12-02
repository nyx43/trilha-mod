import { useStudyInterface } from '../../learning/useStudyInterface';
import './minimal.css';

export function StudyInterfaceSwitch() {
  const { minimal, toggle } = useStudyInterface();
  const label = minimal ? 'Interface clássica' : 'Interface minimalista';
  return (
    <button
      type="button"
      className="study-interface-switch"
      aria-label={`Usar ${label.toLowerCase()}`}
      onClick={toggle}
    >
      {label}
    </button>
  );
}
