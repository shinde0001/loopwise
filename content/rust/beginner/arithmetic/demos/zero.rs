fn main() {
    let ferries: u32 = "0".parse().unwrap();
    let passengers = 240;
    println!("Per ferry: {}", passengers / ferries);
}
