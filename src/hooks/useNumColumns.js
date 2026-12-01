// A custom hook: a reusable function that uses other hooks.
// Returns how many grid columns fit on the current screen width.
import { useWindowDimensions } from 'react-native';

export default function useNumColumns() {
  const { width } = useWindowDimensions();
  if (width >= 900) return 3;
  if (width >= 600) return 2;
  return 1;
}
