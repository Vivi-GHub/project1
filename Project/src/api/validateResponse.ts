// Валидация ответа
export async function validateResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "Ошибка запроса");
  }
  return res.json() as Promise<T>;
}