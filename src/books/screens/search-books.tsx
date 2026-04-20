import Input from "@/shared/components/ui/input";
import AppLayout from "@/shared/components/app-layout";

import { useBooksSearch } from "../hooks/use-books-search";
import { useBooksList } from "../hooks/use-books-list";
import { useBooksPagination } from "../hooks/use-books-pagination";
import VirtualizedList from "@/shared/components/ui/virtualized-list";
import BookItem from "../components/book-item";
import { BOOK_ITEM_HEIGHT_IN_PX } from "../constants/book-item";
import {
  LAYOUT_FOOTER_HEIGHT_IN_PX,
  LAYOUT_HEADER_HEIGHT_IN_PX,
} from "@/shared/constants/layout";
import PaginationFooter from "@/shared/components/pagination-footer";
import Modal from "@/shared/components/modal";
import { useBookPreview } from "../hooks/use-book-preview";
import { useBookOpenPreview } from "../hooks/use-book-open-preview";
import BookPreviewDetails from "../components/book-preview-details";
import FeedbackLayout from "@/shared/components/feedback-layout";

const SearchBooks = () => {
  return (
    <>
      <AppLayout>
        <Header />
        <Body />
        <Footer />
      </AppLayout>
      <Modal className="bg-black">
        <BookPreview />
      </Modal>
    </>
  );
};

const Header = () => {
  const { inputValue, setInputValue } = useBooksSearch();

  return (
    <AppLayout.Header>
      <Input className="flex-1">
        <Input.Field
          placeholder="Search"
          value={inputValue}
          onChange={setInputValue}
        />
      </Input>
    </AppLayout.Header>
  );
};

const Body = () => {
  const { data, isLoading } = useBooksList();
  const openPreview = useBookOpenPreview();

  return (
    <>
      <FeedbackLayout isLoading={isLoading} />
      <AppLayout.Body>
        <VirtualizedList
          data={data ?? []}
          padding={{
            right: 10,
            left: 10,
            top: LAYOUT_HEADER_HEIGHT_IN_PX + 10,
            bottom: LAYOUT_FOOTER_HEIGHT_IN_PX + 10,
          }}
          renderItem={({ item, index }) => (
            <BookItem item={item} onClick={() => openPreview.execute(index)} />
          )}
          itemHeight={BOOK_ITEM_HEIGHT_IN_PX}
          keyExtractor={(item) => item.id}
          gap={10}
        />
      </AppLayout.Body>
    </>
  );
};

const Footer = () => {
  const { currentPage, total, totalPages, isLoading, pageBack, pageNext } =
    useBooksPagination();
  return (
    <AppLayout.Footer>
      <PaginationFooter className="flex-1" total={total}>
        <PaginationFooter.Pages
          isLoading={isLoading}
          currentPage={currentPage + 1}
          totalPages={totalPages}
          onPrev={pageBack}
          onNext={pageNext}
        />
      </PaginationFooter>
    </AppLayout.Footer>
  );
};

const BookPreview = () => {
  const { selected, close } = useBookPreview();

  if (!selected) return null;

  return (
    <Modal.Content className="flex-col items-center justify-center p-3">
      <BookPreviewDetails onClose={close} book={selected} />
    </Modal.Content>
  );
};

export { SearchBooks };
