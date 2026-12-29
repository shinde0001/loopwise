fn main() {
    let y = [0, 1, 7, 7, 1, 0, 1, 7, 0, 1];
    for digit in [0, 1, 7] {
        let right = y.iter().filter(|&&d| d == digit).count();
        println!("always answer {}: accuracy {:.2}", digit, right as f64 / y.len() as f64);
    }
}
