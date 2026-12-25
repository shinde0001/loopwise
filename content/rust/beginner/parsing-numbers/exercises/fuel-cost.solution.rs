use std::io;

fn main() {
    let mut litres = String::new();
    io::stdin().read_line(&mut litres).expect("could not read");
    let mut price = String::new();
    io::stdin().read_line(&mut price).expect("could not read");
    let litres: f64 = litres.trim().parse().expect("litres: not a number");
    let price: f64 = price.trim().parse().expect("price: not a number");
    println!("Litres: {}", litres);
    println!("Cost: {:.2}", litres * price);
}
