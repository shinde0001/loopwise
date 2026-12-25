use std::io;

fn main() {
    println!("Name of the passenger?");
    let mut name = String::new();
    io::stdin().read_line(&mut name).expect("could not read the name");
    println!("Port?");
    let mut port = String::new();
    io::stdin().read_line(&mut port).expect("could not read the port");
    let name = name.trim();
    let port = port.trim();
    println!("Ticket for {} to {}", name, port);
}
