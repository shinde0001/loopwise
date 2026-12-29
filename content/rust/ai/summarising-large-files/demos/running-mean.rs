fn main() {
    let tickets = [3, 5, 1, 6, 2];
    let mut count = 0;
    let mut sum = 0;
    for n in tickets {
        count += 1;
        sum += n;
        println!("after {}: sum {}, mean {:.2}", count, sum, sum as f64 / count as f64);
    }
}
