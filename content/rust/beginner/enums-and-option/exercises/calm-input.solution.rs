use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    match line.trim().parse::<u32>() {
        Ok(0) => println!("No tickets"),
        Ok(tickets) => println!("Tickets: {}, fare {}", tickets, tickets * 450),
        Err(_) => println!("Not a number: {}", line.trim()),
    }
}
