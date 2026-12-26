fn main() {
    let trips = vec![120, 45, 210, 98, 101];
    let fare = 450;
    let busy_cents: Vec<u32> = trips
        .iter()
        .copied()
        .filter(|p| *p > 100)
        .map(|p| p * fare)
        .take(2)
        .collect();
    println!("{:?}", busy_cents);
    for (i, p) in trips.iter().enumerate().skip(3) {
        println!("Trip {}: {}", i + 1, p);
    }
}
