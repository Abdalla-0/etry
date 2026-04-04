import { Star } from "lucide-react";

interface ReviewProps {
  name: string;
  date: string;
  content: string;
  rating: number;
}

const ReviewItem = ({ name, date, content, rating }: ReviewProps) => {
  return (
    <div className="py-6 border-b last:border-0">
      <div className="flex items-center gap-2 mb-2">
        <div className="flex">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              size={16}
              className={
                star <= rating
                  ? "fill-primary text-primary"
                  : "text-muted-foreground"
              }
            />
          ))}
        </div>
        <span className="title-font text-sm">{name}</span>
        <span className="text-muted text-xs opacity-70">- {date}</span>
      </div>
      <p className="text-sm leading-relaxed text-foreground/80">{content}</p>
    </div>
  );
};

export default ReviewItem;
