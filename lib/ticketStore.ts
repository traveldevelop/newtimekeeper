import { TicketBooking } from './busData';

const TICKETS_KEY = 'sri_lanka_bus_tickets_v1';

export function getSavedTickets(): TicketBooking[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(TICKETS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    console.error('Failed to parse saved tickets:', err);
    return [];
  }
}

export function saveTicket(ticket: TicketBooking): TicketBooking[] {
  if (typeof window === 'undefined') return [];
  try {
    const existing = getSavedTickets();
    const updated = [ticket, ...existing];
    localStorage.setItem(TICKETS_KEY, JSON.stringify(updated));
    return updated;
  } catch (err) {
    console.error('Failed to save ticket:', err);
    return [];
  }
}

export function cancelTicketInStore(bookingId: string): TicketBooking[] {
  if (typeof window === 'undefined') return [];
  try {
    const existing = getSavedTickets();
    const updated = existing.map((t) =>
      t.bookingId === bookingId ? { ...t, status: 'CANCELLED' as const } : t
    );
    localStorage.setItem(TICKETS_KEY, JSON.stringify(updated));
    return updated;
  } catch (err) {
    console.error('Failed to cancel ticket:', err);
    return [];
  }
}
