fn main() {
    let fares = [80, 120, 60, 200, 150, 90, 300, 40, 110, 500];
    let mut looked = 0;
    let first_two: Vec<u32> = fares
        .iter()
        .filter(|&&f| {
            looked += 1;
            f > 100
        })
        .take(2)
        .cloned()
        .collect();
    println!("{:?} after {} looks of {}", first_two, looked, fares.len());
}
