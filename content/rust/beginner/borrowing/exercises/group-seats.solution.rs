use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let name = String::from(line.trim());

    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let seats: u32 = line.trim().parse().unwrap();

    for seat in 1..=seats {
        seat_line(&name, seat);
    }
    println!("Booked by {}", name);
}

fn seat_line(name: &String, seat: u32) {
    println!("Seat {}: {}", seat, name);
}
