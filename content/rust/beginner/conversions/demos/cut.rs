fn main() {
    let a: f64 = 3.99;
    let b: f64 = -3.99;
    println!("{} {}", a as i32, b as i32);
    println!("{} {}", a.round() as i32, b.round() as i32);
    println!("{} {}", a.floor() as i32, a.ceil() as i32);
}
