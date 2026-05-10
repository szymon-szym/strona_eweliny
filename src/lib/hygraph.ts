export interface LandingPage {
  phoneNumber: string;
  seo: { title: string; description: string; ogImage?: { url: string } };
  hero: { headline: string; subhead: string; ctaLabel: string };
  values: { title: string; items: { icon: string; title: string; description: string }[] };
  socialProof: { 
    testimonials: { author: string; text: string; photo?: { url: string; width: number; height: number } }[];
    gallery?: { url: string; width: number; height: number }[];
  };
  faq: { items: { question: string; answer: string }[] };
  finalCta: { headline: string };
}

const QUERY = `{
  landingPages {
    phoneNumber
    seo { title description ogImage { url } }
    hero { headline subhead ctaLabel }
    values { title items { icon title description } }
    socialProof { 
      testimonials { author text photo { url width height } }
      gallery { url width height }
    }
    faq { items { question answer } }
    finalCta { headline }
  }
}`;

export async function getLandingPage(): Promise<LandingPage> {
  const endpoint = import.meta.env.HYGRAPH_ENDPOINT ?? process.env.HYGRAPH_ENDPOINT;
  if (!endpoint) throw new Error("HYGRAPH_ENDPOINT environment variable is not set");

  const token = import.meta.env.HYGRAPH_TOKEN ?? process.env.HYGRAPH_TOKEN;
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const res = await fetch(endpoint, {
    method: "POST",
    headers,
    body: JSON.stringify({ query: QUERY }),
  });

  if (!res.ok) throw new Error(`Hygraph request failed: ${res.status} ${res.statusText}`);

  const json = await res.json();

  if (json.errors?.length) throw new Error(`Hygraph error: ${json.errors[0].message}`);

  const page: LandingPage | undefined = json?.data?.landingPages?.[0];
  if (!page) throw new Error("Hygraph returned no LandingPage entry");

  return page;
}
