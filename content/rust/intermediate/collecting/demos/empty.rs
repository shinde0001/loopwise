fn main() {
    let trips: Vec<u32> = Vec::new();
    let total: u32 = trips.iter().sum();
    println!("{} {} {:?}", total, trips.iter().count(), trips.iter().max());
    println!("{} {}", trips.iter().any(|p| *p > 100), trips.iter().all(|p| *p > 100));
}
