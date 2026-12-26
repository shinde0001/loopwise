fn main() {
    let fares = [80, 120, 60, 200, 150, 90, 300, 40, 110, 500];

    let mut looked = 0;
    let total: u32 = fares
        .iter()
        .filter(|&&f| {
            looked += 1;
            f > 100
        })
        .map(|&f| f / 2)
        .take(3)
        .sum();

    println!("total {} after {} looks", total, looked);
}
