import { Cache } from "./pokecache.js";

export type ShallowLocations = {
  count: number;
  next: string | null;
  previous: string | null;
  results: {
    name: string;
    url: string;
  }[];
};

export type Location = {
  id: number;
  name: string;
  pokemon_encounters: {
    pokemon: {
      name: string;
      url: string;
    };
    version_details: unknown[];
  }[];
};

export type Pokemon = {
  id: number;
  name: string;
  base_experience: number;
};

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  private cache: Cache;

  constructor(cache: Cache = new Cache(1000 * 60 * 5)) {
    this.cache = cache;
  }

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = pageURL || `${PokeAPI.baseURL}/location-area`;
    const cached = this.cache.get<ShallowLocations>(url);
    if (cached) {
      return cached.val;
    }

    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`failed to fetch locations: ${res.status}`);
    }

    const data: ShallowLocations = await res.json();
    this.cache.add(url, data);
    return data;
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const url = `${PokeAPI.baseURL}/location-area/${locationName}`;
    const cached = this.cache.get<Location>(url);
    if (cached) {
      return cached.val;
    }

    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`failed to fetch location: ${res.status}`);
    }

    const data: Location = await res.json();
    this.cache.add(url, data);
    return data;
  }

  async fetchPokemon(pokemonName: string): Promise<Pokemon> {
    const url = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;
    const cached = this.cache.get<Pokemon>(url);
    if (cached) {
      return cached.val;
    }

    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`failed to fetch pokemon: ${res.status}`);
    }

    const data: Pokemon = await res.json();
    this.cache.add(url, data);
    return data;
  }
}
