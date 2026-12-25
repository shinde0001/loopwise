use std::io;

fn main() {
    let mut daily = String::new();
    io::stdin().read_line(&mut daily).expect("could not read");
    let mut fare = String::new();
    io::stdin().read_line(&mut fare).expect("could not read");
    let daily: u64 = daily.trim().parse().expect("not a whole number");
    let fare: u64 = fare.trim().parse().expect("not a whole number");
    println!("Fares this year: {} cents", daily * fare * 365);
}
