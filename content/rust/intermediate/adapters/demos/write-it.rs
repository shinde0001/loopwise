fn main() {
    let seats = vec![120, 150, 90, 200];
    let free: Vec<u32> = seats.iter().map(|s| s - 20).collect();
    println!("{:?}", free);
}
