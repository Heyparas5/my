const initialState = {
  expression: "",
  display: "0",
  history: "",
  isResult: false,
};

export function createStore() {
  let state = { ...initialState };
  const listeners = new Set();

  const getState = () => state;

  const setState = (updater) => {
    state = { ...state, ...updater(state) };
    listeners.forEach((listener) => listener(state));
  };

  const subscribe = (listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  };

  const reset = () => {
    state = { ...initialState };
    listeners.forEach((listener) => listener(state));
  };

  return {
    getState,
    setState,
    subscribe,
    reset,
  };
}
