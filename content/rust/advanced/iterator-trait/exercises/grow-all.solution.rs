use std::io;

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

impl<'a> IntoIterator for &'a mut Manifest {
    type Item = &'a mut Booking;
    type IntoIter = std::slice::IterMut<'a, Booking>;

    fn into_iter(self) -> Self::IntoIter {
        self.bookings.iter_mut()
    }
}

fn main() {
    let n: usize = read_line().parse().unwrap();
    let mut manifest = Manifest { bookings: Vec::new() };
    for _ in 0..n {
        let line = read_line();
        let parts: Vec<&str> = line.split(',').collect();
        manifest.bookings.push(Booking { name: String::from(parts[0]), seats: parts[1].parse().unwrap() });
    }
    for booking in &mut manifest {
        booking.seats += 1;
    }
    for booking in manifest {
        println!("{}: {} seats", booking.name, booking.seats);
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
