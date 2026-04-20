import { useResizeObserver } from "@/shared/hooks/use-resize-observer";
import { useRef, useState, type UIEventHandler } from "react";

const getRowHeight = (itemHeight: number, gap: number = 0) => itemHeight + gap;

const getAvailableHeight = (height: number, pt: number, pb: number) =>
  height - (pt + pb);

type VirtualizedListProps<T> = {
  data: T[];
  itemHeight: number;
  gap?: number;
  padding?: { top?: number; bottom?: number; left?: number; right?: number };
  renderItem: React.ElementType<{ item: T; index: number; visible?: boolean }>;
  keyExtractor: (item: T, index: number) => string;
};

const VirtualizedList = <T = unknown,>({
  data,
  itemHeight,
  gap = 0,
  keyExtractor,
  padding = {},
  renderItem: RenderItem,
}: VirtualizedListProps<T>) => {
  const listRef = useRef<HTMLDivElement>(null);
  const { ref, size } = useResizeObserver();
  const [startIndex, setStartIndex] = useState<number>(0);

  const { left: pl = 0, right: pr = 0, top: pt = 0, bottom: pb = 0 } = padding;

  const stopIndex = size.height
    ? Math.round(
        getAvailableHeight(size.height, pt, pb) /
          getRowHeight(itemHeight, gap) +
          startIndex,
      )
    : 4;

  const handleScroll: UIEventHandler<HTMLDivElement> = (ev) => {
    const target = ref.current ?? ev.currentTarget;
    const scrollTop = target.scrollTop;

    let start = 0;

    if (scrollTop) {
      start = Math.floor(scrollTop / getRowHeight(itemHeight, gap));
    }

    setStartIndex(start);
  };

  const assignElement = (el: HTMLDivElement) => {
    listRef.current = el;
    ref.current = el;
  };

  return (
    <div
      ref={assignElement}
      className="flex flex-1 overflow-y-auto flex-col"
      onScroll={handleScroll}
    >
      <div
        className="flex flex-col"
        style={{ paddingLeft: pl, paddingRight: pr }}
      >
        {data.map((item, index) => {
          const paddingTop = index > 0 ? gap : pt;
          const paddingBottom = index >= data.length - 1 ? pb : 0;
          return (
            <div
              className="flex overflow-hidden shrink-0 grow-0"
              style={{
                flexBasis: itemHeight + paddingTop + paddingBottom,
                paddingTop,
                paddingBottom,
              }}
              key={keyExtractor(item, index)}
            >
              {index >= startIndex && index <= stopIndex && (
                <RenderItem item={item} index={index} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default VirtualizedList;
