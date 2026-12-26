fn main() {
    let trips = vec![120, 45, 210];
    let busy: Vec<&u32> = trips.iter().filter(|p| p > 100).collect();
    println!("{:?}", busy);
}
