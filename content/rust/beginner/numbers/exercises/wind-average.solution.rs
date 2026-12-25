fn main() {
    let cars: u32 = 14;
    let first_wind: f64 = 6.5;
    let second_wind: f64 = 4.0;
    println!("Cars: {}", cars);
    println!("Wind at North Pier: {} m/s", first_wind);
    println!("Average wind: {} m/s", (first_wind + second_wind) / 2.0);
}
