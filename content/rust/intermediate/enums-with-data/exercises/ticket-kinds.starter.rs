use std::io;

enum Ticket {
    Single { port: String },
}

fn main() {
    let mut sold: Vec<Ticket> = Vec::new();
    loop {
        let line = read_line();
        let parts: Vec<&str> = line.split(',').collect();
        if parts[0] == "end" {
            break;
        }
        sold.push(Ticket::Single { port: String::from(parts[1]) });
    }
    for t in &sold {
        match t {
            Ticket::Single { port } => println!("Single to {}", port),
        }
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
