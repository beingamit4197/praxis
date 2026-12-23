import GlassIcons from './GlassIcons';

const COLORS = {
  teal: 'linear-gradient(135deg, #50D5B7, #067D68)',
  deep: 'linear-gradient(135deg, #067D68, #006251)',
  mint: 'linear-gradient(135deg, #74F5D6, #2BB89A)',
};

export default function GlassMark({
  icon,
  label,
  color = 'teal',
  size = 36,
  plate = 'circle',
  hover = 'press',
  intro = false,
}) {
  return (
    <GlassIcons
      className="praxis-glass-mark"
      theme="light"
      size={size}
      gap={0}
      columns={1}
      plate={plate}
      labels="none"
      intro={intro}
      hover={hover}
      interactive={false}
      items={[
        {
          label,
          color: COLORS[color] || color,
          icon: <span className="material-symbols-outlined">{icon}</span>,
        },
      ]}
    />
  );
}
