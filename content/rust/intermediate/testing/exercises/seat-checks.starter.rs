use std::io;

fn seats_left(seats: u32, booked: u32) -> Option<u32> {
    Some(seats - booked)
}

fn main() {
    let seats: u32 = read_line().parse().unwrap();
    let booked: u32 = read_line().parse().unwrap();
    match seats_left(seats, booked) {
        Some(n) => println!("{} seats left", n),
        None => println!("Overbooked by {}", booked - seats),
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
