require('dotenv').config();

const twilio = require('twilio');

const accountSid = process.env.ACCOUNT_SID;
const authToken = process.env.AUTH_TOKEN;

const client = twilio(accountSid, authToken);

const patient = [
    { name: 'Ammar', phone: 'whatsapp:+17705601097', time: '2pm' },
    { name: 'Ammar', phone: 'whatsapp:+17705601097', time: '4pm' }
];

patient.forEach(patient => {
    const messageText = `Hi ${patient.name}, confirm your appointment at ${patient.time}`;


    client.messages
        .create({
            body: messageText,
            from: 'whatsapp:+14155238886',
            to: patient.phone
        })
        .then(message => {
            console.log(`Message sent to ${patient.name}`);
        })
        .catch(error => {
            console.error(`Error for ${patient.name}:`, error)
        })
});
    