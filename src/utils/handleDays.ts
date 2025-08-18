export default (callback: () => void, day: number): NodeJS.Timeout => {
    const days = day * 5000;

    return setInterval(callback, days);
};
