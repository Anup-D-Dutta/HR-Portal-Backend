const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});

const sendEmail = async (
    to,
    subject,
    html
) => {

    const info =
        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to,
            subject,
            html,
        });

    console.log(
        "Message ID:",
        info.messageId
    );

    console.log(
        "Accepted:",
        info.accepted
    );

    console.log(
        "Rejected:",
        info.rejected
    );

    return info;
};

module.exports = sendEmail;