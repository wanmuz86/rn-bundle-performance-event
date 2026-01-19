const listeners = {};

export const eventBus = {
  on(event, callback) {
    listeners[event] = listeners[event] || [];
    listeners[event].push(callback);

    return () => {
      listeners[event] = listeners[event].filter(
        (cb) => cb !== callback
      );
    };
  },

  emit(event, payload) {
    console.log(`📣 Event emitted: ${event}`, payload);
    (listeners[event] || []).forEach((cb) => cb(payload));
  },
};

