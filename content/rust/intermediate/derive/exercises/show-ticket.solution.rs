use std::io;

#[derive(Debug)]
struct Ticket {
    number: u32,
    port: String,
}

fn main() {
    let number: u32 = read_line().parse().unwrap();
    let port = read_line();
    let ticket = Ticket { number, port };
    println!("Ticket {} to {}", ticket.number, ticket.port);
    println!("{:?}", ticket);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
