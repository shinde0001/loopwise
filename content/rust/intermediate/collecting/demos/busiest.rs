struct Trip {
    ferry: String,
    passengers: u32,
}

fn main() {
    let trips = vec![
        Trip { ferry: String::from("Heron"), passengers: 120 },
        Trip { ferry: String::from("Swan"), passengers: 210 },
        Trip { ferry: String::from("Wren"), passengers: 45 },
    ];
    match trips.iter().max_by_key(|t| t.passengers) {
        Some(t) => println!("Busiest: {} with {}", t.ferry, t.passengers),
        None => println!("No trips"),
    }
    let empty: Vec<u32> = Vec::new();
    println!("{:?}", empty.iter().max());
}
