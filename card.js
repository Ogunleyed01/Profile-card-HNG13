const updateCurrentTime = () => {
    const currentTime = new Date();

    const nigerianOffset = 60* 60 * 1000;

    const nigerianTimeInms = currentTime.getTime() + nigerianOffset;

    document.querySelector('[data-testid="test-user-time"]').innerHTML = nigerianTimeInms
}

setInterval(updateCurrentTime, 100);