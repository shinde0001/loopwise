fn main() {
    let column = [30.0, 30.0, 30.0];
    let spread = 0.0_f64;
    println!("{} equal values, spread {}", column.len(), spread);
    println!("30 scaled: {}", (30.0 - 30.0) / spread);
    println!("31 scaled: {}", (31.0 - 30.0) / spread);
}
