struct Trip {
    ferry: String,
    passengers: u32,
}

fn trip(ferry: &str, passengers: u32) -> Trip {
    Trip { ferry: String::from(ferry), passengers }
}

fn main() {
    let trips = vec![trip("Heron", 210), trip("Swan", 45), trip("Wren", 210), trip("Kestrel", 45)];
    let most = trips.iter().max_by_key(|t| t.passengers).unwrap();
    let least = trips.iter().min_by_key(|t| t.passengers).unwrap();
    println!("Most: {}, least: {}", most.ferry, least.ferry);
}
