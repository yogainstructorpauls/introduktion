import Link from "next/link";
import { Button } from "@/components/ui/button";
import { db } from "@/db";

export const instant = false;

export default async function TicketsPage() {
  const tickets = await db.query.tickets.findMany({
    with: { user: true, categories: true },
    orderBy: (tickets, { desc }) => [desc(tickets.createdAt)],
  })

  return (
    <main className="p-6">
      <div className="mb-6 flex flex-wrap gap-4 border-b pb-4">
      <Button><Link href="/">Home</Link></Button>
      </div>
      <h1 className="mb-6 text-3xl font-bold">Support Tickets</h1>
      <Link href="/tickets/new" className="mb-6 inline-block rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">Create New Ticket</Link>
      {tickets.length === 0 && (
        <p className="mt-4">No tickets found</p>
      )}
      {tickets.map((ticket) => {
        let statusText = "Open";
        if (ticket.status === "in-progress") {
          statusText = "In Progress";
        }
        if (ticket.status === "resolved") {
          statusText = "Resolved";
        }
        return (
          <Link key={ticket.id} href={`/tickets/${ticket.id}`} className="mb-4 block rounded-lg border p-4 hover:bg-gray-50">
            <h2 className="text-xl font-semibold">{ticket.title}</h2>
            <p>Status: {statusText}</p>
            <p>Category: {ticket.categories.name}</p>
            <p>Reported by: {ticket.user.name}</p>
            <p>Created: {new Date(ticket.createdAt).toLocaleDateString()}</p>
          </Link>
        )
      })}
    </main>
  );
}
