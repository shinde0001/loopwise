use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let ticket = String::from(line.trim());

    let ticket = mark_paid(ticket);
    println!("Ticket: {}", ticket);
}

fn mark_paid(mut ticket: String) -> String {
    ticket.push_str(" - paid");
    ticket
}
