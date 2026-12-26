fn main() {
    let limit = 100;
    let mut trips = vec![120, 45, 210, 98, 101];
    trips.retain(|p| *p > limit);
    println!("{:?}", trips);
}
