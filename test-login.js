// test-login.js
import fetch from "node-fetch";

const testLogin = async () => {
  try {
    const response = await fetch("http://localhost:5000/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "sergiudumitrasc@gmail.com",
        password: "Sergiu1209",
      }),
    });

    console.log("Status code:", response.status);

    const data = await response.json();
    console.log("Răspunsul serverului:", data);
  } catch (error) {
    console.error("❌ Eroare la conectare:", error.message);
  }
};

testLogin();
