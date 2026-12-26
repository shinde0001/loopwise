// file: main.rs
mod tickets;
mod freight;

fn main() {
    println!("Tickets: {}", tickets::total(&[450, 250]));
    println!("Freight: {}", freight::total(&[300, 200]));
}
// file: tickets.rs
pub fn total(fares: &[u32]) -> u32 {
    fares.iter().sum()
}
// file: freight.rs
pub fn total(weights: &[u32]) -> u32 {
    let weight: u32 = weights.iter().sum();
    weight + handling()
}

fn handling() -> u32 {
    100
}
