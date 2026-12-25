fn main() {
    let passengers = 87;
    let cars: u32 = 14;
    let fare_cents = 450;
    let distance_km = 7.5;
    let speed: f64 = 15.0;
    let minutes = distance_km / speed * 60.0;
    println!("Passengers: {}", passengers);
    println!("Cars: {}", cars);
    println!("Fares: {} cents", passengers * fare_cents);
    println!("Crossing: {} minutes", minutes);
}
