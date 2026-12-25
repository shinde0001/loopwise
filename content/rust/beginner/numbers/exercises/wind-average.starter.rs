fn main() {
    let cars: u32 = 14;
    let first_wind: u32 = 6;
    let second_wind: u32 = 4;
    println!("Cars: {}", cars);
    println!("Wind at North Pier: {} m/s", first_wind);
    println!("Average wind: {} m/s", (first_wind + second_wind) / 2);
}
