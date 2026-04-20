import Card from "@/shared/components/ui/card";
import type { Book } from "../types/book";

type BookItemProps = {
  item: Book;
  onClick?: () => void;
};

const BookItem = ({ item, onClick }: BookItemProps) => {
  const { volumeInfo } = item;

  return (
    <Card
      onClick={onClick}
      className="group flex flex-row flex-1 w-full overflow-hidden cursor-pointer transition-all hover:bg-accent/50 hover:border-accent-foreground/20 active:scale-[0.98]"
    >
      <div className="size-20 h-full shrink-0 bg-muted border-r border-border overflow-hidden">
        <img
          src={
            volumeInfo.imageLinks?.smallThumbnail ||
            "https://via.placeholder.com/80x120?text=No+Cover"
          }
          alt={volumeInfo.title}
          className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-110"
        />
      </div>

      <div className="flex flex-1 flex-col overflow-hidden gap-1 p-3">
        <strong className="text-sm leading-tight font-bold text-ellipsis text-nowrap overflow-hidden">
          {volumeInfo.title}
        </strong>
        {volumeInfo.authors && (
          <strong className="text-[10px] leading-tight text-muted-foreground font-bold text-ellipsis text-nowrap overflow-hidden">
            {volumeInfo.authors[0]}
          </strong>
        )}

        <p className="text-[10px] line-clamp-2 leading-tight text-muted-foreground font-bold text-ellipsis overflow-hidden">
          {volumeInfo.description || "No description provided."}
        </p>
      </div>
    </Card>
  );
};

export default BookItem;
