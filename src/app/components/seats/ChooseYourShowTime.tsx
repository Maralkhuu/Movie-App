import { Sofa } from "lucide-react";

export const ChooseYourShowTime = () => {
  return (
    <div className="px-5 sm:px-8 w-4/5">
      <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-dashed text-center">
        <Sofa></Sofa>
        <p className="font-medium">First, choose your showtime</p>
        <p className="mt-2 text-sm text-muted-foreground">
          Then make yourself comfortable
        </p>
      </div>
    </div>
  );
};
