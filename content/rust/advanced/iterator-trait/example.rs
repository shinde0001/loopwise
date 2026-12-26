struct Booking {
    name: String,
    seats: u32,
}

struct Manifest {
    bookings: Vec<Booking>,
}

impl IntoIterator for Manifest {
    type Item = Booking;
    type IntoIter = std::vec::IntoIter<Booking>;

    fn into_iter(self) -> Self::IntoIter {
        self.bookings.into_iter()
    }
}

impl<'a> IntoIterator for &'a Manifest {
    type Item = &'a Booking;
    type IntoIter = std::slice::Iter<'a, Booking>;

    fn into_iter(self) -> Self::IntoIter {
        self.bookings.iter()
    }
}

fn main() {
    let manifest = Manifest {
        bookings: vec![
            Booking { name: String::from("Lena"), seats: 2 },
            Booking { name: String::from("Omar"), seats: 4 },
        ],
    };
    for booking in &manifest {
        println!("{} has {} seats", booking.name, booking.seats);
    }
    let total: u32 = (&manifest).into_iter().map(|b| b.seats).sum();
    println!("total {}", total);
    for booking in manifest {
        println!("leaving: {}", booking.name);
    }
}
