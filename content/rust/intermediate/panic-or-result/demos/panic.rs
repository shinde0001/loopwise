fn main() {
    let stops = vec!["North Pier", "Ash Bay", "Old Mill"];
    let fares = vec![450];
    println!("Checking the tables");
    if stops.len() != fares.len() + 1 {
        panic!("{} stops need {} fares, but the table has {}", stops.len(), stops.len() - 1, fares.len());
    }
    println!("Tables are fine");
}
