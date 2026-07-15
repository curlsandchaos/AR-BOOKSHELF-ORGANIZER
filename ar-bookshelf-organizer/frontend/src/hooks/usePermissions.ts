import { useState, useEffect } from 'react';
import { Camera } from 'react-native-vision-camera';

export function usePermissions() {
  const [cameraGranted, setCameraGranted] = useState(false);

  useEffect(() => {
    Camera.getCameraPermissionStatus().then((status) => {
      setCameraGranted(status === 'granted');
    });
  }, []);

  const requestCamera = async () => {
    const status = await Camera.requestCameraPermission();
    setCameraGranted(status === 'granted');
  };

  return { cameraGranted, requestCamera };
}
