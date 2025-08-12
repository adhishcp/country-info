import Link from "next/link";

interface Props {
  code: string;
  name: string;
  region: string;
  population: number;
  flag: string;
  currency: string | null;
}

export default function CountryCard({
  code,
  name,
  region,
  population,
  flag,
  currency,
}: Props) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all">
      <img
        src={flag}
        alt={`${name} flag`}
        className="w-full h-40 object-cover"
        loading="lazy"  
      />
      <div className="p-4">
        <h2 className="text-lg font-bold">{name}</h2>
        <p className="text-sm text-gray-600">{region}</p>
        <p className="text-sm">Population: {population.toLocaleString()}</p>
        <p className="text-sm">Currency: {currency || "N/A"}</p>
        <Link href={`/country/${code}`}>
          <button className="mt-3 bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700">
            View Details
          </button>
        </Link>
      </div>
    </div>
  );
}
