fn main() {
    let mut fares = vec![450, 250, 900];
    fares.push(300);
    println!("Tickets: {}", fares.len());
    println!("First: {}", fares[0]);
    println!("Last: {}", fares[3]);
    fares[1] = 200;
    println!("All: {:?}", fares);
}
