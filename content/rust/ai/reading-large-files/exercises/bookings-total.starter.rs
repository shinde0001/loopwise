use std::io::{self, BufRead};

fn summarise<R: BufRead>(reader: R) -> (u32, u32, u32) {
    let mut bookings = 0;
    for line in reader.lines() {
        let _line = line.unwrap();
        bookings += 1;
    }
    (bookings, 0, 0)
}

fn main() {
    let (bookings, tickets, skipped) = summarise(io::stdin().lock());
    println!("bookings: {}", bookings);
    println!("tickets: {}", tickets);
    println!("skipped: {}", skipped);
}
