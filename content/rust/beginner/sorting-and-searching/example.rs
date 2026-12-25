fn main() {
    let mut fares = vec![450, 250, 900, 250, 300];
    fares.sort();
    println!("Sorted: {:?}", fares);
    println!("Smallest: {}, biggest: {}", fares[0], fares[fares.len() - 1]);
    let has_900 = fares.contains(&900);
    println!("A ticket for 900: {}", has_900);
    fares.reverse();
    println!("Biggest first: {:?}", fares);
}
