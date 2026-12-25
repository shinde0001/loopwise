fn main() {
    let takings: u32 = 1000;
    let passengers: u32 = 3;
    println!("{}", (takings / passengers) as f64);
    println!("{}", takings as f64 / passengers as f64);
}
