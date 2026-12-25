const ADULT_FARE: u32 = 480;

fn main() {
    println!("One adult: {} cents", ADULT_FARE);
    println!("Two adults: {} cents", 2 * ADULT_FARE);
    println!("Three adults: {} cents", 3 * ADULT_FARE);
}
