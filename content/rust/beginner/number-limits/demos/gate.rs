fn main() {
    let mut count: u8 = "255".parse().unwrap();
    println!("Passengers: {}", count);
    count += 1;
    println!("Passengers: {}", count);
}
