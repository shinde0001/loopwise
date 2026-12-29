use std::io::{self, BufRead};

fn summarise<R: BufRead>(reader: R) -> (u32, u32, u32) {
    let mut bookings = 0;
    let mut tickets = 0;
    let mut skipped = 0;
    for line in reader.lines() {
        let line = line.unwrap();
        let parts: Vec<&str> = line.split(',').collect();
        if parts.len() != 3 {
            skipped += 1;
            continue;
        }
        match parts[2].trim().parse::<u32>() {
            Ok(n) => {
                bookings += 1;
                tickets += n;
            }
            Err(_) => skipped += 1,
        }
    }
    (bookings, tickets, skipped)
}

fn main() {
    let (bookings, tickets, skipped) = summarise(io::stdin().lock());
    println!("bookings: {}", bookings);
    println!("tickets: {}", tickets);
    println!("skipped: {}", skipped);
}
