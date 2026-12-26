fn main() {
    let trips = vec![120, 45, 210];
    let cents: Vec<u32> = trips.iter().map(|p| p * 450).collect();
    println!("{:?}", cents);
    println!("{:?}", trips);
}
