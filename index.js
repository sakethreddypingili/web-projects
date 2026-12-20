const axios = require('axios');

const options = {
  method: 'POST',
  url: 'https://d7sms.p.rapidapi.com/secure/send',
  headers: {
    'x-rapidapi-key': '77b2398859msh460b73b08490f18p184045jsn59dc386f57d5',
    'x-rapidapi-host': 'd7sms.p.rapidapi.com',
    'Content-Type': 'application/json'
  },
  data: {
    originator: 'MyApp',               // sender name
    recipients: ['+919281013527'],     // ✅ include +91 for India
    content: 'Your OTP is 123456',     // custom OTP message
    encoding: 'text'
  }
};

async function sendOtp() {
  try {
    const response = await axios.request(options);
    console.log("Raw response:", response.data);

    // Check if SMS was sent
    if (response.data.data && response.data.data[0].status === "Sent") {
      console.log("✅ OTP sent successfully!");
    } else {
      console.log("❌ Failed to send OTP:", response.data);
    }
  } catch (error) {
    if (error.response) {
      console.error("❌ API Error:", error.response.data);
    } else {
      console.error("⚠️ Request Error:", error.message);
    }
  }
}

sendOtp();
