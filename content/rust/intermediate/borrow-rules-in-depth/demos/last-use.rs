fn main() {
    let mut trips = vec![120, 45, 210];
    let first = &trips[0];
    println!("First: {}", first);
    trips.push(98);
    println!("{:?}", trips);
}
