import { CATEGORIES } from './categories'
import { parseList, type RawEvent } from './parse'

export const SOURCE_URL = 'https://hs-franken.soka-gakkai.de'

/** Reads every filter view. Accepts the terms page, so it may only run with the site owner's approval. */
export async function fetchLists(): Promise<Map<string, RawEvent[]>> {
  const cookies = new Map<string, string>()
  const request = async (path: string, init: RequestInit = {}) => {
    const res = await fetch(SOURCE_URL + path, {
      ...init,
      redirect: 'manual',
      signal: AbortSignal.timeout(30_000),
      headers: { ...init.headers, cookie: [...cookies].map(([k, v]) => `${k}=${v}`).join('; ') },
    })
    for (const line of res.headers.getSetCookie()) {
      const [, name, value] = /^\s*([^=]+)=([^;]*)/.exec(line) ?? []
      if (name) cookies.set(name, value)
    }
    return res
  }

  const terms = await (await request('/readfirst/')).text()
  const token = /name=['"]csrfmiddlewaretoken['"] value=['"]([^'"]+)/.exec(terms)?.[1]
  if (!token) throw new Error('Terms page has changed')
  await request('/', {
    method: 'POST',
    headers: { referer: `${SOURCE_URL}/readfirst/` },
    body: new URLSearchParams({ csrfmiddlewaretoken: token, accept: 'yes' }),
  })

  const lists = new Map<string, RawEvent[]>()
  for (const { code, slug } of CATEGORIES) {
    const res = await request(`/list/?af=${code}&fm=0-&co=d-&save=y`)
    if (res.status !== 200) throw new Error(`List for ${slug} returned status ${res.status}`)
    lists.set(code, parseList(await res.text()))
    await new Promise((resolve) => setTimeout(resolve, 500))
  }
  // An empty calendar is far more likely to be a fault than the truth; failing keeps the last good site online.
  if (!lists.get(CATEGORIES[0].code)?.length) throw new Error('The source list is empty')
  return lists
}
