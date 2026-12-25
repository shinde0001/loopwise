const ADULT_FARE: u32 = 480;
const CHILD_FARE: u32 = ADULT_FARE / 2;

fn main() {
    let adults = 2;
    let children = 3;
    let fare_cents = adults * ADULT_FARE + children * CHILD_FARE;
    println!("Fare: {} cents", fare_cents);
    let fare_cents = fare_cents - 100;
    println!("With family discount: {} cents", fare_cents);
    println!("Adults pay {} cents each", ADULT_FARE);
}
