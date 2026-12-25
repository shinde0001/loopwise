const ADULT_FARE: u32 = 480;

fn main() {
    println!("One adult: {} cents", ADULT_FARE);
    println!("Two adults: {} cents", 2 * ADULT_FARE);
    println!("Five adults: {} cents", 5 * ADULT_FARE);
}
