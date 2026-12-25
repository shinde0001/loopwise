fn main() {
    let fares: Vec<u32> = Vec::new();
    let mut total = 0;
    for fare in &fares {
        total += *fare;
    }
    println!("Total: {}, tickets: {}", total, fares.len());
}
