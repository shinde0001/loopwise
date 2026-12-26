use std::rc::Rc;

struct Boat {
    name: String,
    seats: u32,
}

struct Port {
    name: String,
    boats: Vec<Rc<Boat>>,
}

fn main() {
    let heron = Rc::new(Boat { name: String::from("Heron"), seats: 80 });
    let ash_bay = Port { name: String::from("Ash Bay"), boats: vec![Rc::clone(&heron)] };
    let old_mill = Port { name: String::from("Old Mill"), boats: vec![Rc::clone(&heron)] };
    println!("owners of the Heron: {}", Rc::strong_count(&heron));
    for port in [&ash_bay, &old_mill] {
        for boat in &port.boats {
            println!("{} serves {} ({} seats)", port.name, boat.name, boat.seats);
        }
    }
}
