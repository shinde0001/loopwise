struct Ferry {
    name: String,
    seats: u32,
}

fn main() {
    let mut swan = Ferry { name: String::from("Swan"), seats: 120 };
    let name = &swan.name;
    swan.seats -= 30;
    println!("{} has {} seats left", name, swan.seats);
}
