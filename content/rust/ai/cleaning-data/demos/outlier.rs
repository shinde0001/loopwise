fn main() {
    let mut passengers = vec![120, 95, 88, 9000, 110, 92];
    let sum: i64 = passengers.iter().sum();
    println!("mean: {:.1}", sum as f64 / passengers.len() as f64);
    passengers.sort();
    let middle = passengers.len() / 2;
    let median = (passengers[middle - 1] + passengers[middle]) as f64 / 2.0;
    println!("median: {:.1}", median);
}
