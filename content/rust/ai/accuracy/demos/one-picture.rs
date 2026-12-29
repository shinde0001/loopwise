fn main() {
    for n in [5, 10, 100, 1000] {
        println!("{:4} test pictures: one more mistake costs {:.1} points", n, 100.0 / n as f64);
    }
}
