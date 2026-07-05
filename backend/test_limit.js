import chat from './services/chatService.js';

async function run() {
  try {
    const response = await chat('test-123', 'hello', 'piyush');
    console.log("Success:", response);
  } catch (error) {
    console.error("Error status:", error.status || error.response?.status);
    console.error("Error message:", error.message);
    if (error.response) {
      console.error("Axios data:", error.response.data);
    }
  }
}

run();
