import { Star } from "lucide-react";

const Rate = () => {
  return (
    <div className="flex items-center gap-1 text-primary">
      {Array.from({ length: 5 }).map((_, index) => (
        <Star key={index} size={16} className="fill-primary"/>
      ))}
    </div>
  );
};

export default Rate;


