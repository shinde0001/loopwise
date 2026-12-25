fn main() {
    let fares = vec![450, 250];
    if let Some(fare) = fares.get(1) {
        println!("Second fare: {}", fare);
    }
    if let Some(fare) = fares.get(5) {
        println!("Sixth fare: {}", fare);
    }
    println!("Done");
}
