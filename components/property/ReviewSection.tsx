import { useEffect, useState } from "react";
import api from "@/utils/axios";

interface Review {
  id: string;
  comment: string;
}

const ReviewSection = ({ propertyId }: { propertyId: string }) => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!propertyId) return;

    const fetchReviews = async () => {
      try {
        const res = await api.get(`/properties/${propertyId}/reviews`);
        setReviews(res.data);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, [propertyId]);

  if (loading) return <p>Loading reviews...</p>;

  return (
    <div>
      {reviews.map((review) => (
        <p key={review.id}>{review.comment}</p>
      ))}
    </div>
  );
};

export default ReviewSection;
