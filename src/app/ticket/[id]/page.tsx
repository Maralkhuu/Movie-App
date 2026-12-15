"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { TicketInfo } from "./TicketInfo";

type Ticket = {
  ticketId: string;
  scheduledMovie: {
    title: string;
  };
  selectedDate: string;
  selectedSeat: string[];
  hall: string;
  time: string;
  totalPrice: number;
  fullName: string;
  phone: string;
};

const TicketPage = ({params}: PageProps<"/ticket/[id]">) => {
  const { id } = useParams<{ id: string }>();

  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTicket = async () => {
      try {
        const response = await fetch(`/api/tickets/${id}`);

        if (!response.ok) {
          throw new Error("Ticket not found");
        }

        const data = await response.json();
        setTicket(data);
      } catch (error) {
        console.error(error);
        setError("Unable to load ticket.");
      } finally {
        setLoading(false);
      }
    };

    fetchTicket();
  }, [id]);

  if (loading) {
    return <p className="p-6">Loading ticket...</p>;
  }

  if (error || !ticket) {
    return <p className="p-6 text-red-500">{error || "Ticket not found"}</p>;
  }

  return <TicketInfo/>;
};

export default TicketPage;
