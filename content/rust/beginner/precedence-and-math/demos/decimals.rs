fn main() {
    let x: f64 = 2.5;
    println!("{} {}", 16.0_f64.sqrt(), x.powi(3));
    println!("{} {} {}", x.round(), x.floor(), x.ceil());
    println!("{} {} {}", (-4.5_f64).abs(), x.min(7.0), x.max(7.0));
}
