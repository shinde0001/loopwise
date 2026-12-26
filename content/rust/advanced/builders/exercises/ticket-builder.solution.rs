use std::io;

struct Ticket {
    passenger: String,
    fare: u32,
    bags: u32,
}

struct TicketBuilder {
    passenger: String,
    fare: u32,
    bags: u32,
}

impl TicketBuilder {
    fn new(passenger: &str) -> TicketBuilder {
        TicketBuilder { passenger: String::from(passenger), fare: 300, bags: 0 }
    }

    fn fare(mut self, fare: u32) -> TicketBuilder {
        self.fare = fare;
        self
    }

    fn bags(mut self, bags: u32) -> TicketBuilder {
        self.bags = bags;
        self
    }

    fn build(self) -> Ticket {
        Ticket { passenger: self.passenger, fare: self.fare, bags: self.bags }
    }
}

fn main() {
    let count: usize = read_line().parse().unwrap();
    for _ in 0..count {
        let line = read_line();
        let parts: Vec<&str> = line.split(',').collect();
        let mut builder = TicketBuilder::new(parts[0]);
        for part in &parts[1..] {
            let pair: Vec<&str> = part.split('=').collect();
            if pair.len() != 2 {
                continue;
            }
            if let Ok(number) = pair[1].parse::<u32>() {
                match pair[0] {
                    "fare" => builder = builder.fare(number),
                    "bags" => builder = builder.bags(number),
                    _ => {}
                }
            }
        }
        let ticket = builder.build();
        println!("Ticket: {}, {} cents, {} bags", ticket.passenger, ticket.fare, ticket.bags);
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
