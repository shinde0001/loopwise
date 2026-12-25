fn main() {
    let fares = vec![450, 250, 900, 250];
    let mut total = 0;
    let mut children = 0;
    for fare in &fares {
        total += *fare;
        if *fare == 250 {
            children += 1;
        }
    }
    println!("Total: {} cents", total);
    println!("Child tickets: {}", children);
    println!("Tickets: {}", fares.len());
}
