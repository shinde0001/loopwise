use std::io;
use std::rc::Rc;

struct Boat {
    name: String,
    seats: u32,
}

fn main() {
    let n: usize = read_line().parse().unwrap();
    let heron = Rc::new(Boat { name: String::from("Heron"), seats: 80 });
    let mut ports: Vec<Rc<Boat>> = Vec::new();
    for _ in 0..n {
        ports.push(Rc::new(Boat { name: String::from("Heron"), seats: 80 }));
    }
    println!("{} has {} owners", heron.name, Rc::strong_count(&heron));
    match ports.last() {
        Some(boat) => println!("seats seen from the last port: {}", boat.seats),
        None => println!("no ports"),
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
