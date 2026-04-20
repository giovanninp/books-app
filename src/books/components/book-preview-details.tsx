import Card from "@/shared/components/ui/card";
import type { Book } from "../types/book";
import Button from "@/shared/components/ui/button";

type BookPreviewDetailsProps = {
  book: Book;
  onClose: () => void;
};

const BookPreviewDetails = ({ book, onClose }: BookPreviewDetailsProps) => {
  const { volumeInfo, saleInfo } = book;

  return (
    <Card className="flex flex-col flex-1 w-2xl max-w-full max-h-[90vh] overflow-hidden">
      <div className="flex flex-row p-4 border-b border-border justify-between items-center bg-muted/30">
        <h2 className="font-semibold text-sm uppercase tracking-wider">
          Book Preview
        </h2>
        <Button onClick={onClose} variant="outline" className="h-8 px-2">
          <Button.Text>Close</Button.Text>
        </Button>
      </div>

      <div className="flex flex-col md:flex-row gap-6 p-6 overflow-y-auto">
        <div className="flex flex-col gap-4 w-full md:w-48 shrink-0">
          <div className="aspect-2/3 overflow-hidden rounded-md border border-border shadow-lg">
            <img
              src={
                volumeInfo.imageLinks?.thumbnail ||
                "https://via.placeholder.com/150x200?text=No+Cover"
              }
              alt={volumeInfo.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="text-xs space-y-1 text-muted-foreground">
            <p>
              <strong>Pages:</strong> {volumeInfo.pageCount || "N/A"}
            </p>
            <p>
              <strong>Published:</strong>{" "}
              {new Date(volumeInfo.publishedDate).getFullYear() || "N/A"}
            </p>
            <p className="capitalize">
              <strong>Category:</strong>{" "}
              {volumeInfo.categories?.[0]?.toLowerCase() || "General"}
            </p>
          </div>
        </div>

        <div className="flex flex-col flex-1 gap-4">
          <div>
            <h1 className="text-2xl font-bold leading-tight">
              {volumeInfo.title}
            </h1>
            {volumeInfo.authors && (
              <p className="text-lg text-muted-foreground">
                by {volumeInfo.authors.join(", ")}
              </p>
            )}
          </div>

          <div className="prose prose-sm dark:prose-invert">
            <h3 className="text-sm font-bold uppercase">Description</h3>
            <p className="leading-relaxed text-foreground/80">
              {volumeInfo.description ||
                "No description available for this volume."}
            </p>
          </div>

          <div className="mt-auto pt-4 flex items-center justify-between border-t border-border">
            <div>
              {saleInfo.saleability === "FOR_SALE" ? (
                <p className="text-xl font-bold text-primary">
                  {new Intl.NumberFormat("it-IT", {
                    style: "currency",
                    currency: saleInfo.listPrice?.currencyCode || "EUR",
                  }).format(saleInfo.listPrice?.amount || 0)}
                </p>
              ) : (
                <p className="text-sm font-medium text-muted-foreground italic">
                  Not for sale
                </p>
              )}
            </div>

            {saleInfo.buyLink && (
              <a href={saleInfo.buyLink} target="_blank" rel="noreferrer">
                <Button>
                  <Button.Text>Get Book</Button.Text>
                </Button>
              </a>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
};

export default BookPreviewDetails;
