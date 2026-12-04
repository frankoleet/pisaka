export const handwritingStyles = [
  { id: "neat", label: "Аккуратный", description: "Ровный и разборчивый" },
  { id: "flowing", label: "Размашистый", description: "Свободный и живой" },
  { id: "compact", label: "Компактный", description: "Мелкий и собранный" },
  { id: "slanted", label: "С наклоном", description: "Плавный и связный" },
] as const;

export type HandwritingId = (typeof handwritingStyles)[number]["id"];

export function getHandwritingStyle(value: string | null) {
  return handwritingStyles.find(style => style.id === value);
}
