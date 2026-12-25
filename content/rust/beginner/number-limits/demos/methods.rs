fn main() {
    let count: u8 = 250;
    println!("{}", count.saturating_add(10));
    println!("{}", count.wrapping_add(10));
    let free: u32 = 3;
    println!("{}", free.saturating_sub(5));
}
