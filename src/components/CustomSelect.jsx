import { useEffect, useRef, useState } from "react";
import { ChevronDown, Check } from "lucide-react";

/**
 * Custom Abyss-themed dropdown select supporting flat options or grouped options.
 * Replaces native browser <select> popups so highlight/colors match our app palette.
 */
export function CustomSelect({ name, value, onChange, groups, options }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  const allOptions = groups
    ? groups.flatMap((g) => g.options)
    : options || [];

  const selectedObj = allOptions.find((o) => o.value === value) || allOptions[0];

  const handleSelect = (val) => {
    onChange({ target: { name, value: val } });
    setOpen(false);
  };

  return (
    <div className={`custom-select-wrap ${open ? "is-open" : ""}`} ref={wrapRef}>
      <button
        type="button"
        className="custom-select-trigger"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <span className="custom-select-value">
          {selectedObj ? selectedObj.label : value}
        </span>
        <ChevronDown size={15} className="custom-select-arrow" />
      </button>

      {open && (
        <div className="custom-select-menu" role="listbox">
          {groups
            ? groups.map((group) => (
                <div className="custom-select-group" key={group.label}>
                  <div className="custom-select-group-label">{group.label}</div>
                  {group.options.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      role="option"
                      aria-selected={opt.value === value}
                      className={`custom-select-option ${
                        opt.value === value ? "selected" : ""
                      }`}
                      onClick={() => handleSelect(opt.value)}
                    >
                      <span>{opt.label}</span>
                      {opt.value === value && <Check size={14} />}
                    </button>
                  ))}
                </div>
              ))
            : allOptions.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  role="option"
                  aria-selected={opt.value === value}
                  className={`custom-select-option ${
                    opt.value === value ? "selected" : ""
                  }`}
                  onClick={() => handleSelect(opt.value)}
                >
                  <span>{opt.label}</span>
                  {opt.value === value && <Check size={14} />}
                </button>
              ))}
        </div>
      )}
    </div>
  );
}
