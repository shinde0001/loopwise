fn main() {
    let crossings = 4;
    let fare = 150;
    let mut total = 0;
    for crossing in 1..=crossings {
        total += fare;
        println!("Crossing {}: {} cents so far", crossing, total);
    }
    println!("Total: {} cents", total);
}
