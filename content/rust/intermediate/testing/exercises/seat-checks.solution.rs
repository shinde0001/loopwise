use std::io;

fn seats_left(seats: u32, booked: u32) -> Option<u32> {
    if booked > seats {
        None
    } else {
        Some(seats - booked)
    }
}

fn check_seats() {
    assert_eq!(seats_left(120, 20), Some(100));
    assert_eq!(seats_left(120, 120), Some(0));
    assert_eq!(seats_left(120, 121), None);
}

fn main() {
    check_seats();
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
