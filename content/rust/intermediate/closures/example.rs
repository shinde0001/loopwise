fn main() {
    let limit = 100;
    let trips = vec![120, 45, 210, 98, 101];
    let is_busy = |passengers: u32| passengers > limit;
    println!("130 busy: {}", is_busy(130));
    let mut total = 0;
    let mut add = |passengers: u32| total += passengers;
    for p in &trips {
        if is_busy(*p) {
            add(*p);
        }
    }
    println!("On busy trips: {}", total);
}
