use std::io;

struct Booking {
    name: String,
    seats: u32,
}

struct Manifest {
    bookings: Vec<Booking>,
}

impl<'a> IntoIterator for &'a Manifest {
    type Item = &'a Booking;
    type IntoIter = std::slice::Iter<'a, Booking>;

    fn into_iter(self) -> Self::IntoIter {
        self.bookings.iter()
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
    for booking in &manifest {
        println!("{}: {} seats", booking.name, booking.seats);
    }
    let total: u32 = (&manifest).into_iter().map(|b| b.seats).sum();
    println!("total: {}", total);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
