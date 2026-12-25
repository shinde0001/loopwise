fn main() {
    let free: u32 = "3".parse().unwrap();
    let wanted = 5;
    let left = free - wanted;
    println!("Left: {}", left);
}
