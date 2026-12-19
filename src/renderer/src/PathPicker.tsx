import type { ReactNode } from "react";

interface PathPickerProps {
  title: string;
  buttonLabel: string;
  paths: string[];
  onPick: () => void;
  renderDetail?: (path: string) => ReactNode;
}

function splitPath(path: string) {
  const nameStart = Math.max(path.lastIndexOf("/"), path.lastIndexOf("\\")) + 1;
  return { name: path.slice(nameStart), folder: path.slice(0, nameStart) };
}

export function PathPicker(props: PathPickerProps) {
  const { title, buttonLabel, paths, onPick, renderDetail } = props;

  return (
    <section className="card">
      <div className="card-header">
        <h2>{title}</h2>
        <button type="button" onClick={onPick}>
          {buttonLabel}
        </button>
      </div>
      {paths.length === 0 && <p className="empty muted">Nothing selected</p>}
      {paths.length > 0 && (
        <ul>
          {paths.map((path) => {
            const { name, folder } = splitPath(path);
            return (
              <li key={path} title={path}>
                <span>{name}</span>
                <span className="muted">{folder}</span>
                {renderDetail?.(path)}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
