use std::collections::BTreeMap;

const PORTS: [&str; 5] = ["North Pier", "Ash Bay", "Old Mill", "Stonehaven", "Reed Point"];

struct BookingLog {
    next: u64,
    total: u64,
    state: u64,
}

impl Iterator for BookingLog {
    type Item = String;

    fn next(&mut self) -> Option<String> {
        if self.next == self.total {
            return None;
        }
        self.state = (self.state * 1103515245 + 12345) % 2147483648;
        let port = PORTS[(self.state >> 16) as usize % 5];
        let tickets = 1 + (self.state >> 8) % 6;
        let day = self.next / 30 + 1;
        self.next += 1;
        Some(format!("{},{},{}", day, port, tickets))
    }
}

#[derive(Clone, Copy)]
struct Day {
    number: u64,
    tickets: u64,
}

fn main() {
    let log = BookingLog { next: 0, total: 109_500, state: 1 };
    let mut bookings = 0;
    let mut tickets = 0;
    let mut smallest = u64::MAX;
    let mut largest = 0;
    let mut per_port: BTreeMap<String, (u64, u64)> = BTreeMap::new();
    let mut today = Day { number: 0, tickets: 0 };
    let mut busiest = today;

    for line in log {
        let parts: Vec<&str> = line.split(',').collect();
        let day: u64 = parts[0].parse().unwrap();
        let n: u64 = parts[2].parse().unwrap();

        bookings += 1;
        tickets += n;
        smallest = smallest.min(n);
        largest = largest.max(n);
        let entry = per_port.entry(parts[1].to_string()).or_insert((0, 0));
        entry.0 += 1;
        entry.1 += n;

        if day != today.number {
            if today.tickets > busiest.tickets {
                busiest = today;
            }
            today = Day { number: day, tickets: 0 };
        }
        today.tickets += n;
    }
    if today.tickets > busiest.tickets {
        busiest = today;
    }

    println!("bookings: {}", bookings);
    println!("tickets: {}", tickets);
    println!("mean per booking: {:.2}", tickets as f64 / bookings as f64);
    println!("smallest: {}, largest: {}", smallest, largest);
    for (port, (count, sum)) in &per_port {
        println!("{}: {} bookings, {} tickets", port, count, sum);
    }
    println!("busiest day: {} with {} tickets", busiest.number, busiest.tickets);
}
