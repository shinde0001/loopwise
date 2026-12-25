fn main() {
    let age = 9;
    let fare = if age < 16 { 150 } else { 400 };
    println!("Fare: {} cents", fare);
    println!("Two tickets: {} cents", fare * 2);
}
