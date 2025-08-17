export default (callback: () => void, day: number): NodeJS.Timeout => {
    const days = day * 24 * 60 * 60 * 1000;

    return setInterval(callback, days);
};
