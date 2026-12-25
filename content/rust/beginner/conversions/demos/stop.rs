fn main() {
    let huge: f64 = 1e10;
    let below: f64 = -5.0;
    let nothing = 0.0 / 0.0_f64;
    println!("{}", huge as i32);
    println!("{}", below as u32);
    println!("{}", nothing as i32);
}
