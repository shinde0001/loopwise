fn main() {
    let adults: u32 = 2;
    let children: u32 = 3;
    let fare = adults * 450 + children * 225;
    let distance: f64 = 5.0;
    let speed: f64 = 12.5;
    let hours = distance / speed;
    println!("Fare: {} cents", fare);
    println!("Time: {} hours", hours);
}
