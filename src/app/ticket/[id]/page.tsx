import { getBooking } from "@/lib/cloud-storage";
import { notFound } from "next/navigation";
import { getMovieDetails } from "@/lib/tmdb";
import { TicketInfo } from "./TicketInfo";
import { Staff } from "./Staff";

const TicketDetail = async ({
  params,
  searchParams,
}: PageProps<"/ticket/[id]">) => {
  const { id } = await params;
  const search = await searchParams;

  const booking = await getBooking(id);

  if (!booking) {
    notFound();
  }

  const movie = await getMovieDetails(booking.movieId);
  if (!movie) {
    notFound();
  }

  const qr = search.qr ?? "";

  return (
    <div>
      <TicketInfo booking={booking} movie={movie} />
      {qr === "1" && <Staff />}
    </div>
  );
};

export default TicketDetail;
