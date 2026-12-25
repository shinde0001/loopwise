fn main() {
    let passengers: u32 = "9000000".parse().unwrap();
    let fares = passengers * 480;
    println!("{}", fares);
}
