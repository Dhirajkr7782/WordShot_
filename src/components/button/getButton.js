export default function getButton(styleType) {
  if (styleType === 'primary') return 'bg-blue-600 hover:bg-blue-700';
  if (styleType === 'secondary') return 'bg-gray-600 hover:bg-gray-700';
  if (styleType === 'error') return 'bg-red-600 hover:bg-red-700';
  if (styleType === 'warning') return 'bg-yellow-600 hover:bg-yellow-700';
  return 'bg-slate-600 hover:bg-slate-700';
}