function delayedLog(message, delay) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ message, delay });
        }, delay);
    });
}

delayedLog("Привіт, світ!", 2000).then(({ message, delay }) => {
    console.log(`${message} показано через ${delay} мілісекунд`);
})