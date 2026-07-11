require("dotenv").config();

const sendEmail =
    require("./src/config/sendEmail");

(async () => {

    console.log(
        "EMAIL_USER:",
        process.env.EMAIL_USER
    );

    console.log(
        "EMAIL_PASS:",
        process.env.EMAIL_PASS
    );

    try {

        await sendEmail(
            "codewithanup@gmail.com",
            "Test Email",
            "<h1>Hello</h1>"
        );

        console.log(
            "Email Sent"
        );

    } catch (error) {

        console.error(error);

    }

})();