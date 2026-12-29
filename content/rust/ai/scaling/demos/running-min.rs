fn main() {
    let passengers = [3000.0, 1000.0, 2500.0, 1000.0];
    let mut low = f64::INFINITY;
    println!("start: low {}", low);
    for p in passengers {
        low = low.min(p);
        println!("after {}: low {}", p, low);
    }
}
