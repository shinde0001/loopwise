fn main() {
    let route = "North Pier -> Old Mill -> Stonehaven";
    let takes_bikes = true;
    println!("Stops at Stonehaven: {}", route.contains("Stonehaven"));
    println!("Stops at Ash Bay: {}", route.contains("Ash Bay"));
    println!("Starts at North Pier: {}", route.starts_with("North Pier"));
    println!("Takes bikes: {}", takes_bikes);
}
