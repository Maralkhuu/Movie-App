"use client";

import { Button } from "@/components/ui/button";
import { Download, Film, Share2 } from "lucide-react";
import { useRef } from "react";
import { toPng } from "html-to-image";
import { RegistrationPayLoad } from "@/constants/hall";
import { QRCodeSVG } from "qrcode.react";

type TicketInfoProps = {
  booking: RegistrationPayLoad & { id: string };
  movie: Movie;
};

export const TicketInfo = ({ booking, movie }: TicketInfoProps) => {
  const ticketRef = useRef<HTMLDivElement>(null);

  // Download ticket
  const handleDownload = async () => {
    if (!ticketRef.current) return;

    try {
      const dataUrl = await toPng(ticketRef.current, {
        cacheBust: true,
        pixelRatio: 2,
      });

      const link = document.createElement("a");
      link.download = "movie-ticket.png";
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error("Ticket download error:", error);
    }
  };

  // Share ticket
  const handleShare = async () => {
    if (!ticketRef.current) return;

    try {
      const dataUrl = await toPng(ticketRef.current, {
        cacheBust: true,
        pixelRatio: 2,
      });

      const response = await fetch(dataUrl);
      const blob = await response.blob();

      const file = new File([blob], "movie-ticket.png", {
        type: "image/png",
      });

      if (navigator.share && navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          title: "Box Office Ticket",
          text: `My ticket for ${booking.title}`,
          files: [file],
        });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        alert("Ticket link copied!");
      }
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") {
        return;
      }

      console.error("Ticket share error:", error);
      alert("Unable to share ticket.");
    }
  };

  return (
    <div className="mx-auto max-w-sm px-4 py-6 sm:py-8">
      <h1 className="mb-5 text-lg font-semibold tracking-tight sm:text-xl">
        Booking confirmed
      </h1>

      <div
        ref={ticketRef}
        className="overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-sm"
      >
        <div className="flex items-center justify-between gap-3 bg-[#E5E5E5] px-4 py-3 text-[#171717] dark:bg-[#262626] dark:text-white">
          <div className="flex items-center gap-2">
            <Film size={22} />
            <p className="text-xl font-semibold">Box Office</p>
          </div>

          <p className="text-sm font-medium tracking-widest">ADMIT 2</p>
        </div>

        <div className="flex items-center gap-4 border-t border-border p-4">
          {movie.poster_path && (
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={booking.title}
              className="w-24 rounded-lg object-cover"
            />
          )}

          <div className="min-w-0">
            <h2 className="text-lg font-bold">{booking.title}</h2>

            <p className="mt-2 text-sm text-muted-foreground">
              {booking.selectedDate}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 border-t border-border px-4 py-4">
          <div>
            <p className="text-sm text-muted-foreground">Showtime</p>
            <p className="mt-1 text-xl font-bold">{booking.time}</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Hall</p>
            <p className="mt-1 text-xl font-bold">{booking.hall}</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Seats</p>

            <div className="mt-1 flex flex-wrap gap-1">
              {booking.selectedSeat.map((seat) => (
                <span
                  key={seat}
                  className="rounded-md border px-2 py-1 text-sm font-medium"
                >
                  {seat}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-3 border-t border-dashed border-border bg-muted/30 p-4">
          <div>
            <p className="text-sm text-muted-foreground">Ticket holder</p>

            <p className="font-semibold">{booking.fullName}</p>

            <p className="text-sm text-muted-foreground">
              {booking.phoneNumber}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <p>Total</p>

            <p className="text-lg font-bold">
              ₮ {booking.totalPrice.toLocaleString()}
            </p>
          </div>

          <p className="break-all text-xs text-muted-foreground">
            {booking.id}
          </p>

          <div className="border-t border-border pt-5">
            <div className="flex flex-col items-center gap-3">
              <QRCodeSVG
                value={booking.id}
                size={200}
                level="H"
                includeMargin
              />

              <p className="text-sm font-medium">Scan at the entrance</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5 space-y-3">
        <p className="font-semibold">Save your ticket before you leave.</p>

        <p className="text-sm text-muted-foreground">
          Download it or share your ticket with the QR code visible.
        </p>

        <div className="flex gap-2">
          <Button onClick={handleDownload} className="h-12 flex-1">
            <Download />
            Download ticket
          </Button>

          <Button
            variant="outline"
            onClick={handleShare}
            className="h-12 flex-1"
          >
            <Share2 />
            Share
          </Button>
        </div>
      </div>
    </div>
  );
};
