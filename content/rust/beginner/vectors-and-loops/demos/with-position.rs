fn main() {
    let stops = vec!["North Pier", "Ash Bay", "Old Mill"];
    for i in 0..stops.len() {
        println!("{}. {}", i + 1, stops[i]);
    }
}
