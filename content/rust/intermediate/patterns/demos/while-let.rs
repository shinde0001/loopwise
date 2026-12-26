fn main() {
    let mut deck = vec![String::from("AB-12"), String::from("KL-40"), String::from("ZT-07")];
    while let Some(car) = deck.pop() {
        println!("Off: {}", car);
    }
    println!("Deck empty: {}", deck.is_empty());
}
