// test-api.js
fetch('https://api.trustoken.ai/v1/chat/completions', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer sk-Q6PtokWkiYJ03Fky9sy0x9ODSKPexarEDBbZXyD43gsfGkIn'
  },
  body: JSON.stringify({
    model: 'gpt-4-turbo',
    messages: [
      {
        role: 'user',
        content: 'Hello'
      }
    ]
  })
})
.then(response => {
  console.log('Status:', response.status);
  return response.json();
})
.then(data => console.log('Response:', JSON.stringify(data, null, 2)))
.catch(error => console.error('Error:', error));