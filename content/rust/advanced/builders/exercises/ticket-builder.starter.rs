use std::io;

struct Ticket {
    passenger: String,
    fare: u32,
    bags: u32,
}

// A ticket with five more fields would need a call like Ticket::new("Ana", 300, 0, ...).
// Write a TicketBuilder with the defaults fare 300 and bags 0, with methods
// fare and bags that take self and give it back, and build.
fn main() {
    let count: usize = read_line().parse().unwrap();
    for _ in 0..count {
        let line = read_line();
        let parts: Vec<&str> = line.split(',').collect();
        let ticket = Ticket { passenger: String::from(parts[0]), fare: 300, bags: 0 };
        println!("Ticket: {}, {} cents, {} bags", ticket.passenger, ticket.fare, ticket.bags);
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
