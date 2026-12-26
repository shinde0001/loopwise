struct Cents(u32);

fn main() {
    let ticket = Cents(450);
    let bike = Cents(150);
    let total = ticket + bike;
    println!("{}", total.0);
}
