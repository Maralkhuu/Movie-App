import ThemeToggle from "./ThemeToggle";
import { ScanLine, Clapperboard } from "lucide-react";

export const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full bg-white dark:bg-[#171717] border-b border-[#D6D3D1] dark:border-[#404040]">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-2 px-6 py-4 sm:px-8 lg:px-12">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#9F0712] p-2 text-white">
            <Clapperboard size={22} />
          </div>

          <p className="text-2xl font-semibold text-[#0A0A0A] dark:text-[#FAFAFA]">
            Box Office
          </p>
        </div>
        <div className="flex items-center gap-4">
          <p className="text-sm text-[#171717] dark:text-[#E7E5E4]">
            Now showing
          </p>

          <button className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#D6D3D1] dark:border-[#404040]">
            <ScanLine size={18} />
          </button>

          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};
