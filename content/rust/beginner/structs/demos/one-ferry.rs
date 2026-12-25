struct Ferry {
    name: String,
    seats: u32,
}

fn main() {
    let heron = Ferry { name: String::from("Heron"), seats: 200 };
    println!("{}: {} seats", heron.name, heron.seats);
}
