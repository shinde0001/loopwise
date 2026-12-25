fn main() {
    let mut fares = vec![900, 120, 450, 250, 300];
    fares.sort();
    println!("{:?}", fares);
    println!("Cheapest: {}", fares[0]);
    println!("Dearest: {}", fares[fares.len() - 1]);
}
