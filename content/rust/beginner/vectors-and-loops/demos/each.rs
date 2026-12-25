fn main() {
    let stops = vec!["North Pier", "Ash Bay", "Old Mill"];
    for stop in &stops {
        println!("Next stop: {}", stop);
    }
    println!("{} stops", stops.len());
}
