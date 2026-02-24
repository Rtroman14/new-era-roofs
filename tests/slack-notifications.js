const slackNotification = require("../src/slackNotification");

(async () => {
    try {
        await slackNotification({
            username: "New Era",
            text: "There was an error",
            channel: "#errors",
        });
    } catch (error) {
        console.error(error);
    }
})();
