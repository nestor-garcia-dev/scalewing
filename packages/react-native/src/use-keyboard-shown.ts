import { useEffect, useState } from 'react';
import { Keyboard, Platform } from 'react-native';

/**
 * Private: whether the software keyboard is up. iOS reports it as it
 * starts to rise, so a layout can move with it; Android once it is shown.
 * It starts false: a page mounted with the keyboard already up keeps its
 * resting inset until the next keyboard event, a cosmetic gap only.
 */
export function useKeyboardShown(): boolean {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const showEvent =
      Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    const hideEvent =
      Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';
    const show = Keyboard.addListener(showEvent, () => setShown(true));
    const hide = Keyboard.addListener(hideEvent, () => setShown(false));
    return () => {
      show.remove();
      hide.remove();
    };
  }, []);
  return shown;
}
