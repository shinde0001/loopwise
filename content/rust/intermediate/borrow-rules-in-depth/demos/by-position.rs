fn main() {
    let mut trips = vec![120, 45, 210];
    trips[0] -= 20;
    trips[2] += 20;
    trips.swap(0, 1);
    println!("{:?}", trips);
}
