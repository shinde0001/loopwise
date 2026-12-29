fn main() {
    let brightness: u8 = 250;
    println!("{:?}", brightness.checked_add(10));
    println!("{}", brightness.saturating_add(10));
    println!("{}", brightness.wrapping_add(10));
    println!("{:?}", "12x".parse::<u8>());
}
