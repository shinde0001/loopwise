struct Booking {
    seats: u32,
}

struct Manifest {
    bookings: Vec<Booking>,
}

impl<'a> IntoIterator for &'a mut Manifest {
    type Item = &'a mut Booking;
    type IntoIter = std::slice::IterMut<'a, Booking>;

    fn into_iter(self) -> Self::IntoIter {
        self.bookings.iter_mut()
    }
}

fn main() {
    let mut manifest = Manifest { bookings: vec![Booking { seats: 2 }, Booking { seats: 4 }] };
    for booking in &mut manifest {
        booking.seats += 1;
    }
    println!("{} {}", manifest.bookings[0].seats, manifest.bookings[1].seats);
}
