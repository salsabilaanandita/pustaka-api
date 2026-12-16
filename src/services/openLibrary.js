
const BASE_URL = "https://openlibrary.org";

export async function searchOpenLibrary(query, limit = 20) {
  const url = new URL(`${BASE_URL}/search.json`);

  url.searchParams.set("q", query);
  url.searchParams.set("limit", limit);

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Open Library API error");
  }

  const data = await response.json();

  return data.docs.map((book) => ({
    id: book.key,
    title: book.title,
    author: book.author_name?.[0] || "Unknown Author",
    isbn: book.isbn?.[0] || null,
    publisher: book.publisher?.[0] || null,
    year: book.first_publish_year || null,
    cover: book.cover_i
      ? `https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`
      : null,
  }));
}
