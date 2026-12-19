interface PathPickerProps {
  title: string;
  buttonLabel: string;
  paths: string[];
  onPick: () => void;
}

export function PathPicker({ title, buttonLabel, paths, onPick }: PathPickerProps) {
  return (
    <fieldset>
      <legend>{title}</legend>
      <button type="button" onClick={onPick}>
        {buttonLabel}
      </button>
      {paths.length === 0 && <p className="empty">Nothing selected</p>}
      <ul>
        {paths.map((path) => (
          <li key={path}>{path}</li>
        ))}
      </ul>
    </fieldset>
  );
}
