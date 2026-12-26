fn main() {
    let limit = 100;
    let is_busy = |passengers: u32| passengers > limit;
    println!("{} {}", is_busy(130), is_busy(80));
    println!("The limit is still {}", limit);
}
