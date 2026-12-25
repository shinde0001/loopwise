fn main() {
    let east: f64 = 3.0;
    let north: f64 = 4.0;
    let km = (east * east + north * north).sqrt();
    println!("{} km", km);
}
