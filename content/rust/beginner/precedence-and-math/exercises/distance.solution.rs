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
}
