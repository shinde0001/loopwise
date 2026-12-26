fn main() {
    let trips = vec![120, 45, 210, 98, 101];
    let busy: Vec<u32> = trips.iter().copied().filter(|p| *p > 100).collect();
    let mut total = 0;
    for p in &busy {
        total += p;
    }
    println!("{} busy trips, {} passengers", busy.len(), total);
}
