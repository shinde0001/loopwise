fn main() {
    let mut trips = vec![120, 45, 210];
    let first = &trips[0];
    println!("First: {}", first);
    trips.push(98);
    let last = trips[trips.len() - 1];
    trips.push(last + 10);
    let mut extra = Vec::new();
    for p in &trips {
        if *p > 100 {
            extra.push(*p - 100);
        }
    }
    trips.extend(extra);
    println!("{:?}", trips);
}
