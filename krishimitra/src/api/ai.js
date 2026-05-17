export async function sendChat(message, language = 'en') {
  const token = localStorage.getItem('krishimitra_token');
  const res = await fetch('/api/ai/chat', {
    method: 'POST',
    headers: { 
      'Content-Type': 'application/json',
      'Authorization': token ? `Bearer ${token}` : ''
    },
    body: JSON.stringify({ message, language }),
  });
  
  const json = await res.json();
  if (json.success) {
    return json.data.response;
  }
  throw new Error(json.message || 'AI service unavailable');
}
