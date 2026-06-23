const url = 'https://gpt-summarization.p.rapidapi.com/summarize';

export async function fetchSummary(book) {
  const summaryText = `${book.title} by ${book.author}: ${book.description || ''}`;
  const options = {
    method: 'POST',
    headers: {
      'x-rapidapi-key': import.meta.env.VITE_RAPIDAPI_KEY,
      'x-rapidapi-host': 'gpt-summarization.p.rapidapi.com',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      text: summaryText,
      num_sentences: 3
    })
  };

  try {
    const response = await fetch(url, options);
    const text = await response.text();
console.log('Raw summary response:', text);
    const data = await response.json();
    return data.summary || 'No summary available yet.'  // Check API's response structure
  } catch (error) {
    console.error(error)
    return 'Could not fetch summary.'
  }
}