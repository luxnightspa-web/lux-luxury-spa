import { BookingForm } from "./BookingForm";
import { Nap } from "./Nap";

export function BookSection({ treatment }: { treatment?: string }) {
  return (
    <section className="book" id="book">
      <div className="wrap split">
        <div>
          <h2>Book your visit</h2>
          <p>Booking ahead means a room is ready when you arrive. You can also walk in at any hour.</p>
          <Nap directions />
        </div>
        <BookingForm treatment={treatment} />
      </div>
    </section>
  );
}
