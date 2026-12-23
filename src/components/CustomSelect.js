import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

function normalizeOptions(options) {
  return (options || []).map((option) => (typeof option === 'string' ? { value: option, label: option } : option));
}

const VARIANTS = {
  sm: 'h-9 px-3 rounded-md font-label text-label-md',
  md: 'h-11 px-gutter-md rounded-md font-body text-body-md',
  filter: 'h-10 px-gutter-md rounded-full font-body text-body-md',
};

export default function CustomSelect({
  id,
  value,
  defaultValue = '',
  onChange,
  options,
  placeholder = 'Choose',
  label,
  variant = 'md',
  className = '',
  disabled = false,
}) {
  const generatedId = useId();
  const selectId = id || generatedId;
  const listId = `${selectId}-list`;
  const rootRef = useRef(null);
  const buttonRef = useRef(null);
  const menuRef = useRef(null);
  const items = normalizeOptions(options);
  const controlled = value !== undefined;
  const [internal, setInternal] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [menu, setMenu] = useState(null);
  const current = controlled ? value : internal;
  const selected = items.find((item) => item.value === current);
  const optionKey = items.map((item) => item.value).join('|');

  const placeMenu = () => {
    const rect = buttonRef.current?.getBoundingClientRect();
    if (!rect) return;
    const width = Math.max(rect.width, 240);
    const left = Math.max(8, Math.min(rect.left, window.innerWidth - width - 8));
    const spaceBelow = window.innerHeight - rect.bottom;
    const openUp = spaceBelow < 240 && rect.top > spaceBelow;
    setMenu({
      left,
      width,
      top: openUp ? undefined : rect.bottom + 6,
      bottom: openUp ? window.innerHeight - rect.top + 6 : undefined,
    });
  };

  const choose = (next) => {
    if (!controlled) setInternal(next);
    onChange?.(next);
    setOpen(false);
    buttonRef.current?.focus();
  };

  useEffect(() => {
    if (!open) return undefined;
    placeMenu();
    const selectedIndex = Math.max(0, items.findIndex((item) => item.value === current));
    setActiveIndex(selectedIndex);
    const frame = window.requestAnimationFrame(() => menuRef.current?.focus());
    const onPointer = (event) => {
      if (rootRef.current?.contains(event.target) || menuRef.current?.contains(event.target)) return;
      setOpen(false);
    };
    const onKey = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    window.addEventListener('mousedown', onPointer);
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', placeMenu);
    window.addEventListener('scroll', placeMenu, true);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('mousedown', onPointer);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', placeMenu);
      window.removeEventListener('scroll', placeMenu, true);
    };
    // optionKey keeps the open menu from resetting when the parent re-renders.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, current, optionKey]);

  const onButtonKey = (event) => {
    if (disabled) return;
    if (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setOpen(true);
    }
  };

  const onMenuKey = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((index) => Math.min(items.length - 1, index + 1));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((index) => Math.max(0, index - 1));
    } else if (event.key === 'Home') {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      setActiveIndex(items.length - 1);
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      const item = items[activeIndex];
      if (item) choose(item.value);
    }
  };

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      <button
        ref={buttonRef}
        id={selectId}
        type="button"
        disabled={disabled}
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => !disabled && setOpen((currentOpen) => !currentOpen)}
        onKeyDown={onButtonKey}
        className={`w-full inline-flex items-center justify-between gap-2 bg-surface-container-lowest border border-outline-variant/45 text-on-surface text-left ${VARIANTS[variant] || VARIANTS.md} ${
          disabled ? 'opacity-60' : 'hover:border-primary/40'
        } ${open ? 'border-primary/50 ring-2 ring-primary/15' : ''}`}
      >
        <span className={`truncate ${selected ? 'text-on-surface' : 'text-on-surface-variant'}`}>
          {selected?.label || placeholder}
        </span>
        <span className="material-symbols-outlined text-title-md text-on-surface-variant shrink-0" aria-hidden="true">
          expand_more
        </span>
      </button>

      {open && menu
        ? createPortal(
            <ul
              ref={menuRef}
              id={listId}
              role="listbox"
              tabIndex={-1}
              aria-label={label || placeholder}
              onKeyDown={onMenuKey}
              className="fixed z-[80] max-h-60 overflow-y-auto rounded-md bg-surface-container-lowest py-1 shadow-[0_16px_40px_-18px_rgba(6,125,104,0.35)] border border-outline-variant/30"
              style={{ left: menu.left, width: menu.width, top: menu.top, bottom: menu.bottom }}
            >
              {items.map((item, index) => {
                const isSelected = item.value === current;
                const isActive = index === activeIndex;
                return (
                  <li key={item.value} role="presentation">
                    <button
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => choose(item.value)}
                      className={`w-full px-3 py-2 text-left font-body text-body-md flex items-center justify-between gap-2 ${
                        isActive || isSelected ? 'bg-mint-teal/15 text-on-surface' : 'text-on-surface'
                      }`}
                    >
                      <span className="truncate">{item.label}</span>
                      {isSelected ? (
                        <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                          check
                        </span>
                      ) : null}
                    </button>
                  </li>
                );
              })}
            </ul>,
            document.body
          )
        : null}
    </div>
  );
}
