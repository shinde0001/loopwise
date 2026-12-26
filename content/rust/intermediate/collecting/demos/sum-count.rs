fn main() {
    let trips = vec![120, 45, 210, 98, 101];
    let total: u32 = trips.iter().filter(|p| **p > 100).sum();
    let n = trips.iter().filter(|p| **p > 100).count();
    println!("{} busy trips, {} passengers", n, total);
}
