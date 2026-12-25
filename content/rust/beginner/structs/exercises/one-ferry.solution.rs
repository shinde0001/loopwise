struct Ferry {
    name: String,
    seats: u32,
}

fn main() {
    let osprey = Ferry { name: String::from("Osprey"), seats: 90 };
    println!("{}: {} seats", osprey.name, osprey.seats);
}
