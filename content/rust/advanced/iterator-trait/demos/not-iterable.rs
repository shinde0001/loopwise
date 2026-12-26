struct Booking {
    seats: u32,
}

struct Manifest {
    bookings: Vec<Booking>,
}

fn main() {
    let manifest = Manifest { bookings: vec![Booking { seats: 2 }] };
    for booking in manifest {
        println!("{}", booking.seats);
    }
}
