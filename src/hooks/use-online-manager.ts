import { onlineManager } from '@tanstack/react-query';
import * as Network from 'expo-network';
import { useEffect } from 'react';

export function useOnlineManager() {
  useEffect(() => {
    return onlineManager.setEventListener((setOnline) => {
      let initialised = false;

      const subscription = Network.addNetworkStateListener((state) => {
        initialised = true;
        setOnline(!!state.isConnected);
      });

      Network.getNetworkStateAsync()
        .then((state) => {
          if (!initialised) {
            setOnline(!!state.isConnected);
          }
        })
        .catch(() => {});

      return () => subscription.remove();
    });
  }, []);
}
