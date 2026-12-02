import { Button } from "@base-ui/react";
import { Sofa } from "lucide-react";
import { ArrowRight } from "lucide-react";

export const MovieCard = () => {
  return (
    <div className="mx-auto px-20 max-w-7xl">
      <div className="w-full h-124 bg-amber-500 rounded-2xl p-16">
        <div className="flex">
          <Button className="bg-[#9F0712] text-white hover:bg-red-950 rounded-[10px] border flex justify-center items-center w-[174.06px] h-12 gap-2">
            <Sofa size={16} />
            Get tickets
            <ArrowRight size={16} />
          </Button>

          <Button className="w-[136.11px] h-12 rounded-[10px] border flex justify-center items-center bg-[#FFFFFF0D]">Browse lineup</Button>
        </div>
      </div>
    </div>
  );
};
