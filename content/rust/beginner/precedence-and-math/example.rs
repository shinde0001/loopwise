use std::io;

fn main() {
    let mut first = String::new();
    io::stdin().read_line(&mut first).expect("could not read");
    let east: f64 = first.trim().parse().expect("not a number");
    let mut second = String::new();
    io::stdin().read_line(&mut second).expect("could not read");
    let north: f64 = second.trim().parse().expect("not a number");
    let km = (east * east + north * north).sqrt();
    println!("Distance: {:.2} km", km);
    let fare = 200.0 + km * 60.0;
    println!("Fare: {} cents", fare.round() as u32);
    let adults = 2;
    let children = 3;
    println!("Group: {} cents", (adults * 2 + children) * 450 / 2);
}
