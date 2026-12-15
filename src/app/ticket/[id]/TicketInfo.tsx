"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Clapperboard } from "lucide-react";

type Ticket = {
  ticketId: string;
  scheduledMovie: {
    title: string;
    poster_path: string | null;
  };
  selectedDate: string;
  selectedSeat: string[];
  hall: string;
  time: string;
  totalPrice: number;
  fullName: string;
  phone: string;
};

export const TicketInfo = () => {
  const { id } = useParams<{ id: string }>();

  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTicket = async () => {
      try {
        const response = await fetch(`/api/tickets/${id}`);

        if (!response.ok) {
          throw new Error("Ticket not found");
        }

        const data: Ticket = await response.json();
        setTicket(data);
      } catch (error) {
        console.error("Ticket fetch error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTicket();
  }, [id]);

  if (loading) {
    return <p className="p-6">Loading ticket...</p>;
  }

  if (!ticket) {
    return <p className="p-6">Ticket not found.</p>;
  }

  return (
    <main className="mx-auto max-w-xl p-6">
      <h1 className="text-xl font-semibold">Booking confirmed</h1>

      <div className="mt-6 overflow-hidden rounded-xl border bg-card">
        <div className="flex items-center justify-between bg-[#E5E5E5] p-4 dark:bg-[#262626]">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#9F0712] p-2 text-white">
              <Clapperboard size={22} />
            </div>

            <p className="text-2xl font-semibold text-[#0A0A0A] dark:text-white">
              Box Office
            </p>
          </div>

          <p className="text-xl text-[#171717] dark:text-white">Admit 2</p>
        </div>

        <div className="space-y-5 p-6">
          <div className="flex gap-5">
            {ticket.scheduledMovie.poster_path && (
              <img
                src={`https://image.tmdb.org/t/p/w500${ticket.scheduledMovie.poster_path}`}
                alt={ticket.scheduledMovie.title}
                className="w-36 rounded-lg object-cover"
              />
            )}

            <div className="flex flex-col justify-center">
              <h2 className="text-2xl font-bold">
                {ticket.scheduledMovie.title}
              </h2>

              <p className="mt-2 text-sm text-muted-foreground">Movie Ticket</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Date</p>
              <p className="font-semibold">{ticket.selectedDate}</p>
            </div>

            <div>
              <p className="text-muted-foreground">Time</p>
              <p className="font-semibold">{ticket.time}</p>
            </div>

            <div>
              <p className="text-muted-foreground">Hall</p>
              <p className="font-semibold">{ticket.hall}</p>
            </div>

            <div>
              <p className="text-muted-foreground">Seats</p>
              <p className="font-semibold">{ticket.selectedSeat.join(", ")}</p>
            </div>

            <div>
              <p className="text-muted-foreground">Full name</p>
              <p className="font-semibold">{ticket.fullName}</p>
            </div>

            <div>
              <p className="text-muted-foreground">Phone</p>
              <p className="font-semibold">{ticket.phone}</p>
            </div>
          </div>

          <div className="border-t pt-4">
            <p className="text-sm text-muted-foreground">Total price</p>

            <p className="text-xl font-bold">
              ₮ {ticket.totalPrice.toLocaleString()}
            </p>
          </div>

          <div className="flex flex-col items-center gap-3 border-t pt-6">
            <h3 className="font-semibold">Your QR Code</h3>

            <img
              src={`/api/tickets/${id}/qr`}
              alt="Movie ticket QR code"
              className="h-48 w-48 rounded-lg border bg-white p-2"
            />

            <p className="text-center text-sm text-muted-foreground">
              Show this QR code at the cinema entrance.
            </p>

            <p className="text-xs text-muted-foreground">
              Ticket ID: {ticket.ticketId}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
};
