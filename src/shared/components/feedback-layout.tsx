import { createPortal } from "react-dom";
import Spinner from "./ui/spinner";
import { LAYOUT_FOOTER_HEIGHT_IN_PX } from "../constants/layout";

type FeedbackLayoutProps = {
  isLoading: boolean;
};

const feedbackElement = document.getElementById("feedback");

const FeedbackLayout = ({ isLoading }: FeedbackLayoutProps) => {
  return createPortal(
    <div
      className="absolute z-50 left-2"
      style={{ bottom: LAYOUT_FOOTER_HEIGHT_IN_PX + 10 }}
    >
      {isLoading && (
        <div className="flex bg-card items-center gap-3 flex-row p-3 rounded-full drop-shadow-2xl">
          <Spinner size="sm" />
          <strong className="text-sm">Loading...</strong>
        </div>
      )}
    </div>,
    feedbackElement!,
  );
};

export default FeedbackLayout;
