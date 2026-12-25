use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).expect("could not read");
    let passengers: u32 = line.trim().parse().expect("not a whole number");
    let litres = (passengers as f64 * 0.25).ceil() as u32;
    let cost = litres * 185;
    println!("Litres: {}", litres);
    println!("Cost: {}.{:02}", cost / 100, cost % 100);
}
