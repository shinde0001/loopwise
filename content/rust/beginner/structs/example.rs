#[derive(Debug)]
struct Ferry {
    name: String,
    seats: u32,
    speed: u32,
}

fn main() {
    let mut swan = Ferry { name: String::from("Swan"), seats: 120, speed: 18 };
    println!("{}: {} seats, {} km/h", swan.name, swan.seats, swan.speed);
    swan.seats += 20;
    println!("{:?}", swan);
}
