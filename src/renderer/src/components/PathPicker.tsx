import { AnimatePresence, motion } from "motion/react";
import type { ReactNode } from "react";
import type { IconType } from "react-icons";
import { Card } from "./Card";
import { LIST_ITEM } from "./motion-presets";
import "./PathPicker.css";

interface PathPickerProps {
  title: string;
  buttonLabel: string;
  icon: IconType;
  paths: string[];
  onPick: () => void;
  renderDetail?: (path: string) => ReactNode;
}

function splitPath(path: string) {
  const nameStart = Math.max(path.lastIndexOf("/"), path.lastIndexOf("\\")) + 1;
  return { name: path.slice(nameStart), folder: path.slice(0, nameStart) };
}

export function PathPicker(props: PathPickerProps) {
  const { title, buttonLabel, paths, onPick, renderDetail, icon: Icon } = props;

  return (
    <Card>
      <div className="card-header">
        <h2>{title}</h2>
        <button type="button" onClick={onPick}>
          <Icon aria-hidden />
          {buttonLabel}
        </button>
      </div>
      {paths.length === 0 && <p className="empty muted">Nothing selected</p>}
      {paths.length > 0 && (
        <ul>
          <AnimatePresence mode="popLayout">
            {paths.map((path) => {
              const { name, folder } = splitPath(path);
              return (
                <motion.li key={path} title={path} {...LIST_ITEM}>
                  <span>{name}</span>
                  <span className="muted">{folder}</span>
                  {renderDetail?.(path)}
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      )}
    </Card>
  );
}
