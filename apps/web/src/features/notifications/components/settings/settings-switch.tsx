'use client';

export interface SettingsSwitchProps {
  busy: boolean;
  checked: boolean;
  label: string;
  onChange: (value: boolean) => void;
}

/** Interrupteur d'un réglage sur ordinateur ; « Oui » ou « Non » en lecture seule sur le téléphone. */
export function SettingsSwitch({ busy, checked, label, onChange }: SettingsSwitchProps) {
  return (
    <>
      <input
        type="checkbox"
        role="switch"
        aria-label={label}
        className="toggle hidden toggle-primary md:inline-grid"
        disabled={busy}
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
      <span className="text-xs text-muted md:hidden">{checked ? 'Oui' : 'Non'}</span>
    </>
  );
}
