export function useDeviceName(){
    const length = 12;
      const charset =
        'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
      let deviceName = '';
      for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * charset.length);
        deviceName += charset[randomIndex];
      }
      return deviceName;
}