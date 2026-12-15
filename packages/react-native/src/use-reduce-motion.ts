import { useEffect, useState } from 'react';
import { AccessibilityInfo } from 'react-native';

/**
 * The setting as last read by any mounted component. The read is
 * asynchronous, so a component that mounts after the first one starts from
 * the answer instead of from "off".
 */
let lastKnownReduced = false;

/** Private: whether Reduce Motion (iOS) or Remove animations (Android) is on. */
export function useReduceMotion(): boolean {
  const [reduced, setReduced] = useState(lastKnownReduced);
  useEffect(() => {
    let mounted = true;
    const remember = (on: boolean) => {
      lastKnownReduced = on;
      if (mounted) setReduced(on);
    };
    void AccessibilityInfo.isReduceMotionEnabled().then(remember);
    const subscription = AccessibilityInfo.addEventListener(
      'reduceMotionChanged',
      remember,
    );
    return () => {
      mounted = false;
      subscription.remove();
    };
  }, []);
  return reduced;
}
