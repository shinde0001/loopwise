fn main() {
    welcome("Ash Bay");
    let adults = fare(2, 450);
    println!("Two adults: {} cents", adults);
    println!("One child: {} cents", fare(1, 250));
}

fn welcome(port: &str) {
    println!("Welcome to {}", port);
}

fn fare(people: u32, price: u32) -> u32 {
    people * price
}
