import nodemailer from 'nodemailer';

//Note: try to add credentails static first
export const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    requireTLS: true,
    auth: {
        user: "sandeep.d4d@gmail.com",
        pass: "xlmh jdvg uhmt oehs",
    }
});

export const sendMail = async (mail, subject, message) => {
    try {
        let mailOptions = {
            from: "sandeep.d4d@gmail.com",
            to: mail,
            subject: subject,
            html: message
        }
        transporter.sendMail(mailOptions, (err, info)=>{
            console.log("Mail sent:", info?.messageId);
        });
    } catch (error) {
        console.log(error);
        throw error;
    }
}