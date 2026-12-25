fn main() {
    let seats = 120;
    let mut passengers = 87;
    println!("Morning: {} passengers", passengers);
    passengers = passengers + 2;
    println!("Noon: {} passengers", passengers);
    passengers -= 30;
    println!("After Ash Bay: {} passengers", passengers);
    let free = seats - passengers;
    println!("Free seats: {}", free);
}
