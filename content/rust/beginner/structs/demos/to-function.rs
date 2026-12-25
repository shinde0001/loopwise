struct Ferry {
    name: String,
    seats: u32,
}

fn main() {
    let swan = Ferry { name: String::from("Swan"), seats: 120 };
    println!("{}", fits(&swan, 130));
    println!("{}", fits(&swan, 80));
    println!("{} is still here", swan.name);
}

fn fits(ferry: &Ferry, people: u32) -> bool {
    people <= ferry.seats
}
