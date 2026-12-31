// A pretend bank. It takes 2 seconds to answer, and fails about half the time.
export default function saveCoinsToBank(): Promise<void> {
  return new Promise((resolve, reject) => {
    setTimeout(() => (
      Math.random() < 0.5
        ? reject(new Error('The bank is closed. Try again.'))
        : resolve()
    ), 2000);
  });
}
