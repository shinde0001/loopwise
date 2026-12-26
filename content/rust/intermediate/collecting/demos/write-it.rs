fn main() {
    let fares = vec![450, 250, 900, 250];
    let total: u32 = fares.iter().sum();
    let cheapest = fares.iter().min();
    println!("{} {:?}", total, cheapest);
}
