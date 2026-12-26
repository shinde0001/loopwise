fn main() {
    let trips = vec![120, 45, 210, 98, 101];
    let busy: Vec<u32> = trips.into_iter().filter(|p| *p > 100).collect();
    println!("{:?}", busy);
}
