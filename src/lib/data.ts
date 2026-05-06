
export interface Activity {
  id: string;
  title: string;
  image_path: string;
}

export const ACTIVITIES: Activity[] = [
  { id: 'makan', title: 'Makan', image_path: 'makan' },
  { id: 'mandi', title: 'Mandi', image_path: 'mandi' },
  { id: 'sikat-gigi', title: 'Sikat Gigi', image_path: 'sikat-gigi' },
  { id: 'tidur', title: 'Tidur', image_path: 'tidur' },
  { id: 'belajar', title: 'Belajar', image_path: 'belajar' },
  { id: 'berpakaian', title: 'Berpakaian', image_path: 'berpakaian' },
  { id: 'berdoa', title: 'Berdoa', image_path: 'berdoa' },
  { id: 'merapikan-mainan', title: 'Merapikan Mainan', image_path: 'merapikan-mainan' },
];

export function getActivityById(id: string) {
  return ACTIVITIES.find(a => a.id === id);
}

export function getNextActivity(id: string) {
  const index = ACTIVITIES.findIndex(a => a.id === id);
  if (index === -1 || index === ACTIVITIES.length - 1) return ACTIVITIES[0];
  return ACTIVITIES[index + 1];
}

export function getPreviousActivity(id: string) {
  const index = ACTIVITIES.findIndex(a => a.id === id);
  if (index === -1 || index === 0) return ACTIVITIES[ACTIVITIES.length - 1];
  return ACTIVITIES[index - 1];
}
