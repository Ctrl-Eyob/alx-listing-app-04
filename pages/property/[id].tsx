import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import api from "@/utils/axios";
import PropertyDetail from "@/components/property/PropertyDetail";

export default function PropertyDetailPage() {
  const { query } = useRouter();
  const { id } = query;

  const [property, setProperty] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;

    const fetchProperty = async () => {
      try {
        const res = await api.get(`/properties/${id}`);
        setProperty(res.data);
      } catch {
        setError("Property not found");
      } finally {
        setLoading(false);
      }
    };

    fetchProperty();
  }, [id]);

  if (loading) return <p>Loading property...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return <PropertyDetail property={property} />;
}
