fn main() {
    let line = "Ash Bay,450,2";
    let parts: Vec<&str> = line.split(',').collect();
    println!("{:?}", parts);
    let fare: u32 = parts[1].parse().unwrap();
    println!("Fare: {}", fare * 2);
}
