fn main() {
    let trips = vec![120, 45, 210, 98, 101];
    let total: u32 = trips.iter().sum();
    let busy = trips.iter().filter(|p| **p > 100).count();
    let most = trips.iter().max();
    let first_quiet = trips.iter().position(|p| *p < 50);
    let any_full = trips.iter().any(|p| *p >= 300);
    println!("{} {} {:?} {:?} {}", total, busy, most, first_quiet, any_full);
    let words: Vec<String> = trips.iter().map(|p| p.to_string()).collect();
    println!("{}", words.join(", "));
}
