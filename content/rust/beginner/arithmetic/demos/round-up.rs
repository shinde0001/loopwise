fn main() {
    let seats = 120;
    let passengers = 250;
    println!("Full ferries: {}", passengers / seats);
    println!("Ferries needed: {}", (passengers + seats - 1) / seats);
}
