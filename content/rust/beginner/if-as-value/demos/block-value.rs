fn main() {
    let fare = {
        let adults = 2;
        let children = 1;
        adults * 400 + children * 150
    };
    println!("Family fare: {} cents", fare);
}
