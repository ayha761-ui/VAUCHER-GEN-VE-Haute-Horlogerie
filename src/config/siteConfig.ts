export const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xrpqwywe';

export const APP_VERSION = 'Versió 05';
export const LAST_UPDATED_DATE = '16/12/2026';

export async function submitToFormspree(payload: Record<string, unknown>): Promise<boolean> {
  const response = await fetch(FORMSPREE_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Formspree error: ${response.status}`);
  }

  return true;
}
