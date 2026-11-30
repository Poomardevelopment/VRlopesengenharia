import { NextResponse, type NextRequest } from "next/server";
import { getCurrentAdmin } from "@/app/admin/actions";
import { consumeSecurityRateLimit } from "@/lib/security";

export interface LocationSuggestion {
  label: string;
  detail: string;
}

interface ViaCepResponse {
  erro?: boolean;
  logradouro?: string;
  bairro?: string;
  localidade?: string;
  uf?: string;
}

interface NominatimAddress {
  road?: string;
  suburb?: string;
  neighbourhood?: string;
  city_district?: string;
  city?: string;
  town?: string;
  village?: string;
  municipality?: string;
  state?: string;
}

interface NominatimItem {
  display_name?: string;
  address?: NominatimAddress;
}

const STATE_UF: Record<string, string> = {
  Acre: "AC",
  Alagoas: "AL",
  Amapá: "AP",
  Amazonas: "AM",
  Bahia: "BA",
  Ceará: "CE",
  "Distrito Federal": "DF",
  "Espírito Santo": "ES",
  Goiás: "GO",
  Maranhão: "MA",
  "Mato Grosso": "MT",
  "Mato Grosso do Sul": "MS",
  "Minas Gerais": "MG",
  Pará: "PA",
  Paraíba: "PB",
  Paraná: "PR",
  Pernambuco: "PE",
  Piauí: "PI",
  "Rio de Janeiro": "RJ",
  "Rio Grande do Norte": "RN",
  "Rio Grande do Sul": "RS",
  Rondônia: "RO",
  Roraima: "RR",
  "Santa Catarina": "SC",
  "São Paulo": "SP",
  Sergipe: "SE",
  Tocantins: "TO",
};

function dedupeSuggestions(items: LocationSuggestion[]): LocationSuggestion[] {
  const seen = new Set<string>();
  const result: LocationSuggestion[] = [];
  for (const item of items) {
    const key = item.label.toLowerCase();
    if (!item.label || seen.has(key)) continue;
    seen.add(key);
    result.push(item);
  }
  return result;
}

async function fetchByCep(cepDigits: string): Promise<LocationSuggestion[]> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);
  try {
    const res = await fetch(`https://viacep.com.br/ws/${cepDigits}/json/`, {
      signal: controller.signal,
      cache: "no-store",
    });
    if (!res.ok) return [];
    const data = (await res.json()) as ViaCepResponse;
    if (data.erro || !data.localidade) return [];

    const cityState = data.uf ? `${data.localidade} - ${data.uf}` : data.localidade;
    const suggestions: LocationSuggestion[] = [];

    if (data.bairro) {
      suggestions.push({
        label: `${data.bairro}, ${cityState}`,
        detail: data.logradouro
          ? `${data.logradouro} (${cepDigits.slice(0, 5)}-${cepDigits.slice(5)})`
          : `CEP ${cepDigits.slice(0, 5)}-${cepDigits.slice(5)}`,
      });
    }

    if (data.logradouro && data.bairro) {
      suggestions.push({
        label: `${data.logradouro}, ${data.bairro}, ${cityState}`,
        detail: "Endereço completo",
      });
    } else if (!data.bairro) {
      suggestions.push({
        label: cityState,
        detail: `CEP ${cepDigits.slice(0, 5)}-${cepDigits.slice(5)}`,
      });
    }

    return dedupeSuggestions(suggestions);
  } catch {
    return [];
  } finally {
    clearTimeout(timeout);
  }
}

async function fetchByQuery(query: string): Promise<LocationSuggestion[]> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);
  try {
    const url = new URL("https://nominatim.openstreetmap.org/search");
    url.searchParams.set("format", "jsonv2");
    url.searchParams.set("addressdetails", "1");
    url.searchParams.set("countrycodes", "br");
    url.searchParams.set("limit", "6");
    url.searchParams.set("accept-language", "pt-BR");
    url.searchParams.set("q", query);

    const res = await fetch(url.toString(), {
      signal: controller.signal,
      headers: {
        "User-Agent": "VRLopesEngenhariaAdmin/1.0 (https://vrlopes.com.br)",
      },
      cache: "no-store",
    });
    if (!res.ok) return [];

    const items = (await res.json()) as NominatimItem[];
    if (!Array.isArray(items)) return [];

    const suggestions: LocationSuggestion[] = [];
    for (const item of items) {
      const addr = item.address;
      if (!addr) continue;

      const neighborhood =
        addr.neighbourhood || addr.suburb || addr.city_district || "";
      const city = addr.city || addr.town || addr.village || addr.municipality || "";
      const uf = addr.state ? STATE_UF[addr.state] || addr.state : "";

      const parts: string[] = [];
      if (neighborhood) parts.push(neighborhood);
      if (city && city.toLowerCase() !== neighborhood.toLowerCase()) {
        parts.push(uf ? `${city} - ${uf}` : city);
      } else if (!city && uf) {
        parts.push(uf);
      }

      const label = parts.join(", ");
      if (!label) continue;

      suggestions.push({
        label,
        detail: addr.road || item.display_name?.split(",").slice(0, 3).join(",") || "",
      });
    }

    return dedupeSuggestions(suggestions);
  } catch {
    return [];
  } finally {
    clearTimeout(timeout);
  }
}

export async function GET(request: NextRequest) {
  const current = await getCurrentAdmin();
  if (!current) {
    return NextResponse.json({ suggestions: [] }, { status: 401 });
  }

  const rawQuery = request.nextUrl.searchParams.get("q")?.trim() ?? "";
  if (rawQuery.length < 2 || rawQuery.length > 120) {
    return NextResponse.json({ suggestions: [] });
  }

  const rateLimit = await consumeSecurityRateLimit(
    "admin-location-search",
    String(current.id),
    60,
    5 * 60,
  );
  if (rateLimit.configured && !rateLimit.allowed) {
    return NextResponse.json({ suggestions: [] }, { status: 429 });
  }

  const digitsOnly = rawQuery.replace(/\D/g, "");
  const isCep = digitsOnly.length === 8 && /^[\d\s.-]+$/.test(rawQuery);

  const suggestions = isCep
    ? await fetchByCep(digitsOnly)
    : await fetchByQuery(rawQuery);

  return NextResponse.json({ suggestions });
}
