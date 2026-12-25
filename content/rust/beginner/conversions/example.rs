use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).expect("could not read");
    let passengers: u32 = line.trim().parse().expect("not a whole number");
    let fuel = passengers as f64 * 0.25;
    println!("Fuel: {:.2} litres", fuel);
    let takings: u32 = 41_300;
    let per_person = takings as f64 / passengers as f64;
    println!("Per person: {:.2} cents", per_person);
    let to_buy = fuel.ceil() as u32;
    println!("Litres to buy: {}", to_buy);
}
