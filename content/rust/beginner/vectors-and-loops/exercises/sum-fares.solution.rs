fn main() {
    let fares = vec![450, 250, 900, 300, 120];
    let mut total = 0;
    for fare in &fares {
        total += *fare;
    }
    println!("Total: {}", total);
}
