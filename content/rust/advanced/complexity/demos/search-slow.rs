fn main() {
    let bookings: Vec<u32> = (1..=10000).collect();
    let wanted = 10000;
    let mut steps = 0;
    for booking in &bookings {
        steps += 1;
        if *booking == wanted {
            break;
        }
    }
    println!("found {} after {} steps", wanted, steps);
}
