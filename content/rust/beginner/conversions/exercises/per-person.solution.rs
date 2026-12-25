use std::io;

fn main() {
    let mut first = String::new();
    io::stdin().read_line(&mut first).expect("could not read");
    let takings: u32 = first.trim().parse().expect("not a whole number");
    let mut second = String::new();
    io::stdin().read_line(&mut second).expect("could not read");
    let passengers: u32 = second.trim().parse().expect("not a whole number");
    let per_person = takings as f64 / passengers as f64;
    println!("Per person: {:.2} cents", per_person);
}
