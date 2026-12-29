fn main() {
    let miss: f64 = -0.8;
    println!("cut to a whole number first: {:.2}", (miss as i32).abs() as f64);
    println!("abs of the f64:              {:.2}", miss.abs());
}
