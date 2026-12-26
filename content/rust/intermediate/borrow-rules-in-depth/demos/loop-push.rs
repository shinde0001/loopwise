fn main() {
    let mut trips = vec![120, 45, 210];
    for p in &trips {
        if *p > 100 {
            trips.push(*p - 100);
        }
    }
    println!("{:?}", trips);
}
