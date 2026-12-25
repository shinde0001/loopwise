use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).expect("could not read");
    let passengers: u32 = line.trim().parse().expect("not a whole number");
    let fuel = passengers as f64 * 0.25;
    println!("Fuel: {:.2} litres", fuel);
}
