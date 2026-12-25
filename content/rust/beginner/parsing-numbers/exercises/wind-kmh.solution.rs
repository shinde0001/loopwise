use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).expect("could not read");
    let wind: f64 = line.trim().parse().expect("wind: not a number");
    println!("Wind: {} m/s = {:.1} km/h", wind, wind * 3.6);
}
