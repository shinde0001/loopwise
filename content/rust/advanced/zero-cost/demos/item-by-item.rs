fn main() {
    let fares = [80, 120, 200];
    let total: u32 = fares
        .iter()
        .filter(|&&f| {
            println!("filter {}", f);
            f > 100
        })
        .map(|&f| {
            println!("map {}", f);
            f / 2
        })
        .sum();
    println!("total {}", total);
}
