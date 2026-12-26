use std::io;

enum Ticket {
    Single { port: String },
    Return { port: String },
    Group { port: String, people: u32 },
}

impl Ticket {
    fn price(&self) -> u32 {
        match self {
            Ticket::Single { .. } => 450,
            Ticket::Return { .. } => 800,
            Ticket::Group { people, .. } => people * 400,
        }
    }

    fn text(&self) -> String {
        match self {
            Ticket::Single { port } => format!("Single to {}", port),
            Ticket::Return { port } => format!("Return to {}", port),
            Ticket::Group { port, people } => format!("Group of {} to {}", people, port),
        }
    }
}

fn main() {
    let mut sold: Vec<Ticket> = Vec::new();
    loop {
        let line = read_line();
        let parts: Vec<&str> = line.split(',').collect();
        if parts[0] == "end" {
            break;
        }
        let port = String::from(parts[1]);
        let ticket = if parts[0] == "return" {
            Ticket::Return { port }
        } else if parts[0] == "group" {
            Ticket::Group { port, people: parts[2].parse().unwrap() }
        } else {
            Ticket::Single { port }
        };
        sold.push(ticket);
    }
    let mut total = 0;
    for t in &sold {
        println!("{}: {} cents", t.text(), t.price());
        total += t.price();
    }
    println!("Total: {} cents", total);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
