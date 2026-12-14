/**
 * React Native removed `InteractionManager` from core (RN 0.89). Some third-party
 * libraries still in use here (e.g. react-native-modal) call it directly, which
 * otherwise throws "InteractionManager has been removed from react-native core."
 * This restores a minimal compatible shim so those libraries keep working.
 */
const ReactNative = require('react-native');

let handleCounter = 0;

const InteractionManagerShim = {
  Events: {
    interactionStart: 'interactionStart',
    interactionComplete: 'interactionComplete',
  },
  createInteractionHandle() {
    handleCounter += 1;
    return handleCounter;
  },
  clearInteractionHandle() {},
  addInteractionHandle() {},
  removeInteractionHandle() {},
  runAfterInteractions(callback) {
    const timeoutId = setTimeout(() => {
      if (typeof callback === 'function') {
        callback();
      } else if (callback && typeof callback.gen === 'function') {
        callback.gen();
      }
    }, 0);

    return {
      then: (resolve) => {
        resolve?.();
      },
      done: () => {},
      cancel: () => clearTimeout(timeoutId),
    };
  },
  setDeadline() {},
};

Object.defineProperty(ReactNative, 'InteractionManager', {
  configurable: true,
  enumerable: true,
  value: InteractionManagerShim,
});

export default InteractionManagerShim;
