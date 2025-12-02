import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'gmail', 
  auth: {
    user: 'dularamaxx@gmail.com',
    pass: 'nhba shyc urnr glmi',
  },
  tls: {
    rejectUnauthorized: false 
  }
});

export const sendEmail = (to, subject, text) => {
  const mailOptions = {
    from: 'dularamaxx@gmail.com',
    to: to,
    subject,
    text,
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.log('Error sending email:', error);
    } else {
      console.log('Email sent:', info.response);
    }
  });
};
