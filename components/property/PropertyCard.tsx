interface Property {
  id: string;
  title: string;
  price: number;
  image: string;
  location: string;
}

const PropertyCard = ({ property }: { property: Property }) => {
  return (
    <div className="border rounded-lg p-4">
      <img src={property.image} alt={property.title} />
      <h2 className="font-bold">{property.title}</h2>
      <p>{property.location}</p>
      <p className="text-primary font-semibold">${property.price}</p>
    </div>
  );
};

export default PropertyCard;
